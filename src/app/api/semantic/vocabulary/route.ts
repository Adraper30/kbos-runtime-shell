import { NextResponse } from "next/server";

import {
  getSemanticVocabulary
} from "@/lib/semantic/semanticRegistry";

export async function GET() {
  return NextResponse.json({
    status: "VOCABULARY_COMPATIBLE",
    result: getSemanticVocabulary()
  });
}
