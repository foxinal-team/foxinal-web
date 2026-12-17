import { NextResponse } from "next/server";
import { getChangelogs } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const changelogs = await getChangelogs();
    return NextResponse.json({
      success: true,
      data: changelogs,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch changelogs" },
      { status: 500 }
    );
  }
}
