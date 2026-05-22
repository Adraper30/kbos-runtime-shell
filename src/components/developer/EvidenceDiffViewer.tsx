"use client";

export default function EvidenceDiffViewer() {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-black p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
        Evidence Diff Viewer
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        Missing Evidence Linkage
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Expected
          </div>

          <ul className="mt-3 text-sm text-neutral-300 space-y-2">
            <li>receipt.json</li>
            <li>review-chain.json</li>
            <li>integrity-audit.json</li>
          </ul>
        </div>

        <div className="rounded-xl border border-red-950 bg-red-950/20 p-4">
          <div className="text-xs uppercase text-red-400">
            Missing
          </div>

          <ul className="mt-3 text-sm text-red-300 space-y-2">
            <li>review-chain.json</li>
          </ul>
        </div>

      </div>
    </div>
  );
}