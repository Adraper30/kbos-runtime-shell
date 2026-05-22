type Props = {
  status: string;
};

export default function ChallengeStatusIndicator(props: Props) {

  return (
    <div className="rounded-lg border border-amber-900 bg-amber-950 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amber-300">
      {props.status}
    </div>
  );
}
