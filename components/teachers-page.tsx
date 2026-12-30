import { CheckIcon, PhoneIcon, SendIcon } from "lucide-react";
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { type Locale, localeHref, localePath } from "@/locales";
import { teacherPlans, teachers, type TeacherShot } from "@/locales/teachers";

import FAQ from "./sections/faq";
import Steps from "./sections/steps";
import { Subpage } from "./subpage";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-2 text-center font-semibold transition-opacity hover:opacity-85";
const H2 =
  "font-display text-2xl leading-tight font-bold tracking-tight text-balance sm:text-4xl sm:leading-tight";

// Opens the sales chat with the message already typed.
const chatHref = (message: string) =>
  `${siteConfig.teacherSalesUrl}?text=${encodeURIComponent(message)}`;

// +998900850772 → "+998 90 085 07 72", with no-break spaces.
const PHONE = siteConfig.teacherSalesPhone.replace(
  /^(\+998)(\d{2})(\d{3})(\d{2})(\d{2})$/,
  "$1\u00a0$2\u00a0$3\u00a0$4\u00a0$5",
);

// 350000 → "350 000", with no-break spaces.
const money = (sum: number) =>
  String(sum).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

function Shot({
  locale,
  name,
  alt,
  priority,
  className,
}: {
  locale: Locale;
  name: TeacherShot;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`/ustoz/${locale}/${name}.webp`}
      alt={alt}
      width={640}
      height={1385}
      priority={priority}
      className={cn(
        "border-phone-bezel shadow-phone h-auto w-[270px] shrink-0 rounded-[2.25rem] border-[7px]",
        className,
      )}
    />
  );
}

// /ustoz/: teacher mode for private tutors, from what it does to how to buy it.
export function TeachersPage({ locale }: { locale: Locale }) {
  const t = teachers[locale];
  const pageUrl = new URL(
    localeHref(locale, siteConfig.pages.teachers),
    siteConfig.url,
  ).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t.meta.title,
        description: t.meta.description,
        url: pageUrl,
        areaServed: "UZ",
        provider: { "@id": `${siteConfig.url}/#organization` },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: siteConfig.teacherSalesUrl,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: siteConfig.teacherSalesPhone,
          },
        },
        offers: teacherPlans.map((plan) => ({
          "@type": "Offer",
          name: t.plans[plan.id].name,
          price: String(plan.price),
          priceCurrency: "UZS",
          url: `${pageUrl}#narx`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: new URL(localePath[locale], siteConfig.url).toString(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.breadcrumb,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        mainEntity: t.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <Subpage locale={locale}>
      <script
        type="application/ld+json"
        // Our own dictionary content; "<" escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="overflow-hidden px-4 pt-6 pb-12 sm:pb-20">
        <div className="max-w-container mx-auto grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <p className="text-brand text-sm font-semibold tracking-wide uppercase">
              {t.eyebrow}
            </p>
            <h1 className="font-display text-[2rem] leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl sm:leading-[1.1]">
              {t.title}
            </h1>
            <p className="text-muted-foreground max-w-[34rem] text-lg text-pretty">
              {t.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#narx"
                className={cn(BUTTON, "bg-primary text-primary-foreground")}
              >
                {t.ctaPlans}
              </a>
              <a href="#imkoniyatlar" className={cn(BUTTON, "border")}>
                {t.ctaHow}
              </a>
            </div>
          </div>
          <div className="relative mx-auto h-[590px] w-[270px] sm:w-[440px]">
            <Shot
              locale={locale}
              name="payments"
              alt=""
              className="absolute top-8 right-0 hidden rotate-3 sm:block"
            />
            <Shot
              locale={locale}
              name="today"
              alt=""
              priority
              className="absolute top-0 left-0 z-10 sm:-rotate-2"
            />
          </div>
        </div>
      </section>

      <section id="imkoniyatlar" className="px-4 py-12 sm:py-20">
        <div className="max-w-container mx-auto flex flex-col gap-14 sm:gap-24">
          <div className="flex flex-col gap-3">
            <h2 className={H2}>{t.featuresTitle}</h2>
            <p className="text-muted-foreground text-sm">{t.sample}</p>
          </div>
          {t.features.map((feature, index) => (
            <div
              key={feature.shot}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
            >
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-xl leading-snug font-bold sm:text-3xl">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-lg text-pretty">
                  {feature.text}
                </p>
                <ul className="flex flex-col gap-3">
                  {feature.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <CheckIcon
                        aria-hidden="true"
                        className="text-brand mt-0.5 size-5 shrink-0"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <Shot
                locale={locale}
                name={feature.shot}
                alt={feature.alt}
                className={cn("mx-auto", index % 2 === 1 && "md:order-first")}
              />
            </div>
          ))}
        </div>
      </section>

      <section id="narx" className="bg-card px-4 py-12 sm:py-20">
        <div className="max-w-container mx-auto flex flex-col gap-10">
          <div className="flex max-w-[40rem] flex-col gap-3">
            <h2 className={H2}>{t.plansTitle}</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              {t.plansText}
            </p>
          </div>
          <ul className="grid items-center gap-4 lg:grid-cols-[1fr_1.15fr_1fr]">
            {teacherPlans.map((plan) => {
              const text = t.plans[plan.id];
              return (
                <li
                  key={plan.id}
                  className={cn(
                    "flex flex-col gap-2 rounded-3xl border p-6 sm:p-8",
                    // On a phone the recommended package comes first.
                    plan.featured
                      ? "bg-primary text-primary-foreground order-first border-transparent lg:order-none lg:py-12"
                      : "bg-background",
                  )}
                >
                  {plan.featured && (
                    <p className="text-sm font-semibold">{t.recommended}</p>
                  )}
                  <h3 className="text-xl font-semibold">{text.name}</h3>
                  <p className="font-display text-3xl font-bold tracking-tight whitespace-nowrap">
                    {money(plan.price)}{" "}
                    <span className="text-base font-semibold">
                      {t.currency}
                    </span>
                  </p>
                  <p>{text.perMonth}</p>
                  <p className="font-semibold">{text.note}</p>
                  <a
                    href={chatHref(text.message)}
                    className={cn(
                      BUTTON,
                      "mt-4",
                      plan.featured
                        ? "bg-primary-foreground text-primary"
                        : "bg-foreground text-background",
                    )}
                  >
                    <SendIcon aria-hidden="true" className="size-5" />
                    {text.button}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Steps
        t={{
          title: t.buyTitle,
          items: t.buySteps.map((step) => ({
            title: step.title,
            description: step.text,
          })),
        }}
      />
      <FAQ t={{ title: t.faqTitle, items: t.faq }} />

      <section className="px-4 py-16">
        <div className="max-w-container bg-card mx-auto flex flex-col items-start gap-6 rounded-3xl border p-8 sm:p-14">
          <h2 className={H2}>{t.ctaTitle}</h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="#narx"
              className={cn(BUTTON, "bg-primary text-primary-foreground")}
            >
              {t.ctaPlans}
            </a>
            <a href={chatHref(t.ctaMessage)} className={cn(BUTTON, "border")}>
              <SendIcon aria-hidden="true" className="size-5" />
              {t.ctaButton}
            </a>
            <a
              href={`tel:${siteConfig.teacherSalesPhone}`}
              className={cn(BUTTON, "border")}
            >
              <PhoneIcon aria-hidden="true" className="size-5" />
              {PHONE}
            </a>
          </div>
        </div>
      </section>
    </Subpage>
  );
}
