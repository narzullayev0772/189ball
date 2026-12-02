// Shared by the social scripts: the owner's switches (automation/config.json) and the daily limit log.
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";

export const config = JSON.parse(
  readFileSync("automation/config.json", "utf8"),
);

// Stops the script when the owner paused everything or this pipeline.
export function pipeline(name) {
  const p = config.pipelines[name];
  if (config.paused || !p?.enabled) {
    console.log(`${name}: paused in automation/config.json, nothing sent`);
    process.exit(0);
  }
  return p;
}

const LOG = "automation/log";
const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: config.timezone });

export function sentToday(name) {
  const file = `${LOG}/${today()}.jsonl`;
  if (!existsSync(file)) return 0;
  return readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => l && JSON.parse(l).pipeline === name).length;
}

export function record(entry) {
  mkdirSync(LOG, { recursive: true });
  appendFileSync(
    `${LOG}/${today()}.jsonl`,
    JSON.stringify({ at: new Date().toISOString(), ...entry }) + "\n",
  );
}

export function need(name) {
  const v = process.env[name];
  if (!v) {
    console.error(
      `${name} is not set (a secret: GitHub Actions secret or the session's credentials)`,
    );
    process.exit(2);
  }
  return v;
}

export const args = process.argv.slice(2);
export const flag = (name) => args.includes(`--${name}`);
export const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
