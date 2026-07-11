import { normalDensity, POPULATION_MEAN, SAMPLE_SIZE, standardErrorOf } from "@/lib/statistics";

const X_RANGE = { min: 40, max: 60 } as const;
const PLOT = { left: 8, right: 312, baseline: 108, height: 92 } as const;
const POINT_COUNT = 81;

type BellCurveProps = {
  sampleSize: number;
  standardError: number;
};

export default function BellCurve({ sampleSize, standardError }: BellCurveProps) {
  const maxDensity = normalDensity(POPULATION_MEAN, POPULATION_MEAN, standardErrorOf(SAMPLE_SIZE.max));
  const valueStep = (X_RANGE.max - X_RANGE.min) / (POINT_COUNT - 1);
  const points = Array.from({ length: POINT_COUNT }, (_, i) => {
    const value = X_RANGE.min + i * valueStep;
    const density = normalDensity(value, POPULATION_MEAN, standardError);
    const x = PLOT.left + (i / (POINT_COUNT - 1)) * (PLOT.right - PLOT.left);
    const y = PLOT.baseline - (density / maxDensity) * PLOT.height;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 320 130" role="img" aria-labelledby="curve-title curve-desc">
      <title id="curve-title">正規母集団における標本平均の確率密度</title>
      <desc id="curve-desc">
        標本サイズ {sampleSize}、母平均50、母標準偏差10、標準誤差 {standardError.toFixed(2)}。完全な密度曲線の面積は1で、表示範囲外にも裾があります。
      </desc>
      <line x1={PLOT.left} y1={PLOT.baseline} x2={PLOT.right} y2={PLOT.baseline} className="axis" />
      <line x1="160" y1="8" x2="160" y2="112" className="mean-line" />
      <polyline points={points} className="curve" />
      <text x="4" y="124" className="chart-label">40</text>
      <text x="151" y="124" className="chart-label">μ=50</text>
      <text x="297" y="124" className="chart-label">60</text>
    </svg>
  );
}
