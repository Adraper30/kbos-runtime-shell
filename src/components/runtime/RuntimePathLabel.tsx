"use client";

import { usePathname } from "next/navigation";

export default function RuntimePathLabel() {
  const pathname = usePathname();

  return (
    <div className="rounded-full border border-neutral-800 bg-black px-3 py-1 text-xs text-neutral-300">
      Path: {pathname}
    </div>
  );
}
