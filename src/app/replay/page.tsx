import TopNav from "@/components/TopNav";
import ReplayTimeline from "@/components/ReplayTimeline";
import ReplayStatusIndicator from "@/components/ReplayStatusIndicator";

const replayEvents = [
  {
    timestamp: "13:02",
    action: "receipt verified",
    continuity: "linked"
  },
  {
    timestamp: "13:05",
    action: "review opened",
    continuity: "linked"
  },
  {
    timestamp: "13:08",
    action: "replay generated",
    continuity: "stable"
  }
];

export default function ReplayPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <TopNav />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Replay Explorer
            </div>

            <h1 className="mt-4 text-4xl font-semibold">
              Replayable operational history with continuity linkage.
            </h1>
          </div>

          <ReplayStatusIndicator />
        </div>

        <div className="mt-12 space-y-4">
          {replayEvents.map((event, index) => (
            <ReplayTimeline
              key={index}
              timestamp={event.timestamp}
              action={event.action}
              continuity={event.continuity}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
