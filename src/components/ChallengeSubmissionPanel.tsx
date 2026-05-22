export default function ChallengeSubmissionPanel() {

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">

      <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
        Submit Challenge
      </div>

      <div className="mt-4 text-sm text-zinc-300">
        Human-visible operational challenge submission linked to replay and evidence continuity.
      </div>

      <button className="mt-5 rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900">
        Submit challenge
      </button>

    </div>
  );
}
