import { NextResponse } from "next/server";

import {
  buildSemanticEvolution
} from "@/lib/history/historicalMemoryEngine";

export async function GET() {

  const result =
    buildSemanticEvolution();

  return NextResponse.json({
    status:
      result.semantic_state,

    result
  });
}
