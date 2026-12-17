import { NextRequest, NextResponse } from "next/server";
import { upvoteFeedback } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const clientHash =
      body.client_hash ||
      request.headers.get("x-forwarded-for") ||
      request.headers.get("user-agent") ||
      "anonymous-client";

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Feedback ID is required" },
        { status: 400 }
      );
    }

    const result = await upvoteFeedback(id, clientHash);
    return NextResponse.json({
      success: result.success,
      upvotes: result.upvotes,
      action: result.action,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to process upvote" },
      { status: 500 }
    );
  }
}
