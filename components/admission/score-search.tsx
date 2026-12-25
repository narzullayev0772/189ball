"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import {
  MAX_SCORE,
  MIN_CONTRACT,
  PASSING_SCORES_URL,
  type PassingScores,
  reachesContract,
  reachesGrant,
  type Row,
} from "@/lib/passing-scores";
import type { Dictionary } from "@/locales";

import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const PAGE = 20;
// Radix Select has no empty value, so "no filter" needs its own.
const ANY = "any";

// "‘", "'", "`" and "’" are typed interchangeably, so the search ignores all of them.
const fold = (s: string) => s.toLowerCase().replace(/[‘’'`ʻʼ]/g, "");

const noSubscribe = () => () => {};

// The calculator links here with ?ball=132.4.
const useBallParam = () =>
  useSyncExternalStore(
    noSubscribe,
    () => new URLSearchParams(window.location.search).get("ball") ?? "",
    () => "",
  );

export function ScoreSearch({ t }: { t: Dictionary["admission"] }) {
  const [data, setData] = useState<PassingScores>();
  const [failed, setFailed] = useState(false);
  const fromLink = useBallParam();
  const [typed, setTyped] = useState<string>();
  const [query, setQuery] = useState("");
  const [grantOnly, setGrantOnly] = useState(false);
  const [form, setForm] = useState(ANY);
  const [language, setLanguage] = useState(ANY);
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    fetch(PASSING_SCORES_URL)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  const text = typed ?? fromLink;
  const score = Number(text.replace(",", "."));
  const valid = text.trim() !== "" && score >= 0 && score <= MAX_SCORE;

  const haystack = useMemo(
    () =>
      data?.rows.map((r) =>
        fold(`${data.universities[r[0]]} ${data.programmes[r[1]].join(" ")}`),
      ),
    [data],
  );

  const results = useMemo(() => {
    if (!data || !haystack || !valid) return [];
    const words = fold(query).split(/\s+/).filter(Boolean);
    // The highest score the reader still reaches: the closest matches come first.
    const reached = (r: Row) =>
      Math.max(
        reachesGrant(r, score) ? r[6] : 0,
        !grantOnly && reachesContract(r, score) ? r[7] : 0,
      );
    return data.rows
      .filter(
        (r, i) =>
          reached(r) > 0 &&
          (form === ANY || r[2] === Number(form)) &&
          (language === ANY || r[3] === Number(language)) &&
          words.every((w) => haystack[i].includes(w)),
      )
      .sort((a, b) => reached(b) - reached(a));
  }, [data, haystack, valid, score, query, grantOnly, form, language]);

  // Every change of the filters starts the list from the top again.
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setLimit(PAGE);
    };

  let status = t.prompt;
  if (failed) status = t.failed;
  else if (text.trim() !== "" && !valid) status = t.invalid;
  else if (valid && score < MIN_CONTRACT) status = t.tooLow;
  else if (valid && !data) status = t.loading;
  else if (valid)
    status = results.length
      ? t.found.replace("{n}", String(results.length))
      : t.nothing;

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-card grid gap-5 rounded-3xl border p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
        <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-1">
          <label htmlFor="admission-score" className="font-medium">
            {t.score}
          </label>
          <Input
            id="admission-score"
            inputMode="decimal"
            autoComplete="off"
            placeholder="132,4"
            value={text}
            onChange={(e) => change(setTyped)(e.target.value)}
            className="text-lg font-semibold tabular-nums placeholder:font-normal"
          />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-3">
          <label htmlFor="admission-search" className="font-medium">
            {t.search}
          </label>
          <div className="relative">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              id="admission-search"
              type="search"
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={(e) => change(setQuery)(e.target.value)}
              className="pl-11"
            />
          </div>
        </div>
        <Filter
          id="admission-form"
          label={t.form}
          any={t.any}
          options={t.forms}
          value={form}
          onChange={change(setForm)}
        />
        <Filter
          id="admission-language"
          label={t.language}
          any={t.any}
          options={t.languages}
          value={language}
          onChange={change(setLanguage)}
        />
        <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-4">
          <Checkbox
            id="admission-grant"
            checked={grantOnly}
            onCheckedChange={(checked) =>
              change(setGrantOnly)(checked === true)
            }
          />
          <label
            htmlFor="admission-grant"
            className="cursor-pointer py-1 select-none"
          >
            {t.grantOnly}
          </label>
        </div>
      </div>

      <p aria-live="polite" className="text-lg font-medium text-pretty">
        {status}
      </p>

      {data && results.length > 0 && (
        <ul className="flex flex-col">
          {results.slice(0, limit).map((r) => {
            const [code, name] = data.programmes[r[1]];
            return (
              <li
                key={r.slice(0, 4).join("-")}
                className="flex flex-col gap-3 border-t py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-pretty">{name}</p>
                  <p className="text-muted-foreground mt-1 text-sm text-pretty">
                    {data.universities[r[0]]}
                  </p>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {t.forms[r[2]]} · {t.languages[r[3]]} · {code}
                  </p>
                </div>
                <dl className="flex shrink-0 gap-8 tabular-nums">
                  <Score
                    label={t.grant}
                    score={r[6]}
                    places={r[4]}
                    reached={reachesGrant(r, score)}
                    t={t}
                  />
                  <Score
                    label={t.contract}
                    score={r[7]}
                    places={r[5]}
                    reached={reachesContract(r, score)}
                    t={t}
                  />
                </dl>
              </li>
            );
          })}
        </ul>
      )}
      {results.length > limit && (
        <Button
          variant="outline"
          size="lg"
          className="self-center"
          onClick={() => setLimit(limit + PAGE)}
        >
          {t.more}
        </Button>
      )}
    </div>
  );
}

function Filter({
  id,
  label,
  any,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  any: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 lg:col-span-2">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ANY}>{any}</SelectItem>
          {options.map((name, i) => (
            <SelectItem key={name} value={String(i)}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function Score({
  label,
  score,
  places,
  reached,
  t,
}: {
  label: string;
  score: number;
  places: number;
  reached: boolean;
  t: Dictionary["admission"];
}) {
  return (
    <div className="w-28">
      <dt className="text-muted-foreground text-sm">{label}</dt>
      <dd>
        <span
          className={`text-lg font-semibold ${reached ? "text-brand" : ""}`}
        >
          {score || "—"}
        </span>
        <span className="text-muted-foreground block text-sm">
          {score ? `${places} ${t.places}` : t.noPlaces}
        </span>
        {reached && (
          <span className="text-brand block text-sm">{t.reached}</span>
        )}
      </dd>
    </div>
  );
}
