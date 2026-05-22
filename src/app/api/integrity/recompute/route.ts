import { NextResponse } from "next/server";

import { recomputeIntegrity }
from "@/lib/integrity/recompute";

export async function GET() {

  try {

    const result =
      recomputeIntegrity();

    return NextResponse.json({
      ok: true,
      integrity_state:
        result.integrity_state,
      audited_record_count:
        result.records.length,
      records:
        result.records
    });

  } catch (error) {

    return NextResponse.json(
      {
        ok: false,
        error: String(error)
      },
      {
        status: 500
      }
    );
  }
}
