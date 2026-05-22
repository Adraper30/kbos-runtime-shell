export type SemanticState =
  | "SEMANTICALLY_COMPATIBLE"
  | "SEMANTIC_DRIFT_DETECTED"
  | "HISTORICAL_MEANING_PARTIAL"
  | "REINTERPRETATION_REQUIRED"
  | "VOCABULARY_COMPATIBLE"
  | "VOCABULARY_FRAGMENTED"
  | "HUMAN_INTERPRETATION_REQUIRED";

export const semanticVocabulary = [
  {
    state: "VERIFIED",
    meaning: "Evidence and lineage currently match the recomputed runtime record.",
    boundary: "Does not mean absolute truth."
  },
  {
    state: "CHALLENGED",
    meaning: "A human challenge exists against the runtime interpretation.",
    boundary: "Does not mean the challenge is automatically correct."
  },
  {
    state: "PARTIAL_EVIDENCE",
    meaning: "Some supporting evidence is missing or incomplete.",
    boundary: "Must not be hidden or upgraded to certainty."
  },
  {
    state: "CONTINUITY_VERIFIED",
    meaning: "Continuity linkage is currently reconstructable.",
    boundary: "Does not imply permanent immutability."
  },
  {
    state: "REVIEW_REQUIRED",
    meaning: "Human review is needed before trust increases.",
    boundary: "No automated authority is created."
  },
  {
    state: "REPLAY_ACTIVE",
    meaning: "Replay reconstruction is available for inspection.",
    boundary: "Replay is not mythology or perfect truth."
  },
  {
    state: "INTEGRITY_WARNING",
    meaning: "Integrity drift or uncertainty is visible.",
    boundary: "Warning does not silently repair anything."
  },
  {
    state: "RECOVERY_PARTIAL",
    meaning: "Recovery is possible but incomplete.",
    boundary: "Partial recovery must remain visible."
  },
  {
    state: "REPLAY_DIVERGENCE_DETECTED",
    meaning: "Persisted replay differs from recomputed replay.",
    boundary: "Requires review, not automatic rewrite."
  },
  {
    state: "LINEAGE_BROKEN",
    meaning: "A required relationship between records is missing or invalid.",
    boundary: "Broken lineage must not be hidden."
  },
  {
    state: "HUMAN_REVIEW_REQUIRED",
    meaning: "A human must inspect before operational confidence increases.",
    boundary: "Human review visibility does not create rank or scoring."
  }
];

export function getSemanticVocabulary() {
  return {
    vocabulary_version: "semantic.v1",
    generated_at_utc: new Date().toISOString(),
    states: semanticVocabulary
  };
}

export function validateSemanticCompatibility() {
  const states = getSemanticVocabulary().states;

  const missingMeaning = states.filter(
    (item) => !item.meaning || !item.boundary
  );

  const forbiddenLanguage = states.filter(
    (item) =>
      item.meaning.toLowerCase().includes("absolute truth") ||
      item.meaning.toLowerCase().includes("automatic authority") ||
      item.meaning.toLowerCase().includes("surveillance")
  );

  const compatible =
    missingMeaning.length === 0 &&
    forbiddenLanguage.length === 0;

  return {
    semantic_state: compatible
      ? "SEMANTICALLY_COMPATIBLE"
      : "SEMANTIC_DRIFT_DETECTED",
    vocabulary_state: compatible
      ? "VOCABULARY_COMPATIBLE"
      : "VOCABULARY_FRAGMENTED",
    compatible,
    checked_state_count: states.length,
    missing_meaning_count: missingMeaning.length,
    forbidden_language_count: forbiddenLanguage.length,
    human_interpretation_required: true,
    drift_visible: !compatible,
    checked_at_utc: new Date().toISOString()
  };
}
