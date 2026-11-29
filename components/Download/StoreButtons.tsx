import Image from "next/image";

import type { StoreButtonsProps } from "@/types/download";

import { STORE_LINKS } from "./storeLinks";

export const StoreButtons = ({
  className = "",
  priority = false,
}: StoreButtonsProps) => (
  <div className={`flex flex-wrap items-center gap-3 ${className}`}>
    {STORE_LINKS.map((store) => (
      <a
        key={store.alt}
        href={store.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex rounded-xl ring-1 ring-white/25 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aquamarine active:scale-[0.97]"
      >
        <Image
          src={store.image}
          alt={store.alt}
          width={store.width}
          height={45}
          priority={priority}
          className="h-12 w-auto"
        />
      </a>
    ))}
  </div>
);
