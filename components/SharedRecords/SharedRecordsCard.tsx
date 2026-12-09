import { PillLink } from "@/components/Common/PillLink";
import {
  InviteShell,
  InviteSteps,
  InviteStoreLinks,
} from "@/components/GroupInvite/InviteParts";

// The app's own labels: the Health Records tab and its "Shared with me" tab.
const STEPS = [
  "Open Kaizen Health on your phone. On a new phone, get the app first.",
  "Sign in, if you need to.",
  "Open Health Records and tap Shared with me.",
];

/**
 * Where the shared-records email's "Open shared records" button lands when it
 * opens in a browser: on a computer, or on a phone without the app. With the
 * app installed, the phone opens Health Records instead and never shows this
 * page. Generic on purpose: the URL carries nothing, and records never show on
 * the web.
 */
export const SharedRecordsCard = () => (
  <InviteShell>
    <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-violet">
      Shared with you
    </p>
    <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
      Open your shared records in the Kaizen Health app
    </h1>
    <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
      Shared health records open only in the app on your phone. To keep them
      private, titles and details never go in email or on the web.
    </p>

    <InviteSteps steps={STEPS} />

    <div className="mt-9 flex justify-center">
      <PillLink href="kaizenhealth://documents" native variant="violet">
        Already have the app? Open it
      </PillLink>
    </div>
    <InviteStoreLinks />
  </InviteShell>
);
