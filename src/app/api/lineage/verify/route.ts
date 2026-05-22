import { NextResponse } from "next/server";

import {
  verifyLineage
} from "@/lib/lineage/lineageEngine";

export async function GET() {

  const result = verifyLineage();

  return NextResponse.json({
    status:
      result.verified
        ? "LINEAGE_VERIFIED"
        : "LINEAGE_PARTIAL",

    result
  });

}
