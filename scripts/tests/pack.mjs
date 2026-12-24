// The mechanical half of the tests-factory skill: checks a question pack, hides the key from the solvers,
// compares their answers with it, and uploads what survived as a DRAFT test. Only a free test that
// went through all of it can be published, and only while the owner keeps pipelines.tests.mode at "auto".
//
//   node scripts/tests/pack.mjs status                     this week's count, robot topics so far
//   node scripts/tests/pack.mjs prepare <pack.json>        → <dir>/blind.json (for solvers), <dir>/key.json
//   node scripts/tests/pack.mjs verify <dir> <a.json> <b.json>  → <dir>/verified.json, <dir>/rejected.json
//   node scripts/tests/pack.mjs upload <dir>               → a DRAFT test in the admin panel
//   node scripts/tests/pack.mjs publish <dir>              that uploaded test → students (mode "auto" only)
//
// This repo is public: packs, keys and solver answers live in $TESTS_DIR (outside the repo), never in git.
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";

import { need, pipeline } from "../social/lib.mjs";

const API = process.env.API_189 ?? "https://api.189ball.uz/api/v1";
const DIR = process.env.TESTS_DIR ?? "/tmp/tests-factory";
const MARK = "189 mashq"; // in every robot test's title: how the weekly limit finds them
const MIN_QUESTIONS = 15;
const POINTS = 310; // hundredths, as in the owner's topic tests
const LETTERS = "ABCDE";
const DIFFICULTY = ["LOW", "STANDARD", "HIGH", "EXPERT"];
const BANNED =
  /(barchasi|hammasi) to[‘'ʻ’`]g[‘'ʻ’`]ri|to[‘'ʻ’`]g[‘'ʻ’`]ri javob yo[‘'ʻ’`]q|yuqoridagilar/i;

const [cmd, ...args] = process.argv.slice(2);
const fail = (msg) => {
  console.error(`tests: ${msg}`);
  process.exit(1);
};
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const write = (f, v) => writeFileSync(f, JSON.stringify(v, null, 2));
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();

async function api(method, path, body) {
  for (let i = 0; ; i++) {
    let res;
    try {
      res = await fetch(API + path, {
        method,
        headers: {
          Authorization: `Bearer ${need("SERVICE_TOKEN_189")}`,
          ...(body && { "Content-Type": "application/json" }),
        },
        body: body && JSON.stringify(body),
      });
    } catch (e) {
      // Only reads are repeated: a write that timed out may have been saved.
      if (method !== "GET" || i >= 3) throw e;
    }
    if (res?.status === 429 && i < 3) {
      await new Promise((r) => setTimeout(r, 30_000));
      continue;
    }
    if (!res) continue;
    const json = await res.json().catch(() => null);
    if (!json?.accept)
      fail(
        `${method} ${path} → ${res.status} ${JSON.stringify(json?.message)}`,
      );
    return json.data;
  }
}

async function robotTests() {
  const { items } = await api(
    "GET",
    `/admin/tests?size=100&search=${encodeURIComponent(MARK)}`,
  );
  const weekAgo = Date.now() - 7 * 86_400_000;
  return {
    items,
    week: items.filter((t) => new Date(t.createdAt) > weekAgo).length,
  };
}

async function status() {
  const limit = pipeline("tests").maxPerWeek;
  const { items, week } = await robotTests();
  console.log(`this week: ${week}/${limit}`);
  for (const t of items)
    console.log(
      `${t.publication}  ${t.questionCount} q  ${t.titleUz}  ${t.id}`,
    );
  if (week >= limit) console.log("LIMIT REACHED: build nothing this run");
}

function checkQuestion(q, seen) {
  const o = q.options;
  if (!q.text?.trim() || q.text.length > 5000)
    return "text missing or too long";
  if (!Array.isArray(o) || o.length !== 4) return "needs exactly 4 options";
  if (o.some((t) => typeof t !== "string" || !t.trim() || t.length > 1000))
    return "blank or too long option";
  if (new Set(o.map(norm)).size !== o.length) return "duplicate options";
  if (o.some((t) => BANNED.test(t))) return "all/none of the above";
  if (
    typeof q.answer !== "string" ||
    !"ABCD".includes(q.answer) ||
    q.answer.length !== 1
  )
    return "answer must be one of A–D";
  if (!q.solution?.trim()) return "no worked solution";
  if (!DIFFICULTY.includes(q.difficulty)) return "bad difficulty";
  if ([q.text, ...o].some((t) => (t.match(/\$/g) ?? []).length % 2))
    return "unbalanced $";
  if (seen.has(norm(q.text))) return "repeated in the pack";
  seen.add(norm(q.text));
}

// Fisher–Yates seeded by the question text: the key's position doesn't follow the writer's habits,
// and a second run gives the same order.
function shuffled(q) {
  const bytes = createHash("sha256").update(q.text).digest();
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = bytes[i] % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    options: order.map((i) => q.options[i]),
    answer: LETTERS[order.indexOf(LETTERS.indexOf(q.answer))],
  };
}

async function prepare(file) {
  const pack = read(file);
  for (const k of ["subject", "topicUz", "topicRu", "source"])
    if (!pack[k]?.trim()) fail(`pack.${k} is missing`);
  const { items: subjects } = await api("GET", "/subjects");
  const subject = subjects.find((s) => s.code === pack.subject);
  if (!subject) fail(`unknown subject ${pack.subject}`);

  const seen = new Set();
  const kept = [];
  const dropped = [];
  for (const [i, q] of pack.questions.entries()) {
    let reason = checkQuestion(q, seen);
    if (!reason) {
      const { items } = await api(
        "GET",
        `/admin/questions?size=100&subjectId=${subject.id}&search=${encodeURIComponent(q.text.trim().slice(0, 60))}`,
      );
      if (items.some((x) => norm(x.text ?? "") === norm(q.text)))
        reason = "already in the bank";
    }
    if (reason) dropped.push({ n: i + 1, reason, text: q.text });
    else kept.push({ ...q, ...shuffled(q) });
  }
  if (!kept.length) fail(`nothing left: ${JSON.stringify(dropped)}`);

  const slug = `${new Date().toISOString().slice(0, 10)}-${pack.subject}-${createHash("sha256").update(pack.topicUz).digest("hex").slice(0, 6)}`;
  const dir = join(DIR, slug);
  mkdirSync(dir, { recursive: true });
  if (realpathSync(dir).startsWith(resolve(".") + "/"))
    fail("TESTS_DIR is inside this public repo");
  const questions = kept.map((q, i) => ({ id: `q${i + 1}`, ...q }));
  write(join(dir, "blind.json"), {
    subject: subject.nameUz,
    questions: questions.map(({ id, text, options }) => ({
      id,
      text: text.trim(),
      options: Object.fromEntries(options.map((t, k) => [LETTERS[k], t])),
    })),
  });
  write(join(dir, "key.json"), { ...pack, subject, questions, dropped });
  console.log(`kept ${kept.length}, dropped ${dropped.length}`);
  for (const d of dropped) console.log(`  #${d.n}: ${d.reason}`);
  console.log(`solvers read ONLY ${join(dir, "blind.json")}`);
}

