"use server";

import { refresh } from "next/cache";

import {
  endStaffSession,
  sendStaffAction,
  startStaffSession,
} from "@/lib/insightStaff";

import type {
  StaffActionAnswer,
  StaffActionInput,
  StaffSignInState,
} from "@/types/insightStaff";

// Anybody can call these functions directly, so each one passes only plain
// values on, and the backend checks the session, the staff list and the values.

const DONE: Record<string, string> = {
  withdrawn: "Removed. Readers can’t open it any more.",
  paused: "Paused. Readers don’t see it until you resume it.",
  resumed: "Resumed.",
  released: "It starts again with the next run.",
  approved: "Approved. Its summary is checked next.",
  already_approved: "This topic was approved before.",
  rejected: "Refused.",
  retried: "We read it again with the next run.",
  refused: "We don’t read it any more.",
  stopped: "New stories are stopped.",
  started: "New stories are published again.",
};

const REFUSED: Record<string, string> = {
  changed:
    "It changed since you opened this page. Look at it again, then decide.",
  removed: "This story was removed before.",
  already_refused: "This topic was refused before.",
  cannot_retry: "Trying again can’t help here. The same check would fail.",
  source_unusable: "We may not use the text of its source at the moment.",
};

const SIGN_IN_ERRORS = {
  wrong: "The email or the password is wrong.",
  busy: "Too many tries. Wait a few minutes, then try again.",
  not_staff:
    "This account is not on the staff list. Ask an engineer to add it.",
  unavailable: "We couldn’t sign you in. Try again in a moment.",
};

const textOf = (value: unknown, limit: number) =>
  typeof value === "string" ? value.slice(0, limit) : "";

export async function runStaffAction(
  input: StaffActionInput,
): Promise<StaffActionAnswer> {
  const { action, id, version, reason } = input ?? {};
  const result = await sendStaffAction({ action, id, version, reason });
  // Also after a refusal: the page then shows an old state.
  refresh();
  switch (result.status) {
    case "ok":
      return { ok: true, text: DONE[result.data.result] ?? "Done." };
    case "refused":
      return {
        ok: false,
        text:
          REFUSED[result.reason ?? ""] ??
          "This is not possible now. The page shows the newest state.",
      };
    case "gone":
      return { ok: false, text: "This entry is not there any more." };
    case "signed_out":
      return { ok: false, text: "Your session ended. Sign in again." };
    case "not_staff":
      return { ok: false, text: SIGN_IN_ERRORS.not_staff };
    default:
      return {
        ok: false,
        text: "We don’t know if that worked. Check the page. It is safe to try again.",
      };
  }
}

export async function signInStaff(
  _state: StaffSignInState,
  form: FormData,
): Promise<StaffSignInState> {
  const email = textOf(form.get("email"), 320).trim();
  const outcome = await startStaffSession(
    email,
    textOf(form.get("password"), 4096),
  );
  if (outcome !== "ok") return { error: SIGN_IN_ERRORS[outcome], email };
  refresh();
  return { error: "", email: "" };
}

export async function signOutStaff() {
  await endStaffSession();
  refresh();
}
