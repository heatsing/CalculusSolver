export type NumericState = {
  angle?: "DEG" | "RAD" | "GRAD";
  ans?: number;
  m?: number;
  registers?: Record<string, number>;
  x?: number;
  y?: number;
};
export function compile(
  source: string,
  variables?: string[],
): (state?: NumericState) => number;
export function integral(
  fn: (x: number) => number,
  lower: number,
  upper: number,
): number;
export function format(value: number): string;
