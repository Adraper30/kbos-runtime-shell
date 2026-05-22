import RuntimeStateLegend from "@/components/runtime/RuntimeStateLegend";
import ReplayStateIndicator from "@/components/runtime/ReplayStateIndicator";
import IntegrityStatePill from "@/components/runtime/IntegrityStatePill";
import ChallengeStatePill from "@/components/runtime/ChallengeStatePill";

export default function Page() {
  return (
    <main className="min-h-screen bg-black px-6 py-16">
      <div className="mx-auto max-w-6xl space-y-6">

        <div>
          <div className="mb-3 text-[11px] uppercase tracking-[0.32em] text-white/40">
            Runtime Visibility
          </div>

          <h1 className="text-4xl font-semibold text-white">
            Replayable operational traces with bounded authority.
          </h1>
        </div>

        <RuntimeStateLegend />

        <div className="grid gap-4 md:grid-cols-3">
          <ReplayStateIndicator />
          <IntegrityStatePill />
          <ChallengeStatePill />
        </div>

      </div>
    </main>
  );
}