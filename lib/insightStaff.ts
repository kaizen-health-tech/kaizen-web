import { cookies } from "next/headers";

import { readInsight } from "@/lib/publicInsight";

import type {
  StaffActionInput,
  StaffLogEntry,
  StaffOverview,
  StaffResult,
  StaffStoryDetail,
  StaffStoryPage,
} from "@/types/insightStaff";

// Server-only: the review page of Insights. The backend checks the session and
// the staff list for every call, so this file decides nothing about access.

const COOKIE = "kaizen_staff";
// The ID token is the whole session. It ends after an hour and cannot be
// renewed, because it also opens the health account of the person.
const SESSION_SECONDS = 3600;
const COOKIE_PATH = "/staff";
const READ_TIMEOUT_MS = 10_000;
const ACTION_TIMEOUT_MS = 10_000;
const ID_PATTERN = /^[A-Za-z0-9]{1,64}$/;

const WRONG_SIGN_IN = [
  "EMAIL_NOT_FOUND",
  "INVALID_EMAIL",
  "INVALID_LOGIN_CREDENTIALS",
  "INVALID_PASSWORD",
  "MISSING_PASSWORD",
  "USER_DISABLED",
];

const readToken = async () => (await cookies()).get(COOKIE)?.value;

async function call<Data>(
  path: string,
  { token, body }: { token?: string; body?: StaffActionInput },
): Promise<StaffResult<Data>> {
  if (!token) return { status: "signed_out" };
  const baseUrl = process.env.KAIZEN_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) return { status: "unavailable" };
  try {
    const response = await fetch(`${baseUrl}/staff/insights${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        authorization: `Bearer ${token}`,
        ...(body && { "content-type": "application/json" }),
      },
      body: body && JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(body ? ACTION_TIMEOUT_MS : READ_TIMEOUT_MS),
    });
    if (response.ok) return { status: "ok", data: await response.json() };
    const reason = (await response.json().catch(() => null))?.reason;
    if (response.status === 403)
      return { status: reason === "not_staff" ? "not_staff" : "signed_out" };
    if (response.status === 404) return { status: "gone" };
    if (response.status === 409) return { status: "refused", reason };
    return { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}

async function read<Data>(path: string) {
  return call<Data>(path, { token: await readToken() });
}

export const fetchStaffOverview = () => read<StaffOverview>("");

export const fetchStaffStories = (after?: string) =>
  read<StaffStoryPage>(
    after && ID_PATTERN.test(after) ? `/stories?after=${after}` : "/stories",
  );

export const fetchStaffLog = () =>
  read<{ actions: StaffLogEntry[] }>("/actions");

export const fetchStaffStory = async (
  id?: string,
): Promise<StaffResult<StaffStoryDetail>> => {
  if (!id || !ID_PATTERN.test(id)) return { status: "gone" };
  const result = await read<{ story: StaffStoryDetail }>(`/story?id=${id}`);
  if (result.status !== "ok") return result;
  const { story } = result.data;
  return {
    status: "ok",
    data: { ...story, insight: readInsight(story.insight) },
  };
};

export const sendStaffAction = async (body: StaffActionInput) =>
  call<{ result: string }>("/actions", { token: await readToken(), body });

/** Signs in and starts a session, but only for an account of the staff list. */
export const startStaffSession = async (
  email: string,
  password: string,
): Promise<"ok" | "wrong" | "busy" | "not_staff" | "unavailable"> => {
  // The same setting as in the Firebase tools, for tests.
  const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const host = emulator
    ? `http://${emulator}/identitytoolkit.googleapis.com`
    : "https://identitytoolkit.googleapis.com";
  const key = process.env.FIREBASE_WEB_API_KEY?.trim();
  if (!key) return "unavailable";
  let token: string;
  try {
    const response = await fetch(
      `${host}/v1/accounts:signInWithPassword?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
        cache: "no-store",
        signal: AbortSignal.timeout(READ_TIMEOUT_MS),
      },
    );
    const answer = await response.json();
    if (!response.ok) {
      const code = String(answer?.error?.message ?? "").split(" ")[0];
      if (code === "TOO_MANY_ATTEMPTS_TRY_LATER") return "busy";
      return WRONG_SIGN_IN.includes(code) ? "wrong" : "unavailable";
    }
    token = answer.idToken;
  } catch {
    return "unavailable";
  }
  const { status } = await call("/actions", { token });
  if (status === "not_staff") return "not_staff";
  if (status !== "ok") return "unavailable";
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    maxAge: SESSION_SECONDS,
    path: COOKIE_PATH,
    // Not strict: a link in an email must find the session.
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return "ok";
};

export const endStaffSession = async () => {
  (await cookies()).delete({ name: COOKIE, path: COOKIE_PATH });
};
