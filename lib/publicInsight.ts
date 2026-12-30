import { cache } from "react";

import type {
  InsightClaim,
  InsightSource,
  PublicInsight,
  PublicInsightResult,
} from "@/types/publicInsight";

// Server-only: runs while the page of a shared story renders. Nothing about the
// visitor is sent along, and nothing is cached: a story can be withdrawn at any
// time. Only the fields below reach the page, whatever the answer holds.

const ID_PATTERN = /^[A-Za-z0-9]{1,64}$/;
const TIMEOUT_MS = 5000;

const readText = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";
const readList = (value: unknown): Record<string, unknown>[] =>
  Array.isArray(value) ? value.filter(Boolean) : [];
// The parsed form has no quotes or spaces, so it is safe inside CSS too.
const readUrl = (value: unknown) => {
  const url = URL.canParse(readText(value)) ? new URL(readText(value)) : null;
  return url?.protocol === "https:" ? url.href : null;
};
const readTime = (value: unknown) =>
  Number.isNaN(Date.parse(readText(value))) ? null : readText(value);

const readClaims = (value: unknown): InsightClaim[] =>
  readList(value).map(({ text, sources }) => ({
    text: readText(text),
    sources: Array.isArray(sources) ? sources : [],
  }));

// Null when a part is missing. Half a story could hide a limitation or show a
// claim without its evidence.
export const readInsight = (value: unknown): PublicInsight | null => {
  const item = (value ?? {}) as Record<string, unknown>;
  const image = (item.image ?? {}) as Record<string, unknown>;
  const imageUrl = readUrl(image.url);
  const sources: InsightSource[] = readList(item.sources).map((source) => ({
    name: readText(source.name),
    credit: readText(source.credit),
    title: readText(source.title),
    url: readUrl(source.url),
    publishedAt: readTime(source.publishedAt),
  }));
  const highlights = readClaims(item.highlights);
  const summary = readClaims(item.summary);
  const limitations = readClaims(item.limitations);
  const headline = readText(item.headline);
  const isComplete =
    headline &&
    highlights.length > 0 &&
    summary.length > 0 &&
    [...highlights, ...summary, ...limitations].every(
      (claim) =>
        claim.text &&
        claim.sources.length > 0 &&
        claim.sources.every((index) => sources[index]?.name),
    );
  if (!isComplete) return null;
  return {
    id: readText(item.id),
    headline,
    expired: item.expired === true,
    image:
      imageUrl === null
        ? null
        : { url: imageUrl, credit: readText(image.credit) },
    publishers: Array.isArray(item.publishers)
      ? item.publishers.map(readText).filter(Boolean)
      : [],
    publishedAt: readTime(item.publishedAt),
    highlights,
    summary,
    limitations,
    sources,
    validUntil: readTime(item.validUntil),
  };
};

/** One published story. The page and its metadata share one request. */
export const fetchPublicInsight = cache(
  async (id: string): Promise<PublicInsightResult> => {
    if (!ID_PATTERN.test(id)) return { status: "gone" };
    const baseUrl = process.env.KAIZEN_API_BASE_URL?.trim().replace(/\/+$/, "");
    if (!baseUrl) return { status: "unavailable" };
    try {
      const response = await fetch(`${baseUrl}/public/insights/${id}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.status === 404 || response.status === 410)
        return { status: "gone" };
      if (!response.ok) return { status: "unavailable" };
      const insight = readInsight((await response.json())?.insight);
      return insight ? { status: "ok", insight } : { status: "unavailable" };
    } catch {
      return { status: "unavailable" };
    }
  },
);