// A solver file: { "solver": "name", "answers": { "q1": { "answer": "B", "note": "…" } } }.
// "X" = no option, or more than one, is right.
function verify(dir, fileA, fileB) {
  const key = read(join(dir, "key.json"));
  const solvers = [read(fileA), read(fileB)];
  if (!solvers[0].solver || solvers[0].solver === solvers[1].solver)
    fail("two different solvers are needed");
  const verified = [];
  const rejected = [];
  for (const q of key.questions) {
    const answers = solvers.map((s) => s.answers?.[q.id]?.answer ?? "missing");
    if (answers.every((a) => a === q.answer)) verified.push(q);
    else
      rejected.push({
        ...q,
        solvers: solvers.map((s) => ({
          solver: s.solver,
          ...(s.answers?.[q.id] ?? { answer: "missing" }),
        })),
      });
  }
  write(join(dir, "verified.json"), {
    ...key,
    questions: verified,
    solvers: solvers.map((s) => s.solver),
    verifiedAt: new Date().toISOString(),
  });
  write(join(dir, "rejected.json"), rejected);
  console.log(`verified ${verified.length}, rejected ${rejected.length}`);
  for (const r of rejected)
    console.log(
      `  ${r.id}: key ${r.answer}, solvers ${r.solvers.map((s) => s.answer).join("/")}`,
    );
  if (verified.length < MIN_QUESTIONS)
    fail(
      `fewer than ${MIN_QUESTIONS} verified: write more questions, no test yet`,
    );
}

