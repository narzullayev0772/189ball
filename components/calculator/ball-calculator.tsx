"use client";

import { useState } from "react";

import type { Dictionary } from "@/locales";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { BLOCKS, formatScore, roundScore } from "./score";

type Field = { key: string; label: string; block: keyof typeof BLOCKS };

const clamp = (value: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(Math.trunc(value), 0), max) : 0;

export function BallCalculator({
  t,
  admission,
}: {
  t: Dictionary["calculator"];
  admission: { text: string; href: string };
}) {
  const groups: { title: string; fields: Field[] }[] = [
    {
      title: t.mandatory,
      fields: t.mandatorySubjects.map((label, index) => ({
        key: `m${index}`,
        label,
        block: "mandatory",
      })),
    },
    {
      title: t.specialty,
      fields: [
        { key: "first", label: t.first, block: "first" },
        { key: "second", label: t.second, block: "second" },
      ],
    },
  ];
  const fields = groups.flatMap((group) => group.fields);

  // Inputs hold the raw text so a field can be emptied while typing.
  const [values, setValues] = useState<Record<string, string>>({});
  const correct = (field: Field) =>
    clamp(Number(values[field.key] ?? 0), BLOCKS[field.block].questions);
  const points = (field: Field) =>
    roundScore(correct(field) * BLOCKS[field.block].points);

  const total = roundScore(fields.reduce((sum, f) => sum + points(f), 0));
  const correctTotal = fields.reduce((sum, f) => sum + correct(f), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <fieldset key={group.title} className="flex flex-col">
            <legend className="font-display mb-2 text-lg font-semibold">
              {group.title}
            </legend>
            {group.fields.map((field) => {
              const max = BLOCKS[field.block].questions;
              const id = `calc-${field.key}`;
              return (
                <div
                  key={field.key}
                  className="flex items-center justify-between gap-4 border-b py-4"
                >
                  <label htmlFor={id} className="min-w-0">
                    <span className="block font-medium">{field.label}</span>
                    <span className="text-muted-foreground text-sm tabular-nums">
                      {correct(field)} {t.correctOf} {max} ·{" "}
                      {formatScore(points(field))} {t.points}
                    </span>
                  </label>
                  <Input
                    id={id}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={max}
                    placeholder="0"
                    value={values[field.key] ?? ""}
                    onChange={(event) =>
                      setValues((prev) => ({
                        ...prev,
                        [field.key]:
                          event.target.value === ""
                            ? ""
                            : String(clamp(Number(event.target.value), max)),
                      }))
                    }
                    className="w-20 shrink-0 text-right text-lg tabular-nums"
                  />
                </div>
              );
            })}
          </fieldset>
        ))}
      </div>

      <div
        className="bg-card flex flex-col gap-6 rounded-3xl border p-6 sm:p-8 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <div>
          <p className="text-muted-foreground font-medium">{t.result}</p>
          <p className="font-display mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="text-brand text-6xl leading-none font-bold">
              {formatScore(total)}
            </span>
            <span className="text-muted-foreground text-2xl">/ 189</span>
          </p>
        </div>
        <div
          aria-hidden="true"
          className="bg-muted h-2 overflow-hidden rounded-full"
        >
          <div
            className="bg-brand h-full rounded-full transition-[width]"
            style={{ width: `${(total / 189) * 100}%` }}
          />
        </div>
        <p className="text-muted-foreground tabular-nums">
          {t.correctTotal}: {correctTotal} / 90
        </p>
        <a
          href={total > 0 ? `${admission.href}?ball=${total}` : admission.href}
          className="text-brand self-start font-semibold hover:underline"
        >
          {admission.text} →
        </a>
        <Button
          variant="outline"
          className="self-start"
          onClick={() => setValues({})}
        >
          {t.reset}
        </Button>
      </div>
    </div>
  );
}
