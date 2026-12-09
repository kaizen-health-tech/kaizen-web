import type { Metadata } from "next";

import { GroupsInviteCard } from "@/components/GroupInvite/GroupsInviteCard";

// The group invite email's "Review invite" button links here. The page is the
// same for everyone, so it is built once at build time.
export const metadata: Metadata = {
  title: "Group invite | Kaizen Health",
  description: "Review your group invite in the Kaizen Health app.",
  robots: { index: false, follow: false },
};

export default function GroupsPage() {
  return <GroupsInviteCard />;
}
