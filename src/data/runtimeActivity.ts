export const runtimeActivity = [
  {
    id: "evt-001",
    type: "trace_created",
    title: "Trace lineage created",
    description: "TRACE-001 linked to replay continuity chain.",
    timestamp: "2026-05-20 17:34 PT"
  },

  {
    id: "evt-002",
    type: "replay_generated",
    title: "Replay generated",
    description: "Replay continuity reconstruction completed.",
    timestamp: "2026-05-20 17:36 PT"
  },

  {
    id: "evt-003",
    type: "integrity_audit_completed",
    title: "Integrity audit completed",
    description: "Chain recomputation finished successfully.",
    timestamp: "2026-05-20 17:38 PT"
  },

  {
    id: "evt-004",
    type: "drift_detected",
    title: "Integrity drift detected",
    description: "Stored replay diverged from recomputed lineage.",
    timestamp: "2026-05-20 17:39 PT"
  },

  {
    id: "evt-005",
    type: "challenge_submitted",
    title: "Challenge escalation opened",
    description: "Operator review requested for replay divergence.",
    timestamp: "2026-05-20 17:41 PT"
  }
];