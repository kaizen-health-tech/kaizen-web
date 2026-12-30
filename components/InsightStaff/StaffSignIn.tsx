"use client";

import { useActionState } from "react";

import { signInStaff } from "@/app/(join)/staff/insights/actions";
import { PillButton } from "@/components/Common/PillButton";

const FIELD =
  "mt-1 block min-h-12 w-full rounded-xl border border-steel bg-white px-4 text-base font-normal text-midnight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet";

export const StaffSignIn = () => {
  const [{ error, email }, action, pending] = useActionState(signInStaff, {
    error: "",
    email: "",
  });
  return (
    <form action={action} className="mx-auto mt-10 max-w-sm space-y-5">
      <p className="text-base leading-7 text-text-body">
        Sign in with your Kaizen account. Only staff can open this page.
      </p>
      <label className="block text-base font-semibold text-midnight">
        Email
        <input
          key={email}
          name="email"
          type="email"
          required
          defaultValue={email}
          autoComplete="username"
          className={FIELD}
        />
      </label>
      <label className="block text-base font-semibold text-midnight">
        Password
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={FIELD}
        />
      </label>
      {error && (
        <p role="alert" className="text-base font-semibold text-red-700">
          {error}
        </p>
      )}
      <PillButton type="submit" fullWidth disabled={pending}>
        Sign in
      </PillButton>
    </form>
  );
};
