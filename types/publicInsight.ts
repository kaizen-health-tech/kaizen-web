export type InsightClaim = { text: string; sources: number[] };

export type InsightSource = {
  name: string;
  credit: string;
  title: string;
  /** Null when the address is not https: the source is then plain text. */
  url: string | null;
  publishedAt: string | null;
};

export type PublicInsight = {
  id: string;
  headline: string;
  expired: boolean;
  image: { url: string; credit: string } | null;
  publishers: string[];
  publishedAt: string | null;
  highlights: InsightClaim[];
  summary: InsightClaim[];
  limitations: InsightClaim[];
  sources: InsightSource[];
  validUntil: string | null;
};

export type PublicInsightResult =
  | { status: "ok"; insight: PublicInsight }
  | { status: "gone" }
  | { status: "unavailable" };

export type InsightClaimsProps = {
  title: string;
  claims: InsightClaim[];
  numbered: boolean;
  bullets?: boolean;
};

export type InsightArticleProps = { insight: PublicInsight };

export type InsightNoticeProps = { title: string; text: string };
