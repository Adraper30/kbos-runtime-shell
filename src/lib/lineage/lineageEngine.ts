import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(
  process.cwd(),
  "runtime-data",
  "runtime-events.db"
);

const db = new Database(dbPath);

export type LineageIntegrityState =
  | "LINEAGE_VERIFIED"
  | "LINEAGE_PARTIAL"
  | "LINEAGE_BROKEN"
  | "MISSING_REFERENCE"
  | "RECOMPUTATION_REQUIRED"
  | "OPERATOR_ATTRIBUTION_PRESENT"
  | "RECEIPT_LINK_VERIFIED";

export type RuntimeLineageRecord = {
  event_id: string;
  trace_id: string | null;
  lineage_id: string | null;
  receipt_hash: string;
  appended_by_operator_id: string | null;
  integrity_state: LineageIntegrityState;
};

export function recomputeLineage() {

  const rows = db.prepare(`
    SELECT
      id,
      trace_id,
      lineage_id,
      receipt_hash,
      appended_by_operator_id
    FROM runtime_events
    ORDER BY created_at DESC
  `).all() as Array<{
    id: string;
    trace_id: string | null;
    lineage_id: string | null;
    receipt_hash: string;
    appended_by_operator_id: string | null;
  }>;

  const lineageRecords: RuntimeLineageRecord[] = rows.map((row) => {

    let integrityState: LineageIntegrityState =
      "LINEAGE_VERIFIED";

    if (!row.trace_id) {
      integrityState = "MISSING_REFERENCE";
    }

    if (!row.appended_by_operator_id) {
      integrityState = "LINEAGE_PARTIAL";
    }

    return {
      event_id: row.id,
      trace_id: row.trace_id,
      lineage_id: row.lineage_id,
      receipt_hash: row.receipt_hash,
      appended_by_operator_id:
        row.appended_by_operator_id,
      integrity_state: integrityState
    };
  });

  return {
    recomputed_at_utc: new Date().toISOString(),
    total_records: lineageRecords.length,
    lineage_records: lineageRecords
  };
}

export function verifyLineage() {

  const recomputed = recomputeLineage();

  const broken = recomputed.lineage_records.filter(
    (record) =>
      record.integrity_state !== "LINEAGE_VERIFIED"
  );

  return {
    verified: broken.length === 0,
    broken_count: broken.length,
    total_records: recomputed.total_records,
    broken_records: broken,
    recomputed_at_utc:
      recomputed.recomputed_at_utc
  };
}
