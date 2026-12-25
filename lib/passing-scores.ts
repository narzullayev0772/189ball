// Shape of public/data/passing-scores.json (written by scripts/content/passing-scores.mjs).
export type PassingScores = {
  year: number;
  universities: string[];
  programmes: [code: string, name: string][];
  rows: Row[];
};

// Indexes point into the lists above and into `forms` / `languages` in the dictionary. A score of 0 = no such places.
export type Row = [
  university: number,
  programme: number,
  form: number,
  language: number,
  grantPlaces: number,
  contractPlaces: number,
  grant: number,
  contract: number,
];

export const PASSING_SCORES_URL = "/data/passing-scores.json";
export const MIN_CONTRACT = 56.7;
export const MAX_SCORE = 189;

export const reachesGrant = (row: Row, score: number) =>
  row[6] > 0 && score >= row[6];
export const reachesContract = (row: Row, score: number) =>
  row[7] > 0 && score >= row[7];
