import { NextResponse } from "next/server";

import {
  recomputeLineage
} from "@/lib/lineage/lineageEngine";

export async function GET() {

  const result = recomputeLineage();

  return NextResponse.json({
    status: "RECOMPUTATION_COMPLETE",
    result
  });

}
