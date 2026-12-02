import {
  ChartColumnIcon,
  FileSearchIcon,
  HouseIcon,
  LayersIcon,
  PlusIcon,
  SearchIcon,
  TrophyIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react";

import type { Dictionary } from "@/locales";

const ACTION_ICONS = [PlusIcon, LayersIcon, ChartColumnIcon, UserPlusIcon];
const TAB_ICONS = [HouseIcon, FileSearchIcon, TrophyIcon];

// The app's home screen (mobile features/home), with illustrative data.
export function HomeScreen({ t }: { t: Dictionary["phone"] }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="bg-phone-chip text-phone-primary flex size-9 items-center justify-center rounded-full text-[13px] font-semibold">
          A
        </span>
        <span className="bg-phone-card flex flex-col items-center rounded-full px-4 py-1">
          <span className="text-[12px] font-semibold">{t.greeting}</span>
          <span className="text-phone-muted text-[10px]">{t.balance}</span>
        </span>
        <span className="bg-phone-card flex size-9 items-center justify-center rounded-full">
          <PlusIcon className="size-4" />
        </span>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-1">
        {t.actions.map((action, index) => {
          const Icon = ACTION_ICONS[index];
          return (
            <div key={action} className="flex flex-col items-center gap-1.5">
              <span className="bg-phone-chip text-phone-primary flex size-11 items-center justify-center rounded-full">
                <Icon className="size-[18px]" />
              </span>
              <span className="text-[9.5px]">{action}</span>
            </div>
          );
        })}
      </div>

      <p className="mt-5 mb-2 text-[14px] font-semibold">{t.contests}</p>
      <div className="bg-phone-card rounded-2xl p-3">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[13px] leading-tight font-semibold">
            {t.contestName}
          </span>
          <span className="bg-phone-chip text-phone-primary shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-medium">
            {t.contestStatus}
          </span>
        </div>
        <p className="text-phone-muted mt-1.5 text-[10px]">{t.contestMeta}</p>
        <p className="mt-1 text-[10.5px] font-medium">
          <span className="text-phone-primary">{t.contestFee}</span>{" "}
          <span className="text-phone-success ml-1">{t.contestPrize}</span>
        </p>
        <p className="text-phone-muted mt-1 flex items-center gap-1 text-[10px]">
          <UsersIcon className="size-3" />
          30
        </p>
      </div>

      <div className="mt-4 mb-2 flex items-baseline justify-between">
        <span className="text-[14px] font-semibold">{t.myTests}</span>
        <span className="text-phone-primary text-[10.5px]">{t.all}</span>
      </div>
      <div className="bg-phone-card rounded-2xl p-3">
        <p className="text-[13px] leading-tight font-semibold">{t.testName}</p>
        <p className="text-phone-muted mt-1.5 text-[10px]">{t.testSubject}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-phone-muted text-[10px]">{t.testMeta}</span>
          <span className="bg-phone-success/15 text-phone-success rounded-md px-1.5 py-0.5 text-[9px] font-medium">
            {t.owned}
          </span>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-4 flex items-center gap-2">
        <div className="bg-phone-card/95 flex flex-1 items-center justify-around rounded-full p-1">
          {t.tabs.map((tab, index) => {
            const Icon = TAB_ICONS[index];
            return (
              <span
                key={tab}
                className={
                  index === 0
                    ? "bg-phone-bezel text-phone-primary flex flex-col items-center rounded-full px-3 py-1 text-[8px] font-medium"
                    : "flex flex-col items-center px-2 py-1 text-[8px]"
                }
              >
                <Icon className="mb-0.5 size-4" />
                {tab}
              </span>
            );
          })}
        </div>
        <span className="bg-phone-card/95 flex size-11 shrink-0 items-center justify-center rounded-full">
          <SearchIcon className="size-4" />
        </span>
      </div>
    </>
  );
}
