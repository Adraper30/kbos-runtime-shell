import { NextResponse } from "next/server";

import {
  buildFatiguePressureState
} from "@/lib/runtime/institutionalPressureEngine";

export async function GET() {
  return NextResponse.json(
    buildFatiguePressureState()
  );
}