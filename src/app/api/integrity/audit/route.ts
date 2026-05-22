import { NextResponse } from "next/server";
import { recomputeIntegrity } from "@/lib/integrity/recompute";

export async function GET() {
  try {
    const result = recomputeIntegrity();

    const driftRecords = result.records.filter(
      (record) => record.integrity_state !== "VERIFIED"
    );

    return NextResponse.json({
      ok: true,
      audit_status: result.integrity_state === "VERIFIED" ? "PASS" : "FAIL",
      integrity_state: result.integrity_state,
      audited_record_count: result.records.length,
      drift_record_count: driftRecords.length,
      tamper_visible: driftRecords.length > 0,
      warning:
        driftRecords.length > 0
          ? "Integrity drift detected. Runtime history requires human review."
          : "No integrity drift detected.",
      records: result.records
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        audit_status: "ERROR",
        error: String(error)
      },
      { status: 500 }
    );
  }
}
