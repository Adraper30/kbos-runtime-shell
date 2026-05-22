"use client";

import { usePathname } from "next/navigation";

export default function RouteMemoryTrail() {
  const pathname = usePathname();

  return (
    <div className="text-xs text-neutral-500">
      Route memory: Runtime Shell / TRACE-001 / {pathname}
    </div>
  );
}
