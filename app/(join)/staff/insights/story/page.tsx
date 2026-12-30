import type { Metadata } from "next";

import { PillLink } from "@/components/Common/PillLink";
import { InsightText } from "@/components/Insights/InsightArticle";
import {
  StaffLink,
  StaffStoryEntry,
} from "@/components/InsightStaff/StaffEntries";
import { StaffNotice, StaffShell } from "@/components/InsightStaff/StaffShell";
import { fetchStaffStory } from "@/lib/insightStaff";
import { buildTitle } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  // The title of a story stays out of the browser history.
  title: buildTitle("Insights review"),
  robots: { index: false, follow: false },
  referrer: "same-origin",
};

type StaffStoryPageProps = {
  searchParams: Promise<{ id?: string | string[] }>;
};

export default async function StaffStoryPage({
  searchParams,
}: StaffStoryPageProps) {
  const { id } = await searchParams;
  const result = await fetchStaffStory(typeof id === "string" ? id : undefined);
  if (result.status !== "ok") return <StaffNotice status={result.status} />;
  const { insight, sources, ...story } = result.data;
  return (
    <StaffShell>
      <div className="mb-5 mt-8">
        <PillLink
          href="/staff/insights"
          size="sm"
          variant="outline"
          arrow="back"
          native
        >
          Back
        </PillLink>
      </div>
      <StaffStoryEntry story={story} linked={false} />
      {insight ? (
        <InsightText insight={insight} />
      ) : (
        <>
          <p className="mt-8 text-lg text-text-body">
            There is no summary to show yet.
          </p>
          <ul className="mt-4 space-y-2 text-base text-text-body">
            {sources.map(({ publisher, title, url }, index) => (
              <li key={index}>
                <StaffLink url={url}>{title ?? publisher}</StaffLink> ·{" "}
                {publisher}
              </li>
            ))}
          </ul>
        </>
      )}
    </StaffShell>
  );
}
