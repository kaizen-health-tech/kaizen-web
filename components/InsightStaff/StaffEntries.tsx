import Link from "next/link";

import { LocalTime } from "@/components/InsightStaff/LocalTime";
import { StaffActionButton } from "@/components/InsightStaff/StaffActionButton";

import type {
  StaffArticle,
  StaffLinkProps,
  StaffProblemCardProps,
  StaffProblemsProps,
  StaffStory,
  StaffStoryEntryProps,
  StaffStoryState,
  StaffTopic,
} from "@/types/insightStaff";

// Titles come from publishers and a model. React escapes them.

const STATES: Record<StaffStoryState, { text: string; className: string }> = {
  published: { text: "Published", className: "bg-aquamarine/30" },
  paused: { text: "Paused", className: "bg-titlebg2" },
  hidden: { text: "Hidden", className: "bg-titlebg2" },
  waiting: { text: "Not published yet", className: "bg-light-lilac" },
  removed: { text: "Removed", className: "bg-cloud" },
  archived: { text: "Archived", className: "bg-cloud" },
};

const CARD = "rounded-2xl border border-cloud bg-white px-5 py-4";
const TITLE = "break-words text-lg font-semibold leading-7 text-midnight";
const META = "mt-1 text-sm text-text-body";
const BUTTONS = "mt-4 flex flex-wrap gap-2";

/** "nutrition.healthy_eating" becomes "Nutrition: healthy eating". */
const topicName = (topic: string) => {
  const text = topic.replace(".", ": ").replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
};
const topicNames = (topics: string[]) => topics.map(topicName).join(", ");

const storyHref = (id: string) => `/staff/insights/story?id=${id}`;

export const StaffLink = ({ url, children }: StaffLinkProps) =>
  URL.canParse(url) && new URL(url).protocol === "https:" ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-violet underline underline-offset-2"
    >
      {children}
    </a>
  ) : (
    <span className="font-semibold text-midnight">{children}</span>
  );

export const StaffProblems = ({ problems }: StaffProblemsProps) =>
  problems.length > 0 && (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-base text-midnight marker:text-red-600">
      {problems.map(({ code, text }) => (
        <li key={code}>{text}</li>
      ))}
    </ul>
  );

const StoryActions = ({ id, state, canRetry, version }: StaffStory) =>
  state !== "removed" &&
  state !== "archived" && (
    <div className={BUTTONS}>
      {canRetry && (
        <StaffActionButton
          input={{ action: "retry", id, version }}
          variant="soft"
        >
          Try again
        </StaffActionButton>
      )}
      {state === "published" && (
        <StaffActionButton input={{ action: "pause", id }} variant="soft">
          Pause
        </StaffActionButton>
      )}
      {state === "paused" && (
        <StaffActionButton input={{ action: "resume", id }} variant="soft">
          Resume
        </StaffActionButton>
      )}
      <StaffActionButton
        input={{ action: "remove", id }}
        confirm={{
          title: "Remove this story?",
          text: "Readers can’t open it any more, and it never comes back. This can’t be undone. To hide it for a while, use Pause.",
          label: "Remove for good",
          asksReason: true,
        }}
      >
        Remove
      </StaffActionButton>
    </div>
  );

/** One story with its state and actions. The title opens the full text. */
export const StaffStoryEntry = ({
  story,
  linked = true,
}: StaffStoryEntryProps) => {
  const title = story.title ?? "Story without a title";
  const { text, className } = STATES[story.state];
  return (
    <article data-entry className={CARD}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        {linked ? (
          <h3 className={`${TITLE} min-w-0 flex-1 basis-64`}>
            <Link
              href={storyHref(story.id)}
              prefetch={false}
              className="hover:text-violet"
            >
              {title}
            </Link>
          </h3>
        ) : (
          <h1 className={`${TITLE} min-w-0 flex-1 basis-64`}>{title}</h1>
        )}
        <span
          className={`rounded-full px-3 py-0.5 text-sm font-semibold text-midnight ${className}`}
        >
          {text}
        </span>
      </div>
      <p className={META}>
        {[story.publishers.join(", "), topicNames(story.topics)]
          .filter(Boolean)
          .join(" · ")}
        {story.publishedAt && (
          <>
            {" · "}
            <LocalTime value={story.publishedAt} />
          </>
        )}
      </p>
      <StaffProblems problems={story.problems} />
      <StoryActions {...story} />
    </article>
  );
};

