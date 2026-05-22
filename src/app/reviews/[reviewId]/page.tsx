type Props = {
  params: Promise<{
    reviewId: string;
  }>;
};

export default async function ReviewPage({ params }: Props) {
  const resolved = await params;

  return (
    <main className="min-h-screen bg-black px-8 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Append-Only Review
        </div>

        <h1 className="mt-4 text-5xl font-semibold">
          {resolved.reviewId}
        </h1>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="text-sm text-zinc-400">
            Human-visible review lineage remains replay-linked and challengeable.
          </div>

          <div className="mt-6 space-y-4 text-sm text-zinc-300">
            <div>Previous Hash: GENESIS</div>
            <div>Integrity State: VERIFIED</div>
            <div>Review Authority: HUMAN_OPERATOR_ONLY</div>
          </div>
        </div>
      </div>
    </main>
  );
}
