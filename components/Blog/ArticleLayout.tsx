import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getPostByUrl, isDraftUrl } from "@/lib/blog";
import { ArticleSchema, BreadcrumbSchema } from "@/components/Schema";
import {
  categoryHref as getCategoryHref,
  CategoryKey,
  getCategory,
} from "./categories";
import Avatar from "./Avatar";
import ContentsRail, { ArticleSection } from "./ContentsRail";
import ReadingProgressBar from "./ReadingProgressBar";
import BookmarkShareButtons from "./BookmarkShareButtons";
import KeepReading from "./KeepReading";

export interface ArticleLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** Only for pages that are not in blogData; otherwise dates come from there. */
  datePublished?: string;
  dateModified?: string;
  url: string;
  /** One of the 7 canonical categories — drives the breadcrumb, its hub link, and "Keep reading" tag colour/matching. */
  categoryKey: CategoryKey;
  authorName?: string;
  authorCredentials?: string;
  authorImage?: string;
  authorUrl?: string;
  authorAffiliation?: {
    name: string;
    url: string;
  };
  readTime: string;
  tags?: string[];
  sections?: ArticleSection[];
  keywords?: string[];
  authorBio?: string;
}

const ArticleLayout = ({
  children,
  title,
  description,
  image,
  imageAlt,
  datePublished: datePublishedProp,
  dateModified: dateModifiedProp,
  url,
  categoryKey,
  authorName = "Kaizen Health Editorial Team",
  authorCredentials = "Reviewed by healthcare professionals",
  authorImage,
  authorUrl,
  authorAffiliation,
  readTime,
  tags = [],
  sections = [],
  keywords = [],
  authorBio = "The Kaizen Health editorial team researches and writes family health content, with review from licensed clinicians before publication.",
}: ArticleLayoutProps) => {
  // A post flagged `draft: true` in blogData is committed but not public.
  if (isDraftUrl(url)) notFound();

  // blogData is the single source for article dates (JSON-LD, the "Updated"
  // line and the sitemap lastmod). Props remain only for pages not listed there.
  const post = getPostByUrl(url);
  const datePublished = post?.datePublished ?? datePublishedProp;
  const dateModified = post?.dateModified ?? dateModifiedProp;
  if (!datePublished) {
    throw new Error(
      `ArticleLayout: no datePublished for ${url}. Add it to blogData.`,
    );
  }

  const category = getCategory(categoryKey);
  const resolvedCategoryHref = getCategoryHref(categoryKey);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: category.label, url: resolvedCategoryHref },
    { name: title, url },
  ];

  return (
    <>
      <ArticleSchema
        title={title}
        description={description}
        image={image}
        datePublished={datePublished}
        dateModified={dateModified}
        authorName={authorName}
        authorCredentials={authorCredentials}
        authorUrl={authorUrl}
        url={url}
        section={category.label}
        keywords={keywords}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      <ReadingProgressBar targetId="article-body" />

      <div className="border-b border-cloud bg-lavender px-4 pb-10 pt-35 md:px-8 lg:pt-45 xl:px-0 xl:pt-40">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-5.5 flex items-center gap-2.5 text-base text-graphite">
            <Link href="/blog" className="hover:text-midnight">
              Blog
            </Link>
            <span>/</span>
            <Link
              href={resolvedCategoryHref}
              className="font-semibold text-violet"
            >
              {category.label}
            </Link>
          </div>
          <h1 className="mb-5 text-pretty text-[36px] font-semibold leading-[1.1] tracking-[-1px] text-midnight sm:text-[54px] sm:leading-[1.06] sm:tracking-[-1.8px]">
            {title}
          </h1>
          <p className="mb-7.5 max-w-195 text-pretty text-lg leading-[1.5] text-text-body sm:text-[23px]">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name={authorName} image={authorImage} size={52} />
            <div className="flex flex-col gap-1">
              {authorUrl ? (
                <a
                  href={authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-midnight underline-offset-4 hover:text-violet hover:underline"
                >
                  {authorName}
                </a>
              ) : (
                <span className="text-lg font-semibold text-midnight">
                  {authorName}
                </span>
              )}
              {authorCredentials && (
                <span className="text-base text-graphite">
                  {authorCredentials}
                  {authorAffiliation && (
                    <>
                      {" · Guest contributor via "}
                      <a
                        href={authorAffiliation.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium underline underline-offset-3 hover:text-violet"
                      >
                        {authorAffiliation.name}
                      </a>
                    </>
                  )}
                </span>
              )}
            </div>
            <span className="mx-1 hidden h-9 w-px bg-ash sm:block" />
            <div className="flex flex-col gap-1">
              <span className="text-base font-semibold text-arsenic">
                {readTime}
              </span>
              {dateModified && (
                <span className="text-base text-graphite">
                  Updated{" "}
                  {new Date(dateModified).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </span>
              )}
            </div>
            <div className="ml-auto">
              <BookmarkShareButtons title={title} url={url} />
            </div>
          </div>
        </div>
      </div>

      {image && (
        <div className="px-4 md:px-8 xl:px-0">
          <div className="relative mx-auto h-70 max-w-265 overflow-hidden rounded-b-3xl sm:h-105">
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              priority
              sizes="(min-width: 1280px) 1060px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-10 px-4 pt-14 md:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14 xl:px-0">
        <ContentsRail sections={sections} tags={tags} />

        <article id="article-body" className="max-w-180 kz-article">
          {children}

          {authorBio && (
            <div className="mb-14 flex items-center gap-4.5 border-t border-cloud pt-7">
              <Avatar name={authorName} image={authorImage} size={64} />
              <div>
                <div className="mb-1 text-[19px] font-semibold text-midnight">
                  {authorUrl ? (
                    <a
                      href={authorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-violet hover:underline"
                    >
                      {authorName}
                    </a>
                  ) : (
                    authorName
                  )}
                </div>
                <div className="text-pretty text-lg leading-[1.5] text-graphite">
                  {authorBio}
                </div>
              </div>
            </div>
          )}
        </article>
      </div>

      <div className="mt-14">
        <KeepReading currentUrl={url} categoryKey={categoryKey} />
      </div>
    </>
  );
};

export default ArticleLayout;
