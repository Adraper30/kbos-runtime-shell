import {
  getRuntimeEvents
} from "@/lib/runtime/runtimeEventStore";

export type GraphRelationshipType =
  | "TRACE_LINKS_TO_TRACE"
  | "TRACE_LINKS_TO_REPLAY"
  | "TRACE_LINKS_TO_CHALLENGE"
  | "TRACE_LINKS_TO_REVIEW"
  | "TRACE_LINKS_TO_RECOVERY"
  | "TRACE_LINKS_TO_RECEIPT"
  | "TRACE_LINKS_TO_CONTRIBUTOR"
  | "REPLAY_LINKS_TO_REPLAY"
  | "CHALLENGE_LINKS_TO_REVIEW"
  | "RECOVERY_LINKS_TO_RECONSTRUCTION";

export type RuntimeGraphNode = {
  id: string;
  trace_id: string | null;
  lineage_id: string | null;
  event_type: string;
  integrity_state: string;
  created_at: string;
};

export type RuntimeGraphEdge = {
  source: string;
  target: string;
  relationship: GraphRelationshipType;
  relationship_state: string;
};

function determineRelationship(
  sourceType: string,
  targetType: string
): GraphRelationshipType {
  if (
    sourceType.includes("REPLAY") &&
    targetType.includes("REPLAY")
  ) {
    return "REPLAY_LINKS_TO_REPLAY";
  }

  if (
    sourceType.includes("CHALLENGE") &&
    targetType.includes("REVIEW")
  ) {
    return "CHALLENGE_LINKS_TO_REVIEW";
  }

  if (
    sourceType.includes("RECOVERY") &&
    targetType.includes("REPLAY")
  ) {
    return "RECOVERY_LINKS_TO_RECONSTRUCTION";
  }

  if (targetType.includes("REPLAY")) {
    return "TRACE_LINKS_TO_REPLAY";
  }

  if (targetType.includes("CHALLENGE")) {
    return "TRACE_LINKS_TO_CHALLENGE";
  }

  if (targetType.includes("REVIEW")) {
    return "TRACE_LINKS_TO_REVIEW";
  }

  if (targetType.includes("RECOVERY")) {
    return "TRACE_LINKS_TO_RECOVERY";
  }

  return "TRACE_LINKS_TO_TRACE";
}

export function buildRuntimeContinuityGraph() {
  const events = getRuntimeEvents();

  const nodes: RuntimeGraphNode[] = events.map((event: any) => ({
    id: event.id,
    trace_id: event.trace_id,
    lineage_id: event.lineage_id,
    event_type: event.event_type,
    integrity_state:
      event.integrity_state ??
      "HUMAN_REVIEW_REQUIRED",
    created_at: event.created_at
  }));

  const edges: RuntimeGraphEdge[] = [];

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const source = nodes[i];
      const target = nodes[j];

      const sharedTrace =
        source.trace_id &&
        target.trace_id &&
        source.trace_id === target.trace_id;

      const sharedLineage =
        source.lineage_id &&
        target.lineage_id &&
        source.lineage_id === target.lineage_id;

      if (sharedTrace || sharedLineage) {
        edges.push({
          source: source.id,
          target: target.id,
          relationship: determineRelationship(
            source.event_type,
            target.event_type
          ),
          relationship_state:
            sharedTrace && sharedLineage
              ? "CROSS_TRACE_LINK_VERIFIED"
              : "RELATIONSHIP_PARTIAL"
        });
      }
    }
  }

  return {
    graph_state:
      edges.length > 0
        ? "CONTINUITY_CLUSTER_ACTIVE"
        : "GRAPH_FRAGMENT_VISIBLE",
    generated_at_utc: new Date().toISOString(),
    node_count: nodes.length,
    edge_count: edges.length,
    human_review_required: true,
    challengeability_preserved: true,
    nodes,
    edges
  };
}

export function buildTraceCenteredGraph(
  traceId: string
) {
  const graph = buildRuntimeContinuityGraph();

  const relatedNodes = graph.nodes.filter(
    (node) => node.trace_id === traceId
  );

  const relatedIds = relatedNodes.map(
    (node) => node.id
  );

  const relatedEdges = graph.edges.filter(
    (edge) =>
      relatedIds.includes(edge.source) ||
      relatedIds.includes(edge.target)
  );

  return {
    trace_id: traceId,
    graph_state:
      relatedEdges.length > 0
        ? "REPLAY_CHAIN_VISIBLE"
        : "GRAPH_FRAGMENT_VISIBLE",
    related_node_count: relatedNodes.length,
    related_edge_count: relatedEdges.length,
    human_review_required: true,
    nodes: relatedNodes,
    edges: relatedEdges
  };
}

export function buildContinuityClusters() {
  const graph = buildRuntimeContinuityGraph();

  const clusters = new Map<string, RuntimeGraphNode[]>();

  for (const node of graph.nodes) {
    const key =
      node.lineage_id ??
      node.trace_id ??
      "UNCLUSTERED";

    if (!clusters.has(key)) {
      clusters.set(key, []);
    }

    clusters.get(key)?.push(node);
  }

  return {
    cluster_state: "CONTINUITY_CLUSTER_ACTIVE",
    generated_at_utc: new Date().toISOString(),
    cluster_count: clusters.size,
    human_review_required: true,
    clusters: Array.from(clusters.entries()).map(
      ([clusterId, nodes]) => ({
        cluster_id: clusterId,
        relationship_state:
          nodes.length > 1
            ? "CROSS_TRACE_LINK_VERIFIED"
            : "RELATIONSHIP_PARTIAL",
        node_count: nodes.length,
        nodes
      })
    )
  };
}

export function validateGraphIntegrity() {
  const graph = buildRuntimeContinuityGraph();

  const orphanNodes = graph.nodes.filter(
    (node) =>
      !graph.edges.find(
        (edge) =>
          edge.source === node.id ||
          edge.target === node.id
      )
  );

  return {
    integrity_state:
      orphanNodes.length === 0
        ? "GRAPH_INTEGRITY_VERIFIED"
        : "GRAPH_FRAGMENT_VISIBLE",
    orphan_count: orphanNodes.length,
    orphan_nodes: orphanNodes,
    hidden_relationships_present: false,
    authority_graph_present: false,
    trust_scoring_present: false,
    human_review_required: true
  };
}