const TopicEntry = ({ entry }: { entry: StaffTopic }) => {
  const { id, version } = entry;
  return (
    <article data-entry className={CARD}>
      <h3 className={TITLE}>{entry.title ?? "Topic without a title"}</h3>
      <p className={META}>New topic · {topicNames(entry.topics)}</p>
      <StaffProblems problems={entry.problems} />
      {entry.summary && (
        <p className="mt-3 text-base leading-7 text-text-longform">
          <span className="font-semibold text-midnight">
            Draft, not published:
          </span>{" "}
          {entry.summary}
        </p>
      )}
      {entry.disagreements.map(({ topic, description, positions }, index) => (
        <div key={index} className="mt-3 rounded-xl bg-lavender px-4 py-3">
          <p className="text-base text-midnight">
            <span className="font-semibold">{topic}:</span> {description}
          </p>
          <ul className="mt-2 space-y-1 text-base text-text-body">
            {positions.map(({ publisher, stance, url }, position) => (
              <li key={position}>
                <StaffLink url={url}>{publisher}</StaffLink>: {stance}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {entry.sources.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-text-body">
          {entry.sources.map(({ publisher, title, url }, index) => (
            <li key={index}>
              <StaffLink url={url}>{title ?? publisher}</StaffLink> ·{" "}
              {publisher}
            </li>
          ))}
        </ul>
      )}
      <div className={BUTTONS}>
        {entry.canApprove && (
          <StaffActionButton
            input={{ action: "approve_topic", id, version }}
            variant="soft"
          >
            Approve
          </StaffActionButton>
        )}
        <StaffActionButton
          input={{ action: "refuse_topic", id, version }}
          confirm={{
            title: "Refuse this topic?",
            text: "It is not published. A similar topic can come back later with other sources.",
            label: "Refuse topic",
          }}
        >
          Refuse
        </StaffActionButton>
      </div>
    </article>
  );
};

const ArticleEntry = ({ entry }: { entry: StaffArticle }) => (
  <article data-entry className={CARD}>
    <h3 className={TITLE}>
      <StaffLink url={entry.url}>{entry.title}</StaffLink>
    </h3>
    <p className={META}>
      {entry.publishers.join(", ")} · {topicNames(entry.topics)}
    </p>
    <StaffProblems problems={entry.problems} />
    {entry.storyId && (
      <p className="mt-3 text-base text-text-body">
        We can’t check its story for corrections.{" "}
        <Link
          href={storyHref(entry.storyId)}
          prefetch={false}
          className="font-semibold text-violet underline underline-offset-2"
        >
          Open the story
        </Link>
      </p>
    )}
    <div className={BUTTONS}>
      <StaffActionButton
        input={{ action: "retry_article", id: entry.id }}
        variant="soft"
      >
        Try again
      </StaffActionButton>
      {entry.canRefuse && (
        <StaffActionButton
          input={{ action: "refuse_article", id: entry.id }}
          confirm={{
            title: "Stop reading this article?",
            text: "It never becomes a story. This can’t be undone.",
            label: "Stop reading",
          }}
        >
          Stop reading it
        </StaffActionButton>
      )}
    </div>
  </article>
);

export const StaffProblemCard = ({ entry }: StaffProblemCardProps) => {
  if (entry.kind === "topic") return <TopicEntry entry={entry} />;
  if (entry.kind === "article") return <ArticleEntry entry={entry} />;
  return <StaffStoryEntry story={entry} />;
};
