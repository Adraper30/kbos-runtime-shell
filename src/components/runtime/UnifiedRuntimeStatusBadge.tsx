import { RuntimeStateKey, RUNTIME_STATES } from "@/lib/runtimeStates";

type Props = {
  state: RuntimeStateKey;
};

const toneMap: Record<string, string> = {
  emerald: "border-emerald-500/30 text-emerald-300 bg-emerald-500/10",
  red: "border-red-500/30 text-red-300 bg-red-500/10",
  amber: "border-amber-500/30 text-amber-300 bg-amber-500/10",
  orange: "border-orange-500/30 text-orange-300 bg-orange-500/10",
  yellow: "border-yellow-500/30 text-yellow-300 bg-yellow-500/10",
  cyan: "border-cyan-500/30 text-cyan-300 bg-cyan-500/10",
  violet: "border-violet-500/30 text-violet-300 bg-violet-500/10"
};

export default function UnifiedRuntimeStatusBadge({
  state
}: Props) {
  const config = RUNTIME_STATES[state];

  return (
    <div
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] tracking-[0.24em] ${toneMap[config.tone]}`}
    >
      {config.label}
    </div>
  );
}