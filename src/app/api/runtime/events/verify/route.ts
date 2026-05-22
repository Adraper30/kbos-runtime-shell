import { NextResponse } from "next/server";

import {
  verifyRuntimeEventIntegrity
} from "@/lib/runtime/runtimeEventStore";

export async function GET() {

  const result = verifyRuntimeEventIntegrity();

  return NextResponse.json({
    status: result.verified ? "VERIFIED" : "DRIFT_DETECTED",
    result
  });

}