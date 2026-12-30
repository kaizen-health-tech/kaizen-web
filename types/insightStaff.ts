import type { ReactNode } from "react";

import type { PublicInsight } from "@/types/publicInsight";
import type { PillVariant } from "@/types/ui";

export type StaffProblem = { code: string; text: string };

export type StaffStoryState =
  "published" | "paused" | "hidden" | "removed" | "archived" | "waiting";

export type StaffStory = {
  id: string;
  title: string | null;
  state: StaffStoryState;
  publishers: string[];
  topics: string[];
  publishedAt: string | null;
  problems: StaffProblem[];
  canRetry: boolean;
  version: number;
};

export type StaffSource = {
  publisher: string;
  title: string | null;
  url: string;
};

export type StaffTopic = {
  kind: "topic";
  id: string;
  title: string | null;
  summary: string | null;
  topics: string[];
  problems: StaffProblem[];
  disagreements: {
    topic: string;
    description: string;
    positions: { publisher: string; stance: string; url: string }[];
  }[];
  sources: StaffSource[];
  canApprove: boolean;
  version: number;
};

export type StaffArticle = {
  kind: "article";
  id: string;
  title: string;
  url: string;
  publishers: string[];
  topics: string[];
  problems: StaffProblem[];
  storyId: string | null;
  canRefuse: boolean;
};

export type StaffProblemEntry =
  (StaffStory & { kind: "story" }) | StaffTopic | StaffArticle;

export type StaffOverview = {
  staff: { email: string };
  publishing: { on: boolean; automatic: boolean };
  problems: StaffProblemEntry[];
  hasMore: boolean;
};

export type StaffStoryPage = { stories: StaffStory[]; next: string | null };

/** `insight` is null when there is no summary, or only a part of one. */
export type StaffStoryDetail = StaffStory & {
  insight: PublicInsight | null;
  sources: StaffSource[];
};

export type StaffActionName =
  | "remove"
  | "pause"
  | "resume"
  | "retry"
  | "approve_topic"
  | "refuse_topic"
  | "retry_article"
  | "refuse_article"
  | "stop_publishing"
  | "start_publishing";

export type StaffActionInput = {
  action: StaffActionName;
  id?: string;
  /** The version that the person looked at. */
  version?: number;
  reason?: string;
};

export type StaffLogEntry = {
  by: string;
  action: StaffActionName;
  id: string | null;
  title: string | null;
  at: string;
};

export type StaffFailure =
  "signed_out" | "not_staff" | "gone" | "refused" | "unavailable";

export type StaffResult<Data> =
  { status: "ok"; data: Data } | { status: StaffFailure; reason?: string };

export type StaffActionAnswer = { ok: boolean; text: string };

export type StaffSignInState = { error: string; email: string };

export type StaffConfirm = {
  title: string;
  text: string;
  label: string;
  asksReason?: boolean;
};

export type StaffActionButtonProps = {
  input: StaffActionInput;
  children: ReactNode;
  variant?: PillVariant;
  /** The person must agree first. */
  confirm?: StaffConfirm;
};

export type StaffShellProps = { email?: string; children: ReactNode };
export type StaffNoticeProps = { status: StaffFailure };
export type StaffProblemsProps = { problems: StaffProblem[] };
export type StaffLinkProps = { url: string; children: ReactNode };
export type StaffStoryEntryProps = { story: StaffStory; linked?: boolean };
export type StaffProblemCardProps = { entry: StaffProblemEntry };
export type LocalTimeProps = { value: string };
