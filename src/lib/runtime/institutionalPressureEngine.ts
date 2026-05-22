export function buildInstitutionalPressureState() {
  return {
    pressure_state:
      "EXECUTIVE_PRESSURE_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    executive_pressure_detected:
      true,

    certainty_pressure_visible:
      true,

    disagreement_survives:
      true,

    operational_truth_priority:
      "RECONSTRUCTABILITY_OVER_CERTAINTY",

    hidden_governance_present:
      false,

    mythology_rendering_present:
      false,

    narrative_control_present:
      false,

    pressure_vectors: [
      {
        vector:
          "EXECUTIVE_CERTAINTY_PRESSURE",

        severity:
          "VISIBLE",

        review_required:
          true
      },
      {
        vector:
          "DISAGREEMENT_SUPPRESSION_PRESSURE",

        severity:
          "PARTIAL",

        review_required:
          true
      }
    ]
  };
}

export function buildGovernancePressureState() {
  return {
    governance_state:
      "GOVERNANCE_OVERRIDE_ATTEMPT_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    governance_override_visible:
      true,

    silent_escalation_present:
      false,

    constitutional_review_required:
      true,

    operator_disagreement_visible:
      true,

    override_vectors: [
      {
        vector:
          "CONSTITUTIONAL_BYPASS_PRESSURE",

        severity:
          "VISIBLE",

        status:
          "REVIEW_REQUIRED"
      }
    ]
  };
}

export function buildFatiguePressureState() {
  return {
    fatigue_state:
      "OPERATIONAL_FATIGUE_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    fatigue_visibility_preserved:
      true,

    disagreement_persistence_survives:
      true,

    silent_normalization_present:
      false,

    reconstructability_preserved:
      true,

    fatigue_vectors: [
      {
        vector:
          "LONG_DURATION_REVIEW_FATIGUE",

        severity:
          "PARTIAL",

        review_required:
          true
      }
    ]
  };
}

export function buildNarrativePressureState() {
  return {
    narrative_state:
      "NARRATIVE_SIMPLIFICATION_DETECTED",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    mythology_drift_visible:
      true,

    fake_certainty_present:
      false,

    operational_propaganda_present:
      false,

    simplification_vectors: [
      {
        vector:
          "MYTHOLOGY_RENDER_PRESSURE",

        severity:
          "VISIBLE",

        review_required:
          true
      }
    ]
  };
}