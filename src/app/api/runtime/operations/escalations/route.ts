import { NextResponse } from "next/server";

import {
  buildGovernanceEscalations
} from "@/lib/operations/realWorldContinuityEngine";

export async function GET() {

  const result =
    buildGovernanceEscalations();

  return NextResponse.json({
    status:
      result.escalation_state,

    result
  });
}
