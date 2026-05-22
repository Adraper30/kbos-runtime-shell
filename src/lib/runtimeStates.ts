export const RUNTIME_STATES = {
  VERIFIED: {
    label: "VERIFIED",
    tone: "emerald",
    description: "Replay lineage and evidence remain stable."
  },

  DRIFT_DETECTED: {
    label: "DRIFT_DETECTED",
    tone: "red",
    description: "Stored replay diverged from recomputed lineage."
  },

  REVIEW_REQUIRED: {
    label: "REVIEW_REQUIRED",
    tone: "amber",
    description: "Human review required before confidence increases."
  },

  CHALLENGED: {
    label: "CHALLENGED",
    tone: "orange",
    description: "Runtime conclusion is under active challenge."
  },

  PARTIAL_EVIDENCE: {
    label: "PARTIAL_EVIDENCE",
    tone: "yellow",
    description: "Evidence linkage remains incomplete."
  },

  CONTINUITY_VERIFIED: {
    label: "CONTINUITY_VERIFIED",
    tone: "cyan",
    description: "Continuity lineage remains connected."
  },

  REPLAY_ACTIVE: {
    label: "REPLAY_ACTIVE",
    tone: "violet",
    description: "Replay reconstruction is active and inspectable."
  },

  INTEGRITY_WARNING: {
    label: "INTEGRITY_WARNING",
    tone: "red",
    description: "Integrity visibility indicates unresolved drift."
  }
} as const;

export type RuntimeStateKey = keyof typeof RUNTIME_STATES;