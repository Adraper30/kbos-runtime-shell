import RuntimeActivityStream from "@/components/runtime/RuntimeActivityStream";
import IntegrityActivityIndicator from "@/components/runtime/IntegrityActivityIndicator";

export default function Page() {

  return (
    <main className="min-h-screen bg-black px-6 py-16">

      <div className="mx-auto max-w-6xl space-y-6">

        <RuntimeActivityStream />

        <IntegrityActivityIndicator />

      </div>

    </main>
  );
}