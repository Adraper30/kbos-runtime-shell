import { NextResponse } from "next/server";

import {
  buildConstitutionalAuditVisibility
} from "@/lib/hardening/continuityHardeningEngine";

export async function GET() {

  const result =
    buildConstitutionalAuditVisibility();

  return NextResponse.json({
    status:
      result.constitutional_state,

    result
  });
}
