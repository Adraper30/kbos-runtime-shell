import TopNav from "@/components/TopNav";
import ChallengeTimeline from "@/components/ChallengeTimeline";
import ChallengeEvidenceLinkPanel from "@/components/ChallengeEvidenceLinkPanel";
import OperatorResponseStub from "@/components/OperatorResponseStub";

type Props = {
  params: Promise<{
    challengeId: string;
  }>;
};

export default async function ChallengeDetailPage({ params }: Props) {

  const resolvedParams = await params;

  return (
    <main className="min-h-screen bg-black text-zinc-100">

      <TopNav />

      <section className="mx-auto max-w-5xl px-6 py-16">

        <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Challenge Detail
        </div>

        <h1 className="mt-4 text-4xl font-semibold">
          {resolvedParams.challengeId}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Challenge-linked operational trace review with visible human review posture.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ChallengeTimeline />
          <ChallengeEvidenceLinkPanel />
          <OperatorResponseStub />
        </div>

      </section>

    </main>
  );
}
