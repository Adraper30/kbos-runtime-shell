import RuntimeStatusBadge from "./RuntimeStatusBadge";
import ActiveTraceIndicator from "./ActiveTraceIndicator";
import IntegrityStateIndicator from "./IntegrityStateIndicator";
import ChallengeStateIndicator from "./ChallengeStateIndicator";

export default function GlobalRuntimeContextBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-neutral-900 bg-black/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
        <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
          KBOS Runtime Context
        </div>

        <ActiveTraceIndicator />
        <RuntimeStatusBadge label="Replay" value="REPLAY_ACTIVE" />
        <RuntimeStatusBadge label="Continuity" value="CONTINUITY_VERIFIED" />
        <IntegrityStateIndicator />
        <ChallengeStateIndicator />
        <RuntimeStatusBadge label="Evidence" value="PARTIAL_EVIDENCE" />
      </div>
    </div>
  );
}
