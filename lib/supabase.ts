import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { Changelog, Feedback, FeedbackType, FeedbackStatus } from "./types";
import { MOCK_CHANGELOGS, MOCK_FEEDBACK } from "./mock-data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

// In-memory runtime state for development/fallback when Supabase is not yet configured
let inMemoryFeedback: Feedback[] = [...MOCK_FEEDBACK];
let inMemoryUpvotes: Set<string> = new Set();

/**
 * Fetch all published changelogs sorted by release_date DESC
 */
export async function getChangelogs(): Promise<Changelog[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("changelogs")
        .select("*")
        .eq("is_published", true)
        .order("release_date", { ascending: false });

      if (!error && data && data.length > 0) {
        return data as Changelog[];
      }
    } catch (e) {
      console.warn("Supabase fetch changelogs failed, using fallback:", e);
    }
  }
  return MOCK_CHANGELOGS;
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
  let list: Feedback[] = [];

  if (supabase) {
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
      if (!error && data) {
        list = data as Feedback[];
      }
    } catch (e) {
      console.warn("Supabase fetch feedback failed, using fallback:", e);
      list = [...inMemoryFeedback];
    }
  } else {
    list = [...inMemoryFeedback];
  }

  // Fallback filtering & sorting
  if (list.length === 0 && inMemoryFeedback.length > 0) {
    list = [...inMemoryFeedback];
  }

  if (type === "feature" || type === "bug") {
    list = list.filter((item) => item.type === type);
  }

  if (sort === "latest") {
    list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } else {
    list.sort((a, b) => b.upvotes - a.upvotes);
  }

  // Mark if current client hash has upvoted
  if (clientHash) {
    list = list.map((item) => ({
      ...item,
      has_upvoted: inMemoryUpvotes.has(`${item.id}:${clientHash}`),
    }));
  }

  return list;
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
  const newFeedback: Feedback = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `fb-${Date.now()}`,
    type: entry.type,
    title: entry.title.trim(),
    description: entry.description.trim(),
    author_name: entry.author_name?.trim() || "Anonymous",
    author_email: entry.author_email?.trim() || null,
    status: "under_review" as FeedbackStatus,
    upvotes: 1,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("feedback")
        .insert([
          {
            type: newFeedback.type,
            title: newFeedback.title,
            description: newFeedback.description,
            author_name: newFeedback.author_name,
            author_email: newFeedback.author_email,
            status: "under_review",
            upvotes: 1,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        return data as Feedback;
      }
    } catch (e) {
      console.warn("Supabase create feedback failed, using fallback:", e);
    }
  }

  // Add to fallback in-memory store
  inMemoryFeedback.unshift(newFeedback);
  return newFeedback;
}

/**
 * Toggle or increment upvote for feedback
 */
export async function upvoteFeedback(
  feedbackId: string,
  clientHash: string
): Promise<{ success: boolean; upvotes: number; action: "added" | "removed" | "already_voted" }> {
  const key = `${feedbackId}:${clientHash}`;

  if (supabase) {
    try {
      // Check deduplication table
      const { data: existingVote } = await supabase
        .from("feedback_upvotes")
        .select("id")
        .eq("feedback_id", feedbackId)
        .eq("client_hash", clientHash)
        .maybeSingle();

      if (existingVote) {
        // Remove vote
        await supabase.from("feedback_upvotes").delete().eq("feedback_id", feedbackId).eq("client_hash", clientHash);
        
        // Decrement feedback upvote count
        const { data: current } = await supabase.from("feedback").select("upvotes").eq("id", feedbackId).single();
        const newCount = Math.max(1, (current?.upvotes || 1) - 1);
        await supabase.from("feedback").update({ upvotes: newCount }).eq("id", feedbackId);
        inMemoryUpvotes.delete(key);
        return { success: true, upvotes: newCount, action: "removed" };
      } else {
        // Insert vote
        await supabase.from("feedback_upvotes").insert([{ feedback_id: feedbackId, client_hash: clientHash }]);
        
        // Increment feedback upvote count
        const { data: current } = await supabase.from("feedback").select("upvotes").eq("id", feedbackId).single();
        const newCount = (current?.upvotes || 0) + 1;
        await supabase.from("feedback").update({ upvotes: newCount }).eq("id", feedbackId);
        inMemoryUpvotes.add(key);
        return { success: true, upvotes: newCount, action: "added" };
      }
    } catch (e) {
      console.warn("Supabase upvote failed, using in-memory store:", e);
    }
  }

  // In-memory fallback
  const itemIndex = inMemoryFeedback.findIndex((f) => f.id === feedbackId);
  if (itemIndex === -1) {
    return { success: false, upvotes: 0, action: "already_voted" };
  }

  if (inMemoryUpvotes.has(key)) {
    inMemoryUpvotes.delete(key);
    inMemoryFeedback[itemIndex].upvotes = Math.max(1, inMemoryFeedback[itemIndex].upvotes - 1);
    return { success: true, upvotes: inMemoryFeedback[itemIndex].upvotes, action: "removed" };
  } else {
    inMemoryUpvotes.add(key);
    inMemoryFeedback[itemIndex].upvotes += 1;
    return { success: true, upvotes: inMemoryFeedback[itemIndex].upvotes, action: "added" };
  }
}
