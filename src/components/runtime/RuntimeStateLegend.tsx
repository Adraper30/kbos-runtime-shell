import { RUNTIME_STATES } from "@/lib/runtimeStates";
import UnifiedRuntimeStatusBadge from "./UnifiedRuntimeStatusBadge";

export default function RuntimeStateLegend() {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="mb-5 text-[10px] uppercase tracking-[0.32em] text-white/40">
        Runtime State Legend
      </div>

      <div className="flex flex-wrap gap-3">
        {Object.keys(RUNTIME_STATES).map((state) => (
          <UnifiedRuntimeStatusBadge
            key={state}
            state={state as keyof typeof RUNTIME_STATES}
          />
        ))}
      </div>
    </div>
  );
}