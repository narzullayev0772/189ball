import type { Dictionary } from "@/locales";

import { PhoneAppBar } from "./phone-frame";

// One reviewed question; language-neutral, so it is not in the dictionaries.
const QUESTION = "1.  2x + 6 = 18,  x = ?";
const OPTIONS = [
  { label: "A", text: "4", mark: "none" },
  { label: "B", text: "6", mark: "correct" },
  { label: "C", text: "8", mark: "none" },
  { label: "D", text: "12", mark: "none" },
];

// The attempt result page (mobile features/attempts): score card, per-block rows, answer review.
export function ResultScreen({ t }: { t: Dictionary["phone"] }) {
  return (
    <>
      <PhoneAppBar title={t.result} />
      <div className="bg-phone-card rounded-2xl p-3">
        <p className="text-phone-primary text-[20px] font-bold">{t.score}</p>
        <p className="text-phone-muted mt-0.5">{t.correct}</p>
      </div>
      <div className="bg-phone-card mt-2.5 rounded-2xl p-3">
        <p className="mb-2 text-[12px] font-semibold">{t.blocks}</p>
        <div className="flex flex-col gap-1.5">
          {t.blockRows.map((row) => (
            <div
              key={row.name}
              className="flex justify-between gap-2 text-[10px]"
            >
              <span className="text-phone-muted truncate">{row.name}</span>
              <span className="shrink-0 tabular-nums">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-phone-card mt-2.5 rounded-2xl p-3">
        <p className="mb-2 text-[11.5px] font-medium">{QUESTION}</p>
        <div className="flex flex-col gap-1.5">
          {OPTIONS.map((option) => (
            <div
              key={option.label}
              className={
                option.mark === "correct"
                  ? "border-phone-success bg-phone-success/15 text-phone-success flex gap-2 rounded-lg border px-2.5 py-1.5 text-[10.5px]"
                  : "border-phone-bezel flex gap-2 rounded-lg border px-2.5 py-1.5 text-[10.5px]"
              }
            >
              <span className="font-semibold">{option.label}</span>
              {option.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
