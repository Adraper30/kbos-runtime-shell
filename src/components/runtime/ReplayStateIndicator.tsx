import UnifiedRuntimeStatusBadge from "./UnifiedRuntimeStatusBadge";

export default function ReplayStateIndicator() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
      <div className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/40">
        Replay State
      </div>

      <UnifiedRuntimeStatusBadge state="REPLAY_ACTIVE" />
    </div>
  );
}