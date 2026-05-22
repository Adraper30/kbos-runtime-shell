import { NextResponse } from "next/server";

import {
  buildFailureInjectionVisibility
} from "@/lib/hardening/continuityHardeningEngine";

export async function GET() {

  const result =
    buildFailureInjectionVisibility();

  return NextResponse.json({
    status:
      result.survivability_state,

    result
  });
}
