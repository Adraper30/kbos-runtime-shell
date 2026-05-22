import { NextResponse } from "next/server";

import {
  buildReplayDivergenceVisibility
} from "@/lib/hardening/continuityHardeningEngine";

export async function GET() {

  const result =
    buildReplayDivergenceVisibility();

  return NextResponse.json({
    status:
      result.divergence_state,

    result
  });
}
