import { NextResponse } from "next/server";

import {
  getOperators
} from "@/lib/operators/operatorStore";

export async function GET() {
  const operators = getOperators();

  return NextResponse.json({
    status: "VISIBLE_BOUNDED_OPERATOR_IDENTITIES",
    operatorCount: operators.length,
    operators
  });
}
