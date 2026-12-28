import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InsightArticle } from "@/components/Insights/InsightArticle";
import { InsightNotice } from "@/components/Insights/InsightNotice";
import { fetchPublicInsight } from "@/lib/publicInsight";
import { buildTitle, normalizeDescription } from "@/lib/seo";

// Rendered per request: a story can be withdrawn at any time, and then neither
// its text nor its preview may stay.
export const dynamic = "force-dynamic";

type InsightPageProps = { params: Promise<{ id: string }> };

const ROBOTS = { index: false, follow: false };

export const generateMetadata = async ({
  params,
}: InsightPageProps): Promise<Metadata> => {
  const result = await fetchPublicInsight((await params).id);
  if (result.status !== "ok")
    return { title: buildTitle("Health story"), robots: ROBOTS };
  const { headline, highlights, image } = result.insight;
  const description = normalizeDescription(highlights[0].text, headline);
  return {
    title: buildTitle(headline),
    description,
    robots: ROBOTS,
    openGraph: {
      type: "article",
      title: headline,
      description: highlights[0].text,
      images: [image?.url ?? "/images/logo/kaizen-logo.png"],
    },
  };
};

export default async function InsightPage({ params }: InsightPageProps) {
  const result = await fetchPublicInsight((await params).id);
  if (result.status === "gone") notFound();
  return result.status === "ok" ? (
    <InsightArticle insight={result.insight} />
  ) : (
    <InsightNotice
      title="We couldn’t load this story"
      text="Please open the link again in a moment."
    />
  );
}
