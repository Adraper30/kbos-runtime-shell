import { NextResponse } from "next/server";

import {
  validateSemanticCompatibility
} from "@/lib/semantic/semanticRegistry";

export async function GET() {
  const result = validateSemanticCompatibility();

  return NextResponse.json({
    status: result.semantic_state,
    result
  });
}
