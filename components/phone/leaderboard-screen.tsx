import { cn } from "@/lib/utils";
import type { Dictionary } from "@/locales";

import { PhoneAppBar } from "./phone-frame";

interface RowProps {
  rank: string;
  name: string;
  correct: string;
  points: string;
  prize?: string;
  highlighted?: boolean;
}

function Row({ rank, name, correct, points, prize, highlighted }: RowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-xl px-3 py-2",
        highlighted
          ? "border-phone-primary bg-phone-primary/10 border"
          : "bg-phone-card",
      )}
    >
      <span className="text-phone-primary w-5 text-[12px] font-bold">
        {rank}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-semibold">{name}</span>
        <span className="text-phone-muted text-[9px]">{correct}</span>
      </span>
      <span className="flex flex-col items-end">
        <span className="font-semibold tabular-nums">{points}</span>
        {prize && (
          <span className="text-phone-success text-[9px] tabular-nums">
            {prize}
          </span>
        )}
      </span>
    </div>
  );
}

// The contest leaderboard (mobile features/contests): my row pinned on top, then the ranking.
export function LeaderboardScreen({ t }: { t: Dictionary["phone"] }) {
  return (
    <>
      <PhoneAppBar title={t.leaderboard} />
      <Row {...t.myRow} name={t.you} highlighted />
      <div className="mt-3 flex flex-col gap-1.5">
        {t.leaderboardRows.map((row) => (
          <Row key={row.rank} {...row} />
        ))}
      </div>
    </>
  );
}
