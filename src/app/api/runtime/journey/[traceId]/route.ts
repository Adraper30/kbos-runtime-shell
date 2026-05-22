import { NextRequest, NextResponse }
from "next/server";

import {
  buildTraceJourney
} from "@/lib/navigation/institutionalNavigationEngine";

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{
      traceId: string;
    }>
  }
) {

  const params =
    await context.params;

  const result =
    buildTraceJourney(
      params.traceId
    );

  return NextResponse.json({
    status:
      result.journey_state,

    result
  });
}
