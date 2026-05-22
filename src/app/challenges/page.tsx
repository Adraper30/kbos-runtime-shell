import TopNav from "@/components/TopNav";
import ChallengeCard from "@/components/ChallengeCard";
import ChallengeSubmissionPanel from "@/components/ChallengeSubmissionPanel";

const challenges = [
  {
    challengeId: "CHAL-001",
    traceId: "TRACE-001",
    title: "Replay continuity discrepancy review",
    status: "under_review"
  },
  {
    challengeId: "CHAL-002",
    traceId: "TRACE-002",
    title: "Evidence linkage clarification request",
    status: "submitted"
  }
];

export default function ChallengesPage() {

  return (
    <main className="min-h-screen bg-black text-zinc-100">

      <TopNav />

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Challenge System
        </div>

        <h1 className="mt-4 text-4xl font-semibold">
          Human-visible operational challenge review.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Trace-linked operational disagreement and evidence-backed review continuity.
        </p>

        <div className="mt-10">
          <ChallengeSubmissionPanel />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {challenges.map((challenge, index) => (
            <ChallengeCard
              key={index}
              challengeId={challenge.challengeId}
              traceId={challenge.traceId}
              title={challenge.title}
              status={challenge.status}
            />
          ))}
        </div>

      </section>

    </main>
  );
}
