import {
  InviteShell,
  InviteStoreLinks,
} from "@/components/GroupInvite/InviteParts";

import type { InsightNoticeProps } from "@/types/publicInsight";

export const InsightNotice = ({ title, text }: InsightNoticeProps) => (
  <InviteShell>
    <h1 className="mt-10 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
      {title}
    </h1>
    <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
      {text}
    </p>
    <InviteStoreLinks />
  </InviteShell>
);
