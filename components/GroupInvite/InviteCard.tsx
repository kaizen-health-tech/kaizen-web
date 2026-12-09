import { PillLink } from "@/components/Common/PillLink";
import {
  InviteShell,
  InviteSteps,
  InviteStoreLinks,
} from "@/components/GroupInvite/InviteParts";

import type { InviteCardProps } from "@/types/groupInvite";

const STEPS = [
  "Get the Kaizen Health app.",
  "Create your account and verify your email.",
  "Open this invite link again to join.",
];

export const InviteCard = ({ preview, code }: InviteCardProps) => (
  <InviteShell>
    {preview.status === "ok" && (
      <>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-violet">
          You’re invited
        </p>
        {/* Names are user-entered text. React escapes them; they are never
            passed to dangerouslySetInnerHTML. */}
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
          {preview.inviterFirstName} invited you to join{" "}
          <span className="break-words text-violet">{preview.groupName}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
          Kaizen Health keeps a family’s records, appointments and care in one
          calm place.
        </p>

        <InviteSteps steps={STEPS} />

        <div className="mt-9 flex justify-center">
          <PillLink href={`kaizenhealth://join/${code}`} native variant="violet">
            Already have the app? Open it
          </PillLink>
        </div>
        <InviteStoreLinks />
      </>
    )}

    {preview.status === "invalid" && (
      <>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-violet">
          Invite unavailable
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
          This invite link isn’t valid anymore
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
          The group owner may have reset it. Ask them to send you a new link or
          QR code.
        </p>
        <InviteStoreLinks />
      </>
    )}

    {preview.status === "unavailable" && (
      <>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-violet">
          Something went wrong
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.03em] text-midnight sm:text-5xl">
          We couldn’t load this invite
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-text-body">
          Please open the link again in a moment. If it keeps happening, ask the
          group owner for a new one.
        </p>
      </>
    )}
  </InviteShell>
);
