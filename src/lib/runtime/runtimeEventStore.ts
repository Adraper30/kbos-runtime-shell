import Database from "better-sqlite3";
import crypto from "crypto";
import path from "path";
import fs from "fs";

const runtimeDataDir = path.join(process.cwd(), "runtime-data");

if (!fs.existsSync(runtimeDataDir)) {
  fs.mkdirSync(runtimeDataDir, { recursive: true });
}

const dbPath = path.join(runtimeDataDir, "runtime-events.db");

const db = new Database(dbPath);

db.exec(`
CREATE TABLE IF NOT EXISTS runtime_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  trace_id TEXT,
  lineage_id TEXT,
  payload_json TEXT NOT NULL,
  receipt_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  appended_by_operator_id TEXT
);
`);

type RuntimeEventRecord = {
  id: string;
  event_type: string;
  trace_id: string | null;
  lineage_id: string | null;
  payload_json: string;
  receipt_hash: string;
  created_at: string;
  appended_by_operator_id: string | null;
};

export type RuntimeEventType =
  | "TRACE_CREATED"
  | "REPLAY_GENERATED"
  | "INTEGRITY_AUDIT_EXECUTED"
  | "DRIFT_DETECTED"
  | "CHALLENGE_SUBMITTED"
  | "REVIEW_RECORDED"
  | "CONTINUITY_RESTORED"
  | "REPLAY_RECOMPUTED"
  | "RECEIPT_VERIFIED";

export function appendRuntimeEvent(input: {
  eventType: RuntimeEventType;
  traceId?: string;
  lineageId?: string;
  payload: unknown;
  appendedByOperatorId?: string;
}) {
  const createdAt = new Date().toISOString();

  const id = crypto.randomUUID();

  const payloadJson = JSON.stringify(input.payload);

  const appendedByOperatorId =
    input.appendedByOperatorId ?? "OP-LOCAL-001";

  const receiptHash = crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        id,
        eventType: input.eventType,
        traceId: input.traceId,
        lineageId: input.lineageId,
        payloadJson,
        createdAt,
        appendedByOperatorId
      })
    )
    .digest("hex");

  db.prepare(`
    INSERT INTO runtime_events (
      id,
      event_type,
      trace_id,
      lineage_id,
      payload_json,
      receipt_hash,
      created_at,
      appended_by_operator_id
    )
    VALUES (
      @id,
      @event_type,
      @trace_id,
      @lineage_id,
      @payload_json,
      @receipt_hash,
      @created_at,
      @appended_by_operator_id
    )
  `).run({
    id,
    event_type: input.eventType,
    trace_id: input.traceId ?? null,
    lineage_id: input.lineageId ?? null,
    payload_json: payloadJson,
    receipt_hash: receiptHash,
    created_at: createdAt,
    appended_by_operator_id: appendedByOperatorId
  });

  return {
    id,
    receiptHash,
    createdAt,
    appendedByOperatorId
  };
}

export function getRuntimeEvents(): RuntimeEventRecord[] {
  return db.prepare(`
    SELECT *
    FROM runtime_events
    ORDER BY created_at DESC
  `).all() as RuntimeEventRecord[];
}

export function verifyRuntimeEventIntegrity() {
  const events = getRuntimeEvents();

  const failures: string[] = [];

  for (const event of events) {
    const recomputedHash = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          id: event.id,
          eventType: event.event_type,
          traceId: event.trace_id,
          lineageId: event.lineage_id,
          payloadJson: event.payload_json,
          createdAt: event.created_at,
          appendedByOperatorId:
            event.appended_by_operator_id
        })
      )
      .digest("hex");

    if (recomputedHash !== event.receipt_hash) {
      failures.push(event.id);
    }
  }

  return {
    verified: failures.length === 0,
    failureCount: failures.length,
    failedEventIds: failures
  };
}
