"use client";

import { Menu } from "lucide-react";

import { siteConfig } from "@/config/site";
import {
  type Dictionary,
  type Locale,
  localeHref,
  localePath,
  otherLocale,
} from "@/locales";

import { Button } from "../ui/button";
import { ModeToggle } from "../ui/mode-toggle";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../ui/navbar";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

interface NavbarProps {
  t: Dictionary["nav"];
  locale: Locale;
}

export default function Navbar({ t, locale }: NavbarProps) {
  const links = [
    { text: t.formula, href: "#formula" },
    { text: t.features, href: "#features" },
    { text: t.contests, href: "#contests" },
    { text: t.faq, href: "#faq" },
    { text: t.blog, href: localeHref(locale, siteConfig.pages.blog) },
    {
      text: t.calculator,
      href: localeHref(locale, siteConfig.pages.calculator),
    },
  ];
  const home = localePath[locale];
  const switchHref = localePath[otherLocale[locale]];

  return (
    <header className="sticky top-0 z-50 -mb-4 px-4 pb-4">
      <div className="fade-bottom bg-background/15 absolute left-0 h-24 w-full backdrop-blur-lg"></div>
      <div className="max-w-container relative mx-auto">
        <NavbarComponent>
          <NavbarLeft className="gap-8">
            <a
              href={home}
              className="font-display text-xl font-bold tracking-tight"
            >
              {siteConfig.name}
            </a>
            <nav className="hidden items-center gap-6 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </nav>
          </NavbarLeft>
          <NavbarRight className="gap-2">
            <a
              href={switchHref}
              lang={otherLocale[locale]}
              className="text-muted-foreground hover:text-foreground px-2 text-sm transition-colors"
            >
              {t.otherLocale}
            </a>
            <ModeToggle label={t.theme} />
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">{t.menu}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetTitle className="sr-only">{t.menu}</SheetTitle>
                <nav className="grid gap-6 text-lg font-medium">
                  <span className="font-display text-xl font-bold">
                    {siteConfig.name}
                  </span>
                  {links.map((link) => (
                    <SheetClose key={link.href} asChild>
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {link.text}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}
