import TopNav from "@/components/TopNav";
import ContinuityTimeline from "@/components/ContinuityTimeline";
import ArchivalPersistencePanel from "@/components/ArchivalPersistencePanel";

export default function ContinuityPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <TopNav />

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Continuity Layer
        </div>

        <h1 className="mt-4 text-4xl font-semibold">
          Historical continuity and archival survivability.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Replay-linked operational continuity with bounded historical visibility
          and challengeable archival persistence.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ContinuityTimeline />
          <ArchivalPersistencePanel />
        </div>

      </section>
    </main>
  );
}
