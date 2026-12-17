import { NextResponse } from "next/server";
import { getLatestChangelog } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const latest = await getLatestChangelog();
    if (!latest) {
      return NextResponse.json(
        { success: false, error: "No published changelogs found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      version: latest.version,
      release_date: latest.release_date,
      title: latest.title,
      summary: latest.summary,
      content_markdown: latest.content_markdown,
      download_urls: latest.download_urls,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch latest changelog" },
      { status: 500 }
    );
  }
}
