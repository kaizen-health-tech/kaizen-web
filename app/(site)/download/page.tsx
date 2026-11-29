import type { Metadata } from "next";

import { Reveal } from "@/components/Common/Reveal";
import { AuroraBackground } from "@/components/Download/AuroraBackground";
import { FeatureShowcase } from "@/components/Download/FeatureShowcase";
import { PhoneStage } from "@/components/Download/PhoneStage";
import { PromptMarquee } from "@/components/Download/PromptMarquee";
import { RotatingWord } from "@/components/Download/RotatingWord";
import { StoreButtons } from "@/components/Download/StoreButtons";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  primaryKeyword: "Download the Kaizen Health App",
  description:
    "Download Kaizen Health for iPhone or Android. Keep your family’s health records, medications, and care updates together in one place.",
  path: "/download",
  image: "/images/open-graph/home.png",
});

const TRUST_POINTS = ["HIPAA compliant", "Encrypted by default", "iPhone and Android"];

export default function DownloadPage() {
  return (
    <main className="relative isolate overflow-hidden bg-dark-plum text-white">
      <AuroraBackground />

      <section
        className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-24"
        style={{ paddingTop: "calc(var(--site-header-height, 4.5rem) + 2.5rem)" }}
      >
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-aquamarine" />
            Kaizen Health · for families who care
          </p>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4rem]">
            <span className="sr-only">
              All your family’s health records, medications, lab results and
              doctor visits in one place.
            </span>
            <span aria-hidden="true" className="block">
              All your family’s
            </span>
            <RotatingWord />
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/75 lg:mx-0">
            Kaizen puts records, medications and care updates for everyone you
            look after in one place. Kai, your AI assistant, helps you find the
            right detail when you need it.
          </p>

          <StoreButtons
            priority
            className="mt-8 justify-center lg:justify-start"
          />

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/65 lg:justify-start">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 text-aquamarine"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8.5 13.6 5.2 10.3l-1.4 1.4 4.7 4.7 8-8-1.4-1.4-6.6 6.6Z" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <PhoneStage />
      </section>

      <section className="relative px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Ask Kai about the records you add
            </h2>
            <p className="mt-3 text-lg text-white/70">
              Plain-English answers, built from your family’s own information.
            </p>
          </Reveal>
          <div className="mt-10 -mx-5 sm:-mx-8">
            <PromptMarquee />
          </div>
        </div>
      </section>

      <section className="relative px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Less chasing. More caring.
            </h2>
          </Reveal>
          <div className="mt-10">
            <FeatureShowcase />
          </div>
        </div>
      </section>

      <section className="relative px-5 pb-24 sm:px-8 lg:pb-32">
        <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-violet via-light-plum to-midnight p-10 text-center shadow-[0_40px_100px_-30px_rgba(110,64,243,0.7)] sm:p-16">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-aquamarine/30 blur-[80px]"
          />
          <h2 className="relative text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Get Kaizen on your phone
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-white/80">
            Set up takes a few minutes. Your family’s health stays in one place
            from then on.
          </p>
          <StoreButtons className="relative mt-8 justify-center" />
        </Reveal>
      </section>
    </main>
  );
}
