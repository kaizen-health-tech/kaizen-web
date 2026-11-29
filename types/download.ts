import type { ReactNode } from "react";

export type StoreLink = {
  href: string;
  image: string;
  alt: string;
  width: number;
};

export type PhoneScreen = {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the source image. Sets the scroll distance. */
  width: number;
  height: number;
};

export type ScreenImageProps = {
  screen: PhoneScreen;
  /** "play" scrolls on mount; "hover" scrolls while a `group` ancestor is hovered. */
  mode: "play" | "hover";
  priority?: boolean;
  sizes: string;
};

export type DownloadFeature = {
  title: string;
  description: string;
  screen: PhoneScreen;
};

export type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
};

export type StoreButtonsProps = {
  className?: string;
  priority?: boolean;
};
