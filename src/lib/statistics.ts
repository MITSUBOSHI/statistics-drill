export const POPULATION_MEAN = 50;
export const POPULATION_SD = 10;

export const SAMPLE_SIZE = { min: 5, max: 100, step: 5, initial: 10 } as const;

export function standardErrorOf(sampleSize: number): number {
  return POPULATION_SD / Math.sqrt(sampleSize);
}

export function normalDensity(x: number, mean: number, sd: number): number {
  return Math.exp(-((x - mean) ** 2) / (2 * sd ** 2)) / (sd * Math.sqrt(2 * Math.PI));
}
