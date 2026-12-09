import type { Metadata } from "next";

import { SharedRecordsCard } from "@/components/SharedRecords/SharedRecordsCard";

// The shared-records email's "Open shared records" button links here. The page
// is the same for everyone, so it is built once at build time.
export const metadata: Metadata = {
  title: "Shared health records | Kaizen Health",
  description: "Open your shared health records in the Kaizen Health app.",
  robots: { index: false, follow: false },
};

export default function DocumentsPage() {
  return <SharedRecordsCard />;
}
