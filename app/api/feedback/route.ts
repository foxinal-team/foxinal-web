import { NextRequest, NextResponse } from "next/server";
import { getFeedbackList, createFeedback } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "all";
    const sort = searchParams.get("sort") || "top";
    const clientHash = searchParams.get("client_hash") || undefined;

    const list = await getFeedbackList(type, sort, clientHash);
    return NextResponse.json({
      success: true,
      data: list,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch feedback" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, title, description, author_name, author_email } = body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Title is required" },
        { status: 400 }
      );
    }

    if (!description || typeof description !== "string" || description.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Description is required" },
        { status: 400 }
      );
    }

    if (type !== "feature" && type !== "bug") {
      return NextResponse.json(
        { success: false, error: "Invalid feedback type. Must be 'feature' or 'bug'" },
        { status: 400 }
      );
    }

    const newFeedback = await createFeedback({
      type,
      title: title.slice(0, 150),
      description: description.slice(0, 2000),
      author_name: author_name ? String(author_name).slice(0, 60) : "Anonymous",
      author_email: author_email ? String(author_email).slice(0, 120) : undefined,
    });

    return NextResponse.json(
      { success: true, data: newFeedback },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to submit feedback";
    const missingConfig = message.includes("not configured");
    return NextResponse.json(
      { success: false, error: message },
      { status: missingConfig ? 503 : 500 }
    );
  }
}
