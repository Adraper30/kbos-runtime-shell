import ChallengeStatusIndicator from "./ChallengeStatusIndicator";

type Props = {
  challengeId: string;
  traceId: string;
  title: string;
  status: string;
};

export default function ChallengeCard(props: Props) {

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">

      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          {props.challengeId}
        </div>

        <ChallengeStatusIndicator status={props.status} />
      </div>

      <div className="mt-4 text-lg font-medium text-zinc-100">
        {props.title}
      </div>

      <div className="mt-3 text-sm text-zinc-400">
        Linked trace: {props.traceId}
      </div>

    </div>
  );
}