async function upload(dir) {
  const limit = pipeline("tests").maxPerWeek;
  const pack = read(join(dir, "verified.json"));
  const n = pack.questions.length;
  if (pack.solvers?.length !== 2) fail("not verified by two solvers");
  if (n < MIN_QUESTIONS) fail(`only ${n} verified questions`);

  // What is already uploaded, so a run that stopped half-way continues instead of duplicating.
  const stateFile = join(dir, "uploaded.json");
  const state = existsSync(stateFile) ? read(stateFile) : { questions: {} };
  if (state.done) return console.log(`already uploaded: ${state.testId}`);
  if (!state.testId && (await robotTests()).week >= limit)
    fail(`weekly limit reached (${limit})`);

  for (const q of pack.questions) {
    if (state.questions[q.id]) continue;
    const saved = await api("POST", "/admin/questions", {
      subjectId: pack.subject.id,
      text: q.text.trim(),
      difficulty: q.difficulty,
      language: "UZ",
      type: "CHOICE",
      options: q.options.map((text, i) => ({
        text,
        isCorrect: LETTERS[i] === q.answer,
      })),
    });
    state.questions[q.id] = saved.id;
    write(stateFile, state);
    await new Promise((r) => setTimeout(r, 600)); // the API allows 120 requests a minute
  }

  if (!state.testId) {
    const test = await api("POST", "/admin/tests", {
      titleUz: `${pack.subject.nameUz} — ${MARK}: ${pack.topicUz}`,
      titleRu: `${pack.subject.nameRu} — 189 практика: ${pack.topicRu}`,
      descriptionUz: `«${pack.topicUz}» mavzusi bo‘yicha ${n} ta savol.`,
      descriptionRu: `Тема «${pack.topicRu}», вопросов: ${n}. Вопросы на узбекском языке.`,
      practicePrice: 0,
      practiceDurationMins: n * 2,
      language: "UZ",
    });
    state.testId = test.id;
    write(stateFile, state);
  }
  const { blocks } = await api("PUT", `/admin/tests/${state.testId}/blocks`, {
    blocks: [
      {
        subjectId: pack.subject.id,
        orderIndex: 0,
        questionCount: n,
        pointsPerQuestion: POINTS,
      },
    ],
  });
  await api(
    "PUT",
    `/admin/tests/${state.testId}/blocks/${blocks[0].id}/questions`,
    { questionIds: pack.questions.map((q) => state.questions[q.id]) },
  );

  // Read it back: what the owner will see must equal the verified pack.
  const saved = await api("GET", `/admin/tests/${state.testId}`);
  const got = saved.blocks[0].questions.map(({ question: q }) => [
    q.text,
    LETTERS[q.options.findIndex((o) => o.isCorrect)],
  ]);
  const want = pack.questions.map((q) => [q.text.trim(), q.answer]);
  if (
    saved.publication !== "DRAFT" ||
    JSON.stringify(got) !== JSON.stringify(want)
  )
    fail(
      `test ${state.testId} does not match the verified pack: check it by hand`,
    );
  state.done = true;
  write(stateFile, state);
  console.log(`DRAFT ${state.testId}: ${saved.titleUz} (${n} questions)`);
}

async function publish(dir) {
  if (pipeline("tests").mode !== "auto")
    return console.log('mode is not "auto": the test stays a DRAFT');
  const pack = read(join(dir, "verified.json"));
  const state = read(join(dir, "uploaded.json"));
  if (pack.solvers?.length !== 2 || !state.done)
    fail("only a verified and fully uploaded test can be published");
  const test = await api("GET", `/admin/tests/${state.testId}`);
  if (test.publication !== "DRAFT")
    return console.log(`nothing to do: ${state.testId} is ${test.publication}`);
  if (test.practicePrice !== 0) fail("not a free test: the owner publishes it");
  const live = await api("POST", `/admin/tests/${state.testId}/publish`);
  if (live.publication !== "PUBLISHED") fail(`still ${live.publication}`);
  console.log(`PUBLISHED ${live.id}: ${live.titleUz}`);
}

const commands = { status, prepare, verify, upload, publish };
const arity = { status: 0, prepare: 1, verify: 3, upload: 1, publish: 1 };
if (!commands[cmd] || args.length !== arity[cmd])
  fail(
    "usage: status | prepare <pack> | verify <dir> <a> <b> | upload <dir> | publish <dir>",
  );
await commands[cmd](...args);
