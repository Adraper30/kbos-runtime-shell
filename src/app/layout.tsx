import type { Metadata } from "next";
import "./globals.css";

import GlobalRuntimeContextBar from "@/components/runtime/GlobalRuntimeContextBar";
import ContinuityBreadcrumbs from "@/components/runtime/ContinuityBreadcrumbs";

export const metadata: Metadata = {
  title: "KBOS Runtime Shell",
  description: "KBOS operational continuity runtime shell"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <GlobalRuntimeContextBar />
        <ContinuityBreadcrumbs />
        {children}
      </body>
    </html>
  );
}
