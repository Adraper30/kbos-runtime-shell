type Props = {
  traceId: string;
  status: string;
  events: number;
  review: string;
};

export default function TraceCard(props: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="text-xs text-zinc-500">
        Trace Record
      </div>

      <div className="mt-2 text-lg font-semibold text-zinc-100">
        {props.traceId}
      </div>

      <div className="mt-4 space-y-1 text-sm text-zinc-400">
        <div>Status: {props.status}</div>
        <div>Events: {props.events}</div>
        <div>Review: {props.review}</div>
      </div>
    </div>
  );
}
