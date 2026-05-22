import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ traceId: string }> }
) {
  const { traceId } = await context.params;

  return NextResponse.json({
    trace_id: traceId,

    expected_replay: {
      integrity_state: "VERIFIED",
      lineage_state: "CONNECTED"
    },

    current_replay: {
      integrity_state: "DRIFT_DETECTED",
      lineage_state: "CHAIN_BROKEN"
    },

    divergence: {
      replay_match: false,
      challenge_required: true,
      operator_review_required: true
    }
  });
}