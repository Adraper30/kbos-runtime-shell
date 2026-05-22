type Props = {
  title: string;
  traceId: string;
  integrity: string;
};

export default function EvidenceArtifactCard(props: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
        {props.traceId}
      </div>

      <div className="mt-3 text-lg font-medium text-zinc-100">
        {props.title}
      </div>

      <div className="mt-3 text-sm text-zinc-400">
        Integrity: {props.integrity}
      </div>
    </div>
  );
}
