import { PillLink } from "@/components/Common/PillLink";
import {
  InviteShell,
  InviteSteps,
  InviteStoreLinks,
} from "@/components/GroupInvite/InviteParts";

// Same steps and promise as the group invite email, so the page reads as the
// next step of that email.
const STEPS = [
  "Get the Kaizen Health app on your phone, if you don’t have it yet.",
  "Sign in, or sign up with the email address the invite was sent to.",
  "Open Groups and tap Review invite.",
];

/**
 * Where the invite email's "Review invite" button lands when it opens in a
 * browser: on a computer, or on a phone without the app. With the app
 * installed, the phone opens the app instead and never shows this page.
 * Generic on purpose: the URL carries nothing about the invite.
 */
export const GroupsInviteCard = () => (
  <InviteShell>
    <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-violet">
      Group invite
    </p>
    <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
      Review your invite in the Kaizen Health app
    </h1>
    <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
      Group invites open in the app on your phone, where you choose what to
      share. Sharing starts off. You can join with everything off.
    </p>

    <InviteSteps steps={STEPS} />

    <div className="mt-9 flex justify-center">
      <PillLink href="kaizenhealth://groups" native variant="violet">
        Already have the app? Open it
      </PillLink>
    </div>
    <InviteStoreLinks />
  </InviteShell>
);
