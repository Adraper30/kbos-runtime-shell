import { NextResponse } from "next/server";

import {
  buildContinuityClusters
} from "@/lib/graph/runtimeGraphEngine";

export async function GET() {
  const clusters =
    buildContinuityClusters();

  return NextResponse.json({
    status: clusters.cluster_state,
    result: clusters
  });
}
