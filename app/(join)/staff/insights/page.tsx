import type { Metadata } from "next";

import { PillLink } from "@/components/Common/PillLink";
import { LocalTime } from "@/components/InsightStaff/LocalTime";
import { StaffActionButton } from "@/components/InsightStaff/StaffActionButton";
import {
  StaffProblemCard,
  StaffStoryEntry,
} from "@/components/InsightStaff/StaffEntries";
import { StaffNotice, StaffShell } from "@/components/InsightStaff/StaffShell";
import {
  fetchStaffLog,
  fetchStaffOverview,
  fetchStaffStories,
} from "@/lib/insightStaff";
import { buildTitle } from "@/lib/seo";

import type { StaffActionName, StaffOverview } from "@/types/insightStaff";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: buildTitle("Insights review"),
  robots: { index: false, follow: false },
  // With "no-referrer" a form of this page would lose its origin.
  referrer: "same-origin",
};

type StaffInsightsPageProps = {
  searchParams: Promise<{ after?: string | string[] }>;
};

const LOG_TEXTS: Record<StaffActionName, string> = {
  remove: "removed",
  pause: "paused",
  resume: "resumed",
  retry: "tried again",
  approve_topic: "approved the topic",
  refuse_topic: "refused the topic",
  retry_article: "tried to read again",
  refuse_article: "stopped reading",
  stop_publishing: "stopped all new stories",
  start_publishing: "started new stories again",
};

const HEADING = "text-2xl font-semibold tracking-[-0.02em] text-midnight";

const Publishing = ({ publishing }: Pick<StaffOverview, "publishing">) => (
  <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-lavender px-5 py-4">
    <div className="min-w-0 flex-1 basis-64 text-base text-text-body">
      <p className="font-semibold text-midnight">
        {publishing.on
          ? "New stories are published."
          : "New stories are stopped."}
      </p>
      {!publishing.automatic && (
        <p className="mt-1">
          Automatic approval is off, so new articles wait for an engineer.
        </p>
      )}
    </div>
    {publishing.on ? (
      <StaffActionButton
        input={{ action: "stop_publishing" }}
        confirm={{
          title: "Stop all new stories?",
          text: "Stories that are out stay out. A story whose source changes is hidden until you start again.",
          label: "Stop",
        }}
      >
        Stop new stories
      </StaffActionButton>
    ) : (
      <StaffActionButton
        input={{ action: "start_publishing" }}
        variant="violet"
      >
        Start again
      </StaffActionButton>
    )}
  </section>
);

export default async function StaffInsightsPage({
  searchParams,
}: StaffInsightsPageProps) {
  const { after } = await searchParams;
  const position = typeof after === "string" ? after : undefined;
  const [overview, stories, log] = await Promise.all([
    fetchStaffOverview(),
    fetchStaffStories(position),
    fetchStaffLog(),
  ]);
  // One part alone could look like "nothing to do".
  if (overview.status !== "ok") return <StaffNotice status={overview.status} />;
  if (stories.status !== "ok") return <StaffNotice status={stories.status} />;
  if (log.status !== "ok") return <StaffNotice status={log.status} />;
  const { staff, publishing, problems, hasMore } = overview.data;
  const { actions } = log.data;
  return (
    <StaffShell email={staff.email}>
      <Publishing publishing={publishing} />

      <section className="mt-10">
        <h1 className={HEADING}>Needs attention</h1>
        {problems.length === 0 ? (
          <p className="mt-3 text-base text-text-body">
            Nothing needs you now.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {problems.map((entry) => (
              <StaffProblemCard
                key={`${entry.kind}-${entry.id}`}
                entry={entry}
              />
            ))}
          </div>
        )}
        {hasMore && (
          <p className="mt-3 text-base text-text-body">
            There are more. They appear here when these are done.
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Stories</h2>
        <div className="mt-4 space-y-3">
          {stories.data.stories.map((story) => (
            <StaffStoryEntry key={story.id} story={story} />
          ))}
        </div>
        <nav
          aria-label="Pages of stories"
          className="mt-5 flex flex-wrap gap-3"
        >
          {position && (
            <PillLink
              href="/staff/insights"
              size="sm"
              variant="outline"
              arrow="none"
              native
            >
              Newest stories
            </PillLink>
          )}
          {stories.data.next && (
            <PillLink
              href={`/staff/insights?after=${stories.data.next}`}
              size="sm"
              variant="outline"
              arrow="none"
              native
            >
              Older stories
            </PillLink>
          )}
        </nav>
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Recent actions</h2>
        {actions.length === 0 ? (
          <p className="mt-3 text-base text-text-body">No actions yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-cloud rounded-2xl border border-cloud bg-white">
            {actions.map(({ by, action, title, at }, index) => (
              <li
                key={index}
                className="break-words px-5 py-3 text-base text-text-body"
              >
                <span className="font-semibold text-midnight">{by}</span>{" "}
                {LOG_TEXTS[action]}
                {title && <> “{title}”</>} · <LocalTime value={at} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </StaffShell>
  );
}
