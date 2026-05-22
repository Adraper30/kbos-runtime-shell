import { NextResponse } from "next/server";

import {
  buildRecoveryOperations
} from "@/lib/operations/realWorldContinuityEngine";

export async function GET() {

  const result =
    buildRecoveryOperations();

  return NextResponse.json({
    status:
      result.recovery_state,

    result
  });
}
