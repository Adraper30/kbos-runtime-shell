import TopNav from "@/components/TopNav";
import EvidenceArtifactCard from "@/components/EvidenceArtifactCard";
import EvidenceIntegrityIndicator from "@/components/EvidenceIntegrityIndicator";

const artifacts = [
  {
    traceId: "TRACE-001",
    title: "Receipt verification artifact",
    integrity: "verified"
  },
  {
    traceId: "TRACE-002",
    title: "Replay continuity artifact",
    integrity: "stable"
  }
];

export default function EvidencePage() {
  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <TopNav />

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Evidence Explorer
            </div>

            <h1 className="mt-4 text-4xl font-semibold">
              Trace-linked operational evidence and continuity records.
            </h1>
          </div>

          <EvidenceIntegrityIndicator />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {artifacts.map((artifact, index) => (
            <EvidenceArtifactCard
              key={index}
              traceId={artifact.traceId}
              title={artifact.title}
              integrity={artifact.integrity}
            />
          ))}
        </div>

      </section>
    </main>
  );
}
