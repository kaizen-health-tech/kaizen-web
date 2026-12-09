import Image from "next/image";

import { PillLink } from "@/components/Common/PillLink";
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
} from "@/components/Download/storeLinks";

import type { InviteShellProps, InviteStepsProps } from "@/types/groupInvite";

const TAGLINE = "A calmer way to manage family health";

/** The card every invite page sits in: logo, tagline, then the page's content. */
export const InviteShell = ({ children }: InviteShellProps) => (
  <main className="relative flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
    <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-cloud bg-white px-6 py-12 text-center shadow-card-soft sm:px-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-light-lilac/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-aquamarine/30 blur-3xl" />

      <div className="relative">
        <Image
          src="/images/logo/kaizen-logo.png"
          width={180}
          height={56}
          alt="Kaizen Health"
          priority
          className="mx-auto h-auto w-[180px]"
        />
        <p className="mt-3 text-sm text-text-body">{TAGLINE}</p>
        {children}
      </div>
    </div>
  </main>
);

export const InviteSteps = ({ steps }: InviteStepsProps) => (
  <ol className="mx-auto mt-8 max-w-md space-y-3 text-left text-base text-midnight">
    {steps.map((step, index) => (
      <li key={step} className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-lilac text-sm font-bold text-violet"
          aria-hidden="true"
        >
          {index + 1}
        </span>
        <span>{step}</span>
      </li>
    ))}
  </ol>
);

export const InviteStoreLinks = () => (
  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
    <PillLink href={APP_STORE_URL} native arrow="none" variant="midnight">
      Download on the App Store
    </PillLink>
    <PillLink href={PLAY_STORE_URL} native arrow="none" variant="outline">
      Get it on Google Play
    </PillLink>
  </div>
);
