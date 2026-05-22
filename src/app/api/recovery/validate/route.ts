import { NextResponse } from "next/server";

import {
  validateRecovery
} from "@/lib/runtime/recoveryEngine";

export async function GET() {
  const result = validateRecovery();

  return NextResponse.json({
    status: result.recovery_state,
    result
  });
}
