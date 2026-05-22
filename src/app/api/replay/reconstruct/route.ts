import { NextResponse } from "next/server";

import {
  reconstructReplay
} from "@/lib/runtime/recoveryEngine";

export async function GET() {
  const result = reconstructReplay();

  return NextResponse.json({
    status: "RECONSTRUCTION_COMPLETE",
    result
  });
}
