import type { PhoneFrameProps } from "@/types/download";

/** Device bezel sized to the 295×640 app screen captures. */
export const PhoneFrame = ({ children, className = "" }: PhoneFrameProps) => (
  <div
    className={`relative aspect-[295/640] w-full overflow-hidden rounded-[2.6rem] border-[9px] border-[#0d0818] bg-[#0d0818] shadow-[0_40px_90px_-20px_rgba(110,64,243,0.55),0_0_0_1.5px_rgba(255,255,255,0.14)] ${className}`}
  >
    <div className="relative h-full w-full overflow-hidden rounded-[1.95rem]">
      {children}
    </div>
  </div>
);
