import ReplayComparisonViewer from "@/components/developer/ReplayComparisonViewer";

export default async function Page() {
  return (
    <main className="min-h-screen bg-black px-6 py-16">

      <div className="mx-auto max-w-6xl">
        <ReplayComparisonViewer />
      </div>

    </main>
  );
}