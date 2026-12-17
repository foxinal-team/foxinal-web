import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { Changelog, Feedback, FeedbackType, FeedbackStatus } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
/** Prefer publishable key; legacy anon JWT still works */
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or ANON_KEY)."
    );
  }
  return supabase;
}

/**
 * Fetch all published changelogs sorted by release_date DESC
 */
export async function getChangelogs(): Promise<Changelog[]> {
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("changelogs")
      .select("*")
      .eq("is_published", true)
      .order("release_date", { ascending: false });

    if (error) {
      console.warn("Supabase fetch changelogs failed:", error.message);
      return [];
    }
    return (data as Changelog[]) || [];
  } catch (e) {
    console.warn("Supabase fetch changelogs failed:", e);
    return [];
  }
}

/**
 * Fetch the latest single changelog release
 */
export async function getLatestChangelog(): Promise<Changelog | null> {
  const changelogs = await getChangelogs();
  return changelogs.length > 0 ? changelogs[0] : null;
}

/**
 * Fetch community feedback
 */
export async function getFeedbackList(
  type: string = "all",
  sort: string = "top",
  clientHash?: string
): Promise<Feedback[]> {
  if (!supabase) return [];

  try {
    let query = supabase.from("feedback").select("*");
    if (type === "feature" || type === "bug") {
      query = query.eq("type", type);
    }
    if (sort === "latest") {
      query = query.order("created_at", { ascending: false });
    } else {
      query = query.order("upvotes", { ascending: false });
    }

    const { data, error } = await query;
    if (error) {
      console.warn("Supabase fetch feedback failed:", error.message);
      return [];
    }

    let list = (data as Feedback[]) || [];

    if (clientHash && list.length > 0) {
      const ids = list.map((item) => item.id);
      const { data: votes } = await supabase
        .from("feedback_upvotes")
        .select("feedback_id")
        .eq("client_hash", clientHash)
        .in("feedback_id", ids);

      const voted = new Set((votes || []).map((v) => v.feedback_id as string));
      list = list.map((item) => ({
        ...item,
        has_upvoted: voted.has(item.id),
      }));
    }

    return list;
  } catch (e) {
    console.warn("Supabase fetch feedback failed:", e);
    return [];
  }
}

/**
 * Create a new feedback entry
 */
export async function createFeedback(entry: {
  type: FeedbackType;
  title: string;
  description: string;
  author_name?: string;
  author_email?: string;
}): Promise<Feedback> {
  const client = requireSupabase();

  const { data, error } = await client
    .from("feedback")
    .insert([
      {
        type: entry.type,
        title: entry.title.trim(),
        description: entry.description.trim(),
        author_name: entry.author_name?.trim() || "Anonymous",
        author_email: entry.author_email?.trim() || null,
        status: "under_review" as FeedbackStatus,
        upvotes: 1,
      },
    ])
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to create feedback");
  }

  return data as Feedback;
}

/**
 * Toggle upvote for feedback
 */
export async function upvoteFeedback(
  feedbackId: string,
  clientHash: string
): Promise<{ success: boolean; upvotes: number; action: "added" | "removed" | "already_voted" }> {
  const client = requireSupabase();

  const { data: existingVote } = await client
    .from("feedback_upvotes")
    .select("id")
    .eq("feedback_id", feedbackId)
    .eq("client_hash", clientHash)
    .maybeSingle();

  if (existingVote) {
    await client
      .from("feedback_upvotes")
      .delete()
      .eq("feedback_id", feedbackId)
      .eq("client_hash", clientHash);

    const { data: current } = await client
      .from("feedback")
      .select("upvotes")
      .eq("id", feedbackId)
      .single();
    const newCount = Math.max(1, (current?.upvotes || 1) - 1);
    await client.from("feedback").update({ upvotes: newCount }).eq("id", feedbackId);
    return { success: true, upvotes: newCount, action: "removed" };
  }

  await client
    .from("feedback_upvotes")
    .insert([{ feedback_id: feedbackId, client_hash: clientHash }]);

  const { data: current } = await client
    .from("feedback")
    .select("upvotes")
    .eq("id", feedbackId)
    .single();
  const newCount = (current?.upvotes || 0) + 1;
  await client.from("feedback").update({ upvotes: newCount }).eq("id", feedbackId);
  return { success: true, upvotes: newCount, action: "added" };
}
