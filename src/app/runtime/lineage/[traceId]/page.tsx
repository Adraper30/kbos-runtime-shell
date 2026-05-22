import { LineageChainViewer } from "@/components/lineage/LineageChainViewer";

type Props = {
  params: Promise<{
    traceId: string;
  }>;
};

export default async function RuntimeLineagePage({ params }: Props) {
  const resolved = await params;

  return (
    <main className="min-h-screen bg-black px-8 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Runtime Lineage
        </div>

        <h1 className="mt-4 text-5xl font-semibold">
          {resolved.traceId}
        </h1>

        <p className="mt-6 max-w-3xl text-zinc-400">
          Trace-linked operational lineage with replay continuity and append-only review visibility.
        </p>

        <div className="mt-12">
          <LineageChainViewer
            traceId={resolved.traceId}
            challengeId="CHAL-001"
            reviewId="REV-001"
          />
        </div>
      </div>
    </main>
  );
}
