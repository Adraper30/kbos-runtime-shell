"use client";

import Link from "next/link";
import RuntimePathLabel from "./RuntimePathLabel";
import ActiveTraceJourneyIndicator from "./ActiveTraceJourneyIndicator";
import RouteMemoryTrail from "./RouteMemoryTrail";

export default function ContinuityBreadcrumbs() {
  return (
    <div className="border-b border-neutral-900 bg-black px-4 py-3">
      <div className="mx-auto flex max-w-7xl flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/runtime">
            Runtime
          </Link>

          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/runtime/trace/TRACE-001">
            Trace
          </Link>

          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/evidence">
            Evidence
          </Link>

          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/runtime/integrity">
            Integrity
          </Link>

          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/challenges/CHAL-001">
            Challenge
          </Link>

          <Link className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-300" href="/reviews/REV-001">
            Review
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <RuntimePathLabel />
          <ActiveTraceJourneyIndicator />
        </div>

        <RouteMemoryTrail />
      </div>
    </div>
  );
}
