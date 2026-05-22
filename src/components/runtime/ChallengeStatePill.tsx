import UnifiedRuntimeStatusBadge from "./UnifiedRuntimeStatusBadge";

export default function ChallengeStatePill() {
  return (
    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
      <div className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/40">
        Challenge State
      </div>

      <UnifiedRuntimeStatusBadge state="REVIEW_REQUIRED" />
    </div>
  );
}