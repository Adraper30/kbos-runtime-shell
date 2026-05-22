import { NextResponse } from "next/server";

import {
  buildReplayConflicts
} from "@/lib/operations/realWorldContinuityEngine";

export async function GET() {

  const result =
    buildReplayConflicts();

  return NextResponse.json({
    status:
      result.replay_state,

    result
  });
}
