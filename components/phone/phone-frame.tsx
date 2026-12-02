import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

// A drawn phone. Its content is decorative (a picture of the app), so it is hidden from assistive tech.
export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "border-phone-bezel bg-phone-bg text-phone-text shadow-phone relative aspect-[390/844] w-[270px] shrink-0 overflow-hidden rounded-[2.75rem] border-[7px] text-[11px] leading-snug select-none",
        className,
      )}
    >
      <div className="bg-phone-bezel absolute top-2 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-full" />
      <div className="flex h-full flex-col px-3 pt-9">{children}</div>
    </div>
  );
}

// The app's back button + centred title (AppAppBar).
export function PhoneAppBar({ title }: { title: string }) {
  return (
    <div className="relative mb-3 flex h-8 items-center justify-center">
      <span className="bg-phone-card absolute left-0 flex size-8 items-center justify-center rounded-full">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </span>
      <span className="text-[13px] font-semibold">{title}</span>
    </div>
  );
}
