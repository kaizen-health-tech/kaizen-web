import Image from "next/image";

import ToasterContext from "@/app/context/ToastContext";
import { signOutStaff } from "@/app/(join)/staff/insights/actions";
import { PillButton } from "@/components/Common/PillButton";
import { PillLink } from "@/components/Common/PillLink";
import { StaffSignIn } from "@/components/InsightStaff/StaffSignIn";

import type { StaffNoticeProps, StaffShellProps } from "@/types/insightStaff";

const SignOut = () => (
  <form action={signOutStaff}>
    <PillButton type="submit" size="sm" variant="outline">
      Sign out
    </PillButton>
  </form>
);

export const StaffShell = ({ email, children }: StaffShellProps) => (
  <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
    <ToasterContext />
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Image
          src="/images/logo/kaizen-logo.png"
          width={180}
          height={56}
          alt="Kaizen Health"
          priority
          className="h-auto w-[120px]"
        />
        <p className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-midnight">
          Insights review
        </p>
      </div>
      {email && (
        <div className="flex flex-wrap items-center gap-3 text-base text-text-body">
          <span className="break-all">{email}</span>
          <SignOut />
        </div>
      )}
    </header>
    {children}
  </main>
);

/** What a person sees instead of the page. */
export const StaffNotice = ({ status }: StaffNoticeProps) => {
  if (status === "signed_out")
    return (
      <StaffShell>
        <StaffSignIn />
      </StaffShell>
    );
  if (status === "not_staff")
    return (
      <StaffShell>
        <p className="mb-5 mt-10 text-lg text-text-body">
          This account is not on the staff list. Ask an engineer to add it.
        </p>
        <SignOut />
      </StaffShell>
    );
  const isGone = status === "gone";
  return (
    <StaffShell>
      <p className="mb-5 mt-10 text-lg text-text-body">
        {isGone
          ? "This story was not found."
          : "We couldn’t load this page. Try again in a moment."}
      </p>
      {/* Native: a failed page must really load again. */}
      <PillLink href="/staff/insights" native arrow="none">
        {isGone ? "Back to all stories" : "Try again"}
      </PillLink>
    </StaffShell>
  );
};
