import { NextResponse } from "next/server";

import {
  buildNarrativePressureState
} from "@/lib/runtime/institutionalPressureEngine";

export async function GET() {
  return NextResponse.json(
    buildNarrativePressureState()
  );
}