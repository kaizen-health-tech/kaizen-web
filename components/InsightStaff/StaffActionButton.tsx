"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import toast from "react-hot-toast";

import { runStaffAction } from "@/app/(join)/staff/insights/actions";
import { PillButton } from "@/components/Common/PillButton";

import type { StaffActionButtonProps } from "@/types/insightStaff";

const REASONS = [
  ["other", "Another reason"],
  ["unsafe", "It could harm somebody"],
  ["incorrect", "It is wrong"],
  ["rights", "We may not use the text"],
];

const UNKNOWN =
  "We don’t know if that worked. Load the page again. It is safe to try again.";

/** One action on one entry. A final action opens a question first. */
export const StaffActionButton = ({
  input,
  children,
  variant = "outline",
  confirm,
}: StaffActionButtonProps) => {
  const [pending, startTransition] = useTransition();
  const [asking, setAsking] = useState(false);
  const [reason, setReason] = useState("other");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (asking) dialog.current?.showModal();
  }, [asking]);

  const run = () => {
    setAsking(false);
    // The entry can be gone after the action, so the answer is a toast.
    startTransition(async () => {
      const { ok, text } = await runStaffAction(
        confirm?.asksReason ? { ...input, reason } : input,
      ).catch(() => ({ ok: false, text: UNKNOWN }));
      if (ok) toast.success(text);
      else toast.error(text, { duration: 8000 });
    });
  };

  return (
    <>
      <PillButton
        size="sm"
        variant={variant}
        disabled={pending}
        aria-busy={pending}
        onClick={confirm ? () => setAsking(true) : run}
      >
        {children}
      </PillButton>
      {confirm && asking && (
        <dialog
          ref={dialog}
          onClose={() => setAsking(false)}
          aria-label={confirm.title}
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-white p-6 text-midnight shadow-card-soft backdrop:bg-dark-plum/50"
        >
          <h2 className="text-xl font-semibold tracking-[-0.01em]">
            {confirm.title}
          </h2>
          <p className="mt-3 text-base leading-7 text-text-body">
            {confirm.text}
          </p>
          {confirm.asksReason && (
            <label className="mt-4 block text-base font-semibold">
              Why?
              <select
                name="reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="mt-1 block min-h-12 w-full rounded-xl border border-steel bg-white px-3 text-base font-normal"
              >
                {REASONS.map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <PillButton
              size="sm"
              variant="outline"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </PillButton>
            <PillButton size="sm" variant="danger" onClick={run}>
              {confirm.label}
            </PillButton>
          </div>
        </dialog>
      )}
    </>
  );
};
