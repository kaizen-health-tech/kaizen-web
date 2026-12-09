import type { ReactNode } from "react";

export type GroupInvitePreview =
  | { status: "ok"; groupName: string; inviterFirstName: string }
  | { status: "invalid" }
  | { status: "unavailable" };

export type InviteCardProps = {
  preview: GroupInvitePreview;
  /** Only used to build the "open in the app" link. Never shown as text. */
  code: string;
};

export type InviteShellProps = {
  children: ReactNode;
};

export type InviteStepsProps = {
  steps: string[];
};
