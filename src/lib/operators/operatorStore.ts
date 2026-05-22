import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const runtimeDataDir = path.join(process.cwd(), "runtime-data");

if (!fs.existsSync(runtimeDataDir)) {
  fs.mkdirSync(runtimeDataDir, { recursive: true });
}

const dbPath = path.join(runtimeDataDir, "runtime-events.db");

const db = new Database(dbPath);

db.exec(`
CREATE TABLE IF NOT EXISTS operators (
  operator_id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  role_label TEXT NOT NULL,
  active_status TEXT NOT NULL,
  created_at_utc TEXT NOT NULL,
  last_review_at_utc TEXT,
  attribution_scope TEXT NOT NULL
);
`);

const runtimeEventColumns = db.prepare(`
  PRAGMA table_info(runtime_events)
`).all() as Array<{ name: string }>;

const hasOperatorColumn = runtimeEventColumns.some(
  (column) => column.name === "appended_by_operator_id"
);

if (!hasOperatorColumn) {
  db.exec(`
    ALTER TABLE runtime_events
    ADD COLUMN appended_by_operator_id TEXT
  `);
}

db.prepare(`
INSERT OR IGNORE INTO operators (
  operator_id,
  display_name,
  role_label,
  active_status,
  created_at_utc,
  last_review_at_utc,
  attribution_scope
)
VALUES (
  @operator_id,
  @display_name,
  @role_label,
  @active_status,
  @created_at_utc,
  @last_review_at_utc,
  @attribution_scope
)
`).run({
  operator_id: "OP-LOCAL-001",
  display_name: "Local Runtime Operator",
  role_label: "operator",
  active_status: "active",
  created_at_utc: new Date().toISOString(),
  last_review_at_utc: null,
  attribution_scope: "local_runtime_attribution_only"
});

export function getOperators() {
  return db.prepare(`
    SELECT *
    FROM operators
    ORDER BY created_at_utc ASC
  `).all();
}

export function getOperator(operatorId: string) {
  return db.prepare(`
    SELECT *
    FROM operators
    WHERE operator_id = ?
  `).get(operatorId);
}

export function getDefaultOperatorId() {
  return "OP-LOCAL-001";
}
