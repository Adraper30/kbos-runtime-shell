import {
  NextRequest,
  NextResponse
} from "next/server";

import {
  buildHistoricalReplay
} from "@/lib/history/historicalMemoryEngine";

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
    buildHistoricalReplay(
      params.traceId
    );

  return NextResponse.json({
    status:
      result.replay_state,

    result
  });
}
