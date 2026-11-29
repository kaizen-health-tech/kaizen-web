import { Reveal } from "@/components/Common/Reveal";

import { PhoneFrame } from "./PhoneFrame";
import { ScreenImage } from "./ScreenImage";
import { FEATURES } from "./storeLinks";

export const FeatureShowcase = () => (
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {FEATURES.map((feature, index) => (
      <li key={feature.title}>
        <Reveal delay={index * 120} className="h-full">
          <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] pt-6 backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:border-aquamarine/40 hover:bg-white/[0.07]">
            <div className="px-6">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-white/70">
                {feature.description}
              </p>
            </div>
            <div className="relative mt-7 h-[17rem] overflow-hidden">
              <div className="absolute left-1/2 top-0 w-[11rem] -translate-x-1/2 transition-transform duration-700 ease-out group-hover:-translate-y-3">
                <PhoneFrame>
                  <ScreenImage
                    screen={feature.screen}
                    mode="hover"
                    sizes="176px"
                  />
                </PhoneFrame>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark-plum to-transparent"
              />
            </div>
          </article>
        </Reveal>
      </li>
    ))}
  </ul>
);
