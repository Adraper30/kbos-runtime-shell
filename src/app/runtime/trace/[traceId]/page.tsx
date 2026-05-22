import TopNav from "@/components/TopNav";
import ContinuityLinkPanel from "@/components/ContinuityLinkPanel";

type Props = {
  params: Promise<{
    traceId: string;
  }>;
};

export default async function TraceDetailPage({ params }: Props) {
  const resolvedParams = await params;

  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <TopNav />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Trace Replay
        </div>

        <h1 className="mt-4 text-4xl font-semibold">
          {resolvedParams.traceId}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Replay-linked operational sequencing with bounded runtime visibility
          and challengeable continuity records.
        </p>

        <div className="mt-12">
          <ContinuityLinkPanel />
        </div>
      </section>
    </main>
  );
}
