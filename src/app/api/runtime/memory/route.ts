import { NextResponse } from "next/server";

import {
  buildOperationalMemory
} from "@/lib/navigation/institutionalNavigationEngine";

export async function GET() {

  const result =
    buildOperationalMemory();

  return NextResponse.json({
    status:
      result.memory_state,

    result
  });
}
