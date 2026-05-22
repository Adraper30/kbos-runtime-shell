type Props = {
  traceId: string;
  challengeId: string;
  reviewId: string;
};

export function LineageChainViewer({
  traceId,
  challengeId,
  reviewId
}: Props) {

  return (

    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">

      <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">
        Lineage Chain
      </div>

      <div className="mt-6 flex items-center gap-4 text-sm text-zinc-300">

        <div className="rounded-lg border border-zinc-800 px-4 py-2">
          {traceId}
        </div>

        <div className="text-zinc-600">
          
        </div>

        <div className="rounded-lg border border-zinc-800 px-4 py-2">
          {challengeId}
        </div>

        <div className="text-zinc-600">
          
        </div>

        <div className="rounded-lg border border-zinc-800 px-4 py-2">
          {reviewId}
        </div>

      </div>

    </div>
  );
}
