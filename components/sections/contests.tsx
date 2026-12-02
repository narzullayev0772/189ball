import type { Dictionary } from "@/locales";

import { LeaderboardScreen } from "../phone/leaderboard-screen";
import { PhoneFrame } from "../phone/phone-frame";
import { Section } from "../ui/section";

export default function Contests({ t }: { t: Dictionary }) {
  return (
    <Section id="contests">
      <div className="max-w-container mx-auto grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="bg-card order-last flex justify-center overflow-hidden rounded-3xl border px-6 pt-12 lg:order-first">
          {/* The frame is cut off by the panel: only the top of the ranking matters. */}
          <PhoneFrame className="-mb-48">
            <LeaderboardScreen t={t.phone} />
          </PhoneFrame>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">
              {t.contests.title}
            </h2>
            <p className="text-muted-foreground text-lg text-pretty">
              {t.contests.description}
            </p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {t.contests.items.map((item) => (
              <div key={item.title} className="border-t py-5">
                <dt className="font-semibold">{item.title}</dt>
                <dd className="text-muted-foreground mt-2 text-pretty">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
