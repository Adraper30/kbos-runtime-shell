import { db } from "../src/lib/db";

db.prepare(`
INSERT INTO operators (
  operator_id,
  display_name
)
VALUES (?, ?)
`).run(
  "OP-001",
  "Runtime Operator"
);

db.prepare(`
INSERT INTO runtime_traces (
  trace_id,
  title
)
VALUES (?, ?)
`).run(
  "TRACE-001",
  "Replay continuity trace"
);

db.prepare(`
INSERT INTO challenges (
  challenge_id,
  trace_id,
  title,
  status,
  created_at
)
VALUES (?, ?, ?, ?, ?)
`).run(
  "CHAL-001",
  "TRACE-001",
  "Replay continuity discrepancy review",
  "under_review",
  new Date().toISOString()
);

db.prepare(`
INSERT INTO operator_reviews (
  review_id,
  challenge_id,
  operator_id,
  review_note,
  created_at
)
VALUES (?, ?, ?, ?, ?)
`).run(
  "REV-001",
  "CHAL-001",
  "OP-001",
  "Operational review initiated.",
  new Date().toISOString()
);

db.prepare(`
INSERT INTO evidence_artifacts (
  artifact_id,
  trace_id,
  title
)
VALUES (?, ?, ?)
`).run(
  "ART-001",
  "TRACE-001",
  "Replay continuity artifact"
);

console.log("KBOS_SEED_COMPLETE");
