import DeveloperTraceInspector from "@/components/developer/DeveloperTraceInspector";
import EvidenceDiffViewer from "@/components/developer/EvidenceDiffViewer";
import UncertaintyQualifierPanel from "@/components/developer/UncertaintyQualifierPanel";
import ChallengeEscalationPanel from "@/components/developer/ChallengeEscalationPanel";

export default async function Page({
  params
}: {
  params: Promise<{ traceId: string }>
}) {

  const { traceId } = await params;

  return (
    <main className="min-h-screen bg-black px-6 py-16">

      <div className="mx-auto max-w-6xl space-y-6">

        <DeveloperTraceInspector traceId={traceId} />

        <EvidenceDiffViewer />

        <UncertaintyQualifierPanel />

        <ChallengeEscalationPanel />

      </div>

    </main>
  );
}