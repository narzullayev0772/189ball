import {
  DownloadIcon,
  SendIcon,
  SmartphoneIcon,
  TriangleAlertIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { dictionaries, type Locale, localeHref, localePath } from "@/locales";

import { Subpage } from "../subpage";
import {
  ApkDownload,
  ApkInstaller,
  BotChat,
  GroupJoin,
  OptIn,
  PlayInstall,
  UnknownApps,
} from "./illustrations";

const BUTTON =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold";
const PRIMARY = cn(
  BUTTON,
  "bg-foreground text-background transition-opacity hover:opacity-85",
);
const SECONDARY = cn(
  BUTTON,
  "border-border hover:bg-accent border transition-colors",
);

// Before the store release the Play app is reachable only through the beta track; afterwards the plain Play link.
const RELEASED = Boolean(siteConfig.googlePlayUrl);

interface Step {
  title: string;
  description: string;
  picture: ReactNode;
  action?: { label: string; href: string };
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol
      className={cn(
        "grid gap-x-6 gap-y-10 sm:grid-cols-2",
        steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
      )}
    >
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col gap-4">
          {step.picture}
          <span className="font-display text-brand text-3xl font-bold">
            {index + 1}
          </span>
          <h3 className="text-lg leading-snug font-semibold">{step.title}</h3>
          <p className="text-muted-foreground text-pretty">
            {step.description}
          </p>
          {step.action && (
            <a
              href={step.action.href}
              className={cn(SECONDARY, "mt-auto self-start")}
            >
              {step.action.label}
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}

function SectionTitle({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="text-muted-foreground text-lg text-pretty">{lead}</p>
    </div>
  );
}

// /install/: how to get the Android app before (beta via Google Play, or the APK) and after the store release.
export function InstallPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const p = t.install;
  const phone = p.phone;
  const pageUrl = new URL(
    localeHref(locale, siteConfig.pages.install),
    siteConfig.url,
  ).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: new URL(localePath[locale], siteConfig.url).toString(),
      },
      { "@type": "ListItem", position: 2, name: p.title, item: pageUrl },
    ],
  };

  const betaPictures = [
    <BotChat key="bot" t={phone.chat} />,
    <GroupJoin key="group" t={phone.group} />,
    <OptIn key="optin" t={phone.optIn} app={phone.play.app} />,
    <PlayInstall key="play" t={phone.play} />,
  ];
  const betaLinks = [
    siteConfig.telegramUrl,
    siteConfig.betaGroupUrl,
    siteConfig.betaOptInUrl,
    "",
  ];
  const betaSteps: Step[] = p.beta.steps.map((step, i) => ({
    title: step.title,
    description: step.description,
    picture: betaPictures[i],
    action: step.action
      ? { label: step.action, href: betaLinks[i] }
      : undefined,
  }));

  const apkPictures = [
    <ApkDownload key="download" t={phone.download} />,
    <UnknownApps key="unknown" t={phone.unknown} />,
    <ApkInstaller key="installer" t={phone.installer} />,
  ];
  const apkSteps: Step[] = p.apk.steps.map((step, i) => ({
    ...step,
    picture: apkPictures[i],
  }));

  const playRoute = RELEASED ? p.routes.release : p.routes.beta;
  const routes = [
    {
      id: "google-play",
      title: playRoute.title,
      description: playRoute.description,
      badge: p.recommended,
      icon: <SmartphoneIcon className="size-5" />,
    },
    {
      id: "apk",
      title: p.routes.apk.title,
      description: p.routes.apk.description,
      icon: <DownloadIcon className="size-5" />,
    },
  ];

  return (
    <Subpage locale={locale}>
      <script
        type="application/ld+json"
        // Our own dictionary content; "<" escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-container mx-auto flex flex-col gap-20 px-4 py-12 sm:gap-28 sm:py-16">
        <div className="flex flex-col gap-8">
          <div className="flex max-w-2xl flex-col gap-4">
            <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              {p.title}
            </h1>
            <p className="text-muted-foreground text-lg text-pretty">
              {p.intro}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {routes.map((route) => (
              <a
                key={route.id}
                href={`#${route.id}`}
                className="hover:bg-accent flex flex-col gap-3 rounded-2xl border p-5 transition-colors"
              >
                <span className="flex items-center gap-2">
                  {route.icon}
                  <span className="text-lg font-semibold">{route.title}</span>
                </span>
                {route.badge && (
                  <span className="bg-brand/10 text-brand self-start rounded-full px-2.5 py-0.5 text-xs font-semibold">
                    {route.badge}
                  </span>
                )}
                <span className="text-muted-foreground text-pretty">
                  {route.description}
                </span>
                <span className="text-brand mt-auto text-sm font-semibold">
                  {p.routes.cta}
                </span>
              </a>
            ))}
          </div>
        </div>

        <section id="google-play" className="flex scroll-mt-8 flex-col gap-10">
          {RELEASED ? (
            <>
              <SectionTitle
                title={p.routes.release.title}
                lead={p.routes.release.description}
              />
              <a
                href={siteConfig.googlePlayUrl}
                className={cn(PRIMARY, "self-start")}
              >
                {t.store.download} · {t.store.googlePlay}
              </a>
            </>
          ) : (
            <>
              <SectionTitle title={p.beta.title} lead={p.beta.lead} />
              <StepList steps={betaSteps} />
              <div className="flex flex-col gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <TriangleAlertIcon className="size-5 text-amber-500" />
                  {p.beta.problems.title}
                </h3>
                <ul className="text-muted-foreground flex list-disc flex-col gap-2 pl-5">
                  {p.beta.problems.items.map((item) => (
                    <li key={item} className="text-pretty">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </section>

        <section id="apk" className="flex scroll-mt-8 flex-col gap-10">
          <SectionTitle title={p.apk.title} lead={p.apk.lead} />
          {siteConfig.apkUrl ? (
            <a
              href={siteConfig.apkUrl}
              download
              className={cn(PRIMARY, "self-start")}
            >
              <DownloadIcon className="size-5" />
              {p.apk.button}
            </a>
          ) : (
            // No file published yet: the same "coming soon" look as the store buttons.
            <span
              aria-disabled="true"
              className={cn(
                BUTTON,
                "bg-foreground/85 text-background cursor-not-allowed self-start",
              )}
            >
              <DownloadIcon className="size-5" />
              {p.apk.button} · {t.store.soon}
            </span>
          )}
          <StepList steps={apkSteps} />
          <ul className="text-muted-foreground flex list-disc flex-col gap-2 pl-5">
            {p.apk.notes.map((note) => (
              <li key={note} className="text-pretty">
                {note}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">{p.apk.iphone}</p>
        </section>

        <div className="flex flex-col items-start gap-4 border-t pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold">{p.help.text}</p>
          <a href={siteConfig.telegramUrl} className={SECONDARY}>
            <SendIcon className="size-5" />
            {p.help.action}
          </a>
        </div>
      </div>
    </Subpage>
  );
}
