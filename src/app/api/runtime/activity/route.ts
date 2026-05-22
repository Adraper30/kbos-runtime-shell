import { NextResponse } from "next/server";
import { runtimeActivity } from "@/data/runtimeActivity";

export async function GET() {

  return NextResponse.json({
    ok: true,
    operational_state: "VISIBLE",
    activity_count: runtimeActivity.length,
    autonomy: false,
    human_review_centered: true,
    events: runtimeActivity
  });

}