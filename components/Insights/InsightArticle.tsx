import Image from "next/image";

import { PillLink } from "@/components/Common/PillLink";
import { InviteStoreLinks } from "@/components/GroupInvite/InviteParts";

import type {
  InsightArticleProps,
  InsightClaimsProps,
} from "@/types/publicInsight";

// A source that names only a day is stored as midnight UTC, so every date is
// written in UTC.
const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

// An advisory ends at a moment, which can be another day for the reader.
const formatEnd = (value: string) =>
  new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });

const SECTION_TITLE = "text-xl font-semibold tracking-[-0.01em] text-midnight";

const InsightClaims = ({
  title,
  claims,
  numbered,
  bullets,
}: InsightClaimsProps) => {
  const List = bullets ? "ul" : "div";
  const Item = bullets ? "li" : "p";
  return (
    <section className="mt-9">
      <h2 className={SECTION_TITLE}>{title}</h2>
      <List
        className={`mt-3 space-y-3 text-lg leading-8 text-text-longform ${
          bullets ? "list-disc pl-5 marker:text-violet" : ""
        }`}
      >
        {claims.map(({ text, sources }, index) => (
          <Item key={index}>
            {text}{" "}
            {numbered &&
              sources.map((source) => (
                <a
                  key={source}
                  href={`#source-${source + 1}`}
                  aria-label={`Source ${source + 1}`}
                  className="text-sm font-semibold text-violet"
                >
                  [{source + 1}]
                </a>
              ))}
          </Item>
        ))}
      </List>
    </section>
  );
};

/** The text of a story with its sources. The review page for staff has it too. */
export const InsightText = ({ insight }: InsightArticleProps) => {
  // Numbers tell sources apart, so a story with one source has none.
  const numbered = insight.sources.length > 1;
  return (
    <>
      <InsightClaims
        title="Highlights"
        claims={insight.highlights}
        numbered={numbered}
        bullets
      />
      <InsightClaims
        title="Summary"
        claims={insight.summary}
        numbered={numbered}
      />
      {insight.limitations.length > 0 && (
        <InsightClaims
          title="What to keep in mind"
          claims={insight.limitations}
          numbered={numbered}
          bullets
        />
      )}
      <section className="mt-9">
        <h2 className={SECTION_TITLE}>Sources</h2>
        <ol className="mt-3 divide-y divide-cloud rounded-2xl border border-cloud">
          {insight.sources.map((source, index) => (
            <li
              key={index}
              id={`source-${index + 1}`}
              className="flex gap-3 px-4 py-3 text-base text-text-body"
            >
              {numbered && (
                <span className="font-semibold text-midnight">{index + 1}</span>
              )}
              <span className="min-w-0 break-words">
                {source.url ? (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-violet underline underline-offset-2"
                  >
                    {source.title || source.name}
                  </a>
                ) : (
                  <span className="font-semibold text-midnight">
                    {source.title || source.name}
                  </span>
                )}
                <span className="block text-sm">
                  {[
                    source.name,
                    source.credit !== source.name && source.credit,
                    source.publishedAt && formatDate(source.publishedAt),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};

/**
 * The public page of one story: the same text as in the app, without an
 * account. Story text comes from publishers and a model. React escapes it, and
 * it never goes to dangerouslySetInnerHTML.
 */
export const InsightArticle = ({ insight }: InsightArticleProps) => {
  const { image, publishers, publishedAt, validUntil, expired } = insight;
  const meta = [publishers.join(", "), publishedAt && formatDate(publishedAt)]
    .filter(Boolean)
    .join(" · ");
  return (
    <main className="px-4 py-8 sm:px-6 sm:py-12">
      <article className="mx-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-cloud bg-white px-6 py-8 shadow-card-soft sm:px-12 sm:py-12">
        <Image
          src="/images/logo/kaizen-logo.png"
          width={180}
          height={56}
          alt="Kaizen Health"
          priority
          className="h-auto w-[140px]"
        />
        {image && (
          <figure className="mt-8">
            {/* Not next/image: its cache would keep the picture of a story that
                was withdrawn. As a background, a picture that fails leaves the
                plain tile. */}
            <div
              style={{ backgroundImage: `url("${image.url}")` }}
              className="aspect-[16/9] w-full rounded-2xl bg-light-lilac bg-cover bg-center"
            />
            {image.credit && (
              <figcaption className="mt-2 text-sm text-text-body">
                Image: {image.credit}
              </figcaption>
            )}
          </figure>
        )}
        {validUntil && (
          <p className="mt-6 rounded-xl bg-lavender px-4 py-3 text-base text-midnight">
            {expired ? "This advisory ended on" : "Valid until"}{" "}
            {formatEnd(validUntil)} UTC.
          </p>
        )}
        <h1 className="mt-6 break-words text-3xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-4xl">
          {insight.headline}
        </h1>
        {meta && <p className="mt-3 text-base text-text-body">{meta}</p>}
        <p className="mt-6 text-base leading-7 text-text-body">
          <span className="mr-2 inline-block rounded-full bg-light-lilac px-3 py-0.5 text-sm font-semibold text-violet">
            AI summary
          </span>
          Written by AI from the sources below. It is general information, not
          medical advice.
        </p>
        <InsightText insight={insight} />
        <section className="mt-12 rounded-2xl bg-lavender px-5 py-8 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-midnight">
            Get Kaizen Health
          </h2>
          <p className="mx-auto mt-3 max-w-md text-lg leading-8 text-text-body">
            A calmer way to manage family health, with health stories that fit
            you.
          </p>
          <InviteStoreLinks />
          <div className="mt-5 flex justify-center">
            <PillLink
              href={`kaizenhealth://insights/${insight.id}`}
              native
              variant="violet"
            >
              Already have the app? Open it
            </PillLink>
          </div>
        </section>
      </article>
    </main>
  );
};
