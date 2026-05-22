import { NextResponse } from "next/server";

import {
  buildOperationalIntegrity
} from "@/lib/operations/realWorldContinuityEngine";

export async function GET() {

  const result =
    buildOperationalIntegrity();

  return NextResponse.json({
    status:
      result.integrity_state,

    result
  });
}
