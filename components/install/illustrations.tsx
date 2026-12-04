import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Dictionary } from "@/locales";

import { PhoneFrame } from "../phone/phone-frame";

type PhoneText = Dictionary["install"]["phone"];

// The top of a drawn phone peeking out of a card: the screen content sits near the top, the rest fades out.
function PhonePeek({ children }: { children: ReactNode }) {
  return (
    <div className="bg-muted/60 flex h-[270px] justify-center overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_80%,transparent)] pt-5">
      <PhoneFrame className="w-[220px]">{children}</PhoneFrame>
    </div>
  );
}

function AppIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "bg-phone-primary text-phone-bg flex shrink-0 items-center justify-center rounded-xl font-bold",
        className,
      )}
    >
      189
    </span>
  );
}

function PrimaryButton({ children }: { children: ReactNode }) {
  return (
    <span className="bg-phone-primary text-phone-bg block rounded-full py-2 text-center font-semibold">
      {children}
    </span>
  );
}

function Bubble({ me, children }: { me?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "max-w-[85%] rounded-2xl px-2 py-1 text-[10px]",
        me
          ? "bg-phone-primary text-phone-bg self-end rounded-br-sm"
          : "bg-phone-card self-start rounded-bl-sm",
      )}
    >
      {children}
    </span>
  );
}

export function BotChat({ t }: { t: PhoneText["chat"] }) {
  return (
    <PhonePeek>
      <div className="mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
        <AppIcon className="size-7 rounded-full text-[9px]" />
        <span className="font-semibold">{t.bot}</span>
      </div>
      <div className="flex flex-col gap-1">
        <Bubble me>{t.start}</Bubble>
        <Bubble>{t.askPhone}</Bubble>
        <Bubble me>{t.contact}</Bubble>
        <Bubble>{t.askGmail}</Bubble>
        <Bubble me>{t.gmail}</Bubble>
      </div>
    </PhonePeek>
  );
}

export function GroupJoin({ t }: { t: PhoneText["group"] }) {
  return (
    <PhonePeek>
      <div className="flex flex-col items-center gap-2 pt-4 text-center">
        <span className="bg-phone-chip text-phone-primary flex size-12 items-center justify-center rounded-full text-lg font-bold">
          G
        </span>
        <span className="text-[13px] font-semibold">{t.title}</span>
        <span className="text-phone-muted text-[10px]">{t.address}</span>
        <span className="text-phone-muted text-[10px]">{t.members}</span>
        <div className="mt-3 w-full">
          <PrimaryButton>{t.join}</PrimaryButton>
        </div>
      </div>
    </PhonePeek>
  );
}

export function OptIn({ t, app }: { t: PhoneText["optIn"]; app: string }) {
  return (
    <PhonePeek>
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex items-center gap-2">
          <AppIcon className="size-9 text-[10px]" />
          <span className="font-semibold">{app}</span>
        </div>
        <span className="text-[14px] font-semibold">{t.heading}</span>
        <span className="text-phone-muted">{t.text}</span>
        <PrimaryButton>{t.button}</PrimaryButton>
      </div>
    </PhonePeek>
  );
}

export function PlayInstall({ t }: { t: PhoneText["play"] }) {
  return (
    <PhonePeek>
      <div className="flex flex-col gap-4 pt-2">
        <div className="flex items-center gap-3">
          <AppIcon className="size-14 rounded-2xl text-[15px]" />
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold">{t.app}</span>
            <span className="bg-phone-chip text-phone-primary self-start rounded px-1.5 text-[9px] font-semibold">
              {t.badge}
            </span>
          </div>
        </div>
        <span className="bg-phone-success text-phone-bg block rounded-full py-2 text-center font-semibold">
          {t.install}
        </span>
      </div>
    </PhonePeek>
  );
}

export function ApkDownload({ t }: { t: PhoneText["download"] }) {
  return (
    <PhonePeek>
      <span className="mb-3 block text-[13px] font-semibold">{t.title}</span>
      <div className="bg-phone-card flex items-center gap-2 rounded-xl p-2.5">
        <AppIcon className="size-8 rounded-lg text-[9px]" />
        <div className="flex flex-col">
          <span className="font-semibold">ball189.apk</span>
          <span className="text-phone-success text-[10px]">✓ {t.done}</span>
        </div>
      </div>
    </PhonePeek>
  );
}

export function UnknownApps({ t }: { t: PhoneText["unknown"] }) {
  return (
    <PhonePeek>
      <span className="mb-3 block text-[13px] font-semibold">{t.title}</span>
      <div className="bg-phone-card flex items-center justify-between gap-2 rounded-xl p-2.5">
        <span>{t.label}</span>
        <span className="bg-phone-primary flex h-4 w-7 shrink-0 items-center justify-end rounded-full p-0.5">
          <span className="size-3 rounded-full bg-white" />
        </span>
      </div>
    </PhonePeek>
  );
}

export function ApkInstaller({ t }: { t: PhoneText["installer"] }) {
  return (
    <PhonePeek>
      <div className="bg-phone-card mt-6 flex flex-col items-center gap-2.5 rounded-2xl p-3 text-center">
        <AppIcon className="size-10 text-[11px]" />
        <span className="font-semibold">189</span>
        <span className="text-phone-muted">{t.question}</span>
        <div className="text-phone-primary flex w-full justify-end gap-4 pt-1 font-semibold">
          <span>{t.cancel}</span>
          <span>{t.install}</span>
        </div>
      </div>
    </PhonePeek>
  );
}
