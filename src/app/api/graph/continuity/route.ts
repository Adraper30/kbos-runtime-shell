import { NextResponse } from "next/server";

import {
  buildRuntimeContinuityGraph
} from "@/lib/graph/runtimeGraphEngine";

export async function GET() {
  const graph =
    buildRuntimeContinuityGraph();

  return NextResponse.json({
    status: graph.graph_state,
    result: graph
  });
}
