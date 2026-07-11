"use client";

import { useMemo, useState } from "react";
import BellCurve from "@/components/BellCurve";
import { SAMPLE_SIZE, standardErrorOf } from "@/lib/statistics";

export default function SamplingLab() {
  const [sampleSize, setSampleSize] = useState<number>(SAMPLE_SIZE.initial);
  const standardError = useMemo(() => standardErrorOf(sampleSize), [sampleSize]);

  return (
    <div className="lab-card">
      <div className="lab-head">
        <span>INTERACTIVE DENSITY</span>
        <span className="live-dot">● 正規母集団</span>
      </div>
      <h3>標本平均の標本分布</h3>
      <p className="lab-assumption">母平均 μ=50、母標準偏差 σ=10 の正規母集団から独立に抽出</p>
      <BellCurve sampleSize={sampleSize} standardError={standardError} />
      <div className="range-label">
        <label htmlFor="sample">標本サイズ n</label>
        <output htmlFor="sample" aria-live="polite">
          <strong>{sampleSize}</strong>（SE = {standardError.toFixed(2)}）
        </output>
      </div>
      <input
        id="sample"
        type="range"
        min={SAMPLE_SIZE.min}
        max={SAMPLE_SIZE.max}
        step={SAMPLE_SIZE.step}
        value={sampleSize}
        onChange={(e) => setSampleSize(Number(e.target.value))}
        aria-describedby="sample-insight"
      />
      <div className="range-scale">
        <span>{SAMPLE_SIZE.min}</span>
        <span>{SAMPLE_SIZE.max}</span>
      </div>
      <p className="insight" id="sample-insight">
        <span>↳</span> n が大きいほど標準誤差は小さくなり、確率密度は μ の近くに集中します。正規母集団なので、どの n でも標本平均は正規分布です。
      </p>
    </div>
  );
}
