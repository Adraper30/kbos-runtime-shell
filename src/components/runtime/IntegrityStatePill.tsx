import UnifiedRuntimeStatusBadge from "./UnifiedRuntimeStatusBadge";

export default function IntegrityStatePill() {
  return (
    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4">
      <div className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/40">
        Integrity State
      </div>

      <UnifiedRuntimeStatusBadge state="DRIFT_DETECTED" />
    </div>
  );
}