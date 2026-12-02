// DTM scoring, the same rule as the formula section: points per correct answer in each block.
export const BLOCKS = {
  mandatory: { questions: 10, points: 1.1 }, // each of the 3 mandatory subjects
  first: { questions: 30, points: 3.1 },
  second: { questions: 30, points: 2.1 },
} as const;

// Whole tenths, so 3 × 1.1 prints 3.3 and not 3.3000000000000003.
export const roundScore = (value: number) => Math.round(value * 10) / 10;

export const formatScore = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(1);
