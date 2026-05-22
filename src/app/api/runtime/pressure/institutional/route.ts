import { NextResponse } from "next/server";

import {
  buildInstitutionalPressureState
} from "@/lib/runtime/institutionalPressureEngine";

export async function GET() {
  return NextResponse.json(
    buildInstitutionalPressureState()
  );
}
