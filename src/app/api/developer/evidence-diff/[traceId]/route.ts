import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ traceId: string }> }
) {
  const { traceId } = await context.params;

  return NextResponse.json({
    trace_id: traceId,

    evidence_comparison: {
      expected_artifacts: [
        "receipt.json",
        "review-chain.json",
        "integrity-audit.json"
      ],

      present_artifacts: [
        "receipt.json",
        "integrity-audit.json"
      ],

      missing_artifacts: [
        "review-chain.json"
      ]
    },

    integrity_findings: {
      linkage_missing: true,
      replay_visibility_preserved: true,
      downstream_drift_visible: true
    },

    challengeability: {
      operator_can_escalate: true,
      hidden_moderation: false
    }
  });
}