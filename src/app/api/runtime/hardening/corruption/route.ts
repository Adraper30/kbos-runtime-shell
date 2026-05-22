import { NextResponse } from "next/server";

import {
  buildCorruptionVisibility
} from "@/lib/hardening/continuityHardeningEngine";

export async function GET() {

  const result =
    buildCorruptionVisibility();

  return NextResponse.json({
    status:
      result.corruption_state,

    result
  });
}
