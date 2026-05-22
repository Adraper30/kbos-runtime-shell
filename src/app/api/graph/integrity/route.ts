import { NextResponse } from "next/server";

import {
  validateGraphIntegrity
} from "@/lib/graph/runtimeGraphEngine";

export async function GET() {
  const integrity =
    validateGraphIntegrity();

  return NextResponse.json({
    status: integrity.integrity_state,
    result: integrity
  });
}
