"use client";

import { useSyncExternalStore } from "react";

import type { LocalTimeProps } from "@/types/insightStaff";

const OPTIONS: Intl.DateTimeFormatOptions = {
  dateStyle: "medium",
  timeStyle: "short",
};
const neverChanges = () => () => {};

/** A moment in the time zone of the reader, which the server does not know. */
export const LocalTime = ({ value }: LocalTimeProps) => {
  const text = useSyncExternalStore(
    neverChanges,
    () => new Date(value).toLocaleString("en-US", OPTIONS),
    () =>
      `${new Date(value).toLocaleString("en-US", { ...OPTIONS, timeZone: "UTC" })} UTC`,
  );
  return <time dateTime={value}>{text}</time>;
};
