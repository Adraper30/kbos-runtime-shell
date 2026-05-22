import { NextResponse } from "next/server";

import {
  buildHistoricalContinuity
} from "@/lib/history/historicalMemoryEngine";

export async function GET() {

  const result =
    buildHistoricalContinuity();

  return NextResponse.json({
    status:
      result.historical_state,

    result
  });
}
