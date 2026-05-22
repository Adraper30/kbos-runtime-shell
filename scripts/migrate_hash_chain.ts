import { db } from "../src/lib/db";

const columns = db.prepare("PRAGMA table_info(operator_reviews)").all() as Array<{ name: string }>;
const names = columns.map((column) => column.name);

function addColumn(name: string, sql: string) {
  if (!names.includes(name)) {
    db.exec(sql);
  }
}

addColumn("review_hash", "ALTER TABLE operator_reviews ADD COLUMN review_hash TEXT");
addColumn("previous_review_hash", "ALTER TABLE operator_reviews ADD COLUMN previous_review_hash TEXT");
addColumn("review_chain_id", "ALTER TABLE operator_reviews ADD COLUMN review_chain_id TEXT");
addColumn("hash_chain_position", "ALTER TABLE operator_reviews ADD COLUMN hash_chain_position INTEGER");
addColumn("integrity_status", "ALTER TABLE operator_reviews ADD COLUMN integrity_status TEXT");
addColumn("tamper_detected", "ALTER TABLE operator_reviews ADD COLUMN tamper_detected INTEGER DEFAULT 0");

db.exec(`
CREATE TABLE IF NOT EXISTS receipt_exports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  receipt_id TEXT NOT NULL,
  record_type TEXT NOT NULL,
  record_id TEXT NOT NULL,
  sha256_hash TEXT NOT NULL,
  previous_hash TEXT,
  created_at_utc TEXT NOT NULL,
  chain_position INTEGER NOT NULL,
  export_path TEXT NOT NULL
);
`);

console.log("KBOS_HASH_CHAIN_DB_MIGRATION_COMPLETE");
