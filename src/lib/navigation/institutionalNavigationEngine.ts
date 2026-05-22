import {
  buildRuntimeContinuityGraph,
  buildContinuityClusters
} from "@/lib/graph/runtimeGraphEngine";

export function buildInstitutionalNavigator() {
  const graph =
    buildRuntimeContinuityGraph();

  const clusters =
    buildContinuityClusters();

  return {
    navigator_state:
      "CONTINUITY_JOURNEY_ACTIVE",

    generated_at_utc:
      new Date().toISOString(),

    continuity_state:
      graph.graph_state,

    cluster_state:
      clusters.cluster_state,

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    narrative_control_present:
      false,

    surveillance_navigation_present:
      false,

    authority_navigation_present:
      false,

    predictive_interpretation_present:
      false,

    continuity_clusters:
      clusters.clusters,

    graph_summary: {
      node_count:
        graph.nodes.length,

      edge_count:
        graph.edges.length
    }
  };
}

export function buildTraceJourney(
  traceId: string
) {
  const graph =
    buildRuntimeContinuityGraph();

  const relatedNodes =
    graph.nodes.filter(
      (node) =>
        node.trace_id === traceId
    );

  const relatedIds =
    relatedNodes.map(
      (node) =>
        node.id
    );

  const relatedEdges =
    graph.edges.filter(
      (edge) =>
        relatedIds.includes(edge.source)
        ||
        relatedIds.includes(edge.target)
    );

  return {
    journey_state:
      "REPLAY_CONTEXT_VISIBLE",

    trace_id:
      traceId,

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    relationship_partial:
      true,

    challengeability_preserved:
      true,

    related_node_count:
      relatedNodes.length,

    related_edge_count:
      relatedEdges.length,

    nodes:
      relatedNodes,

    edges:
      relatedEdges
  };
}

export function buildOperationalMemory() {
  const graph =
    buildRuntimeContinuityGraph();

  return {
    memory_state:
      "MEMORY_FRAGMENT_VISIBLE",

    generated_at_utc:
      new Date().toISOString(),

    uncertainty_visible:
      true,

    human_review_required:
      true,

    challengeability_preserved:
      true,

    operational_memory_fragments:
      graph.nodes.map((node) => ({
        trace_id:
          node.trace_id,

        lineage_id:
          node.lineage_id,

        event_type:
          node.event_type,

        integrity_state:
          node.integrity_state,

        continuity_fragment_visible:
          true,

        replayable:
          true
      }))
  };
}
