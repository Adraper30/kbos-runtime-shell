import { NextResponse } from "next/server";

import {
  buildGovernancePressureState
} from "@/lib/runtime/institutionalPressureEngine";

export async function GET() {
  return NextResponse.json(
    buildGovernancePressureState()
  );
}