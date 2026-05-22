import {
  buildRuntimeContinuityGraph
} from "@/lib/graph/runtimeGraphEngine";

import {
  getSemanticVocabulary
} from "@/lib/semantic/semanticRegistry";

export type HistoricalMemoryState =
  | "HISTORICAL_CONTINUITY_VISIBLE"
  | "SEMANTIC_AGING_VISIBLE"
  | "VOCABULARY_COMPATIBLE"
  | "HISTORICAL_FRAGMENT_VISIBLE"
  | "RECONSTRUCTION_REQUIRED"
  | "PARTIAL_HISTORICAL_SURVIVABILITY"
  | "HUMAN_REVIEW_REQUIRED"
  | "UNCERTAINTY_PRESERVED";

export function buildHistoricalContinuity() {

  const graph =
    buildRuntimeContinuityGraph();

  const vocabulary =
    getSemanticVocabulary();

  return {
    historical_state:
      "HISTORICAL_CONTINUITY_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_preserved:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    historical_rewriting_present:
      false,

    mythology_rendering_present:
      false,

    retroactive_authority_present:
      false,

    node_count:
      graph.nodes.length,

    edge_count:
      graph.edges.length,

    semantic_state_count:
      vocabulary.states.length,

    fragmented_history_visible:
      true,

    continuity_fragments:
      graph.nodes.map((node) => ({

        trace_id:
          node.trace_id,

        lineage_id:
          node.lineage_id,

        event_type:
          node.event_type,

        integrity_state:
          node.integrity_state,

        historical_fragment_visible:
          true,

        replay_reconstructable:
          true,

        uncertainty_preserved:
          true
      }))
  };
}

export function buildHistoricalReplay(
  traceId: string
) {

  const graph =
    buildRuntimeContinuityGraph();

  const relatedNodes =
    graph.nodes.filter(
      (node) =>
        node.trace_id === traceId
    );

  return {
    replay_state:
      relatedNodes.length > 0
        ? "PARTIAL_HISTORICAL_SURVIVABILITY"
        : "RECONSTRUCTION_REQUIRED",

    generated_at_utc:
      new Date().toISOString(),

    trace_id:
      traceId,

    uncertainty_preserved:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    historical_reconstruction_visible:
      true,

    replay_fragments:
      relatedNodes
  };
}

export function buildSemanticEvolution() {

  const vocabulary =
    getSemanticVocabulary();

  return {
    semantic_state:
      "SEMANTIC_AGING_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_preserved:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    silent_overwrite_present:
      false,

    frozen_semantics_present:
      false,

    vocabulary_compatibility:
      "VOCABULARY_COMPATIBLE",

    semantic_fragments:
      vocabulary.states.map((state) => ({
        state:
          state.state,

        meaning:
          state.meaning,

        boundary:
          state.boundary,

        semantic_evolution_visible:
          true,

        reinterpretation_required:
          false
      }))
  };
}
