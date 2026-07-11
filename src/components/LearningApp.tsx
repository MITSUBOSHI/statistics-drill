"use client";

import { useMemo, useState } from "react";

const units = [
  { icon: "◫", title: "データを要約する", desc: "代表値・散布度・相関", lessons: 8, level: "2級", color: "blue" },
  { icon: "∿", title: "確率をとらえる", desc: "条件付き確率・確率変数", lessons: 10, level: "2級", color: "yellow" },
  { icon: "⌁", title: "分布と標本", desc: "主要な分布・標本分布", lessons: 12, level: "2級", color: "purple" },
  { icon: "±", title: "推定する", desc: "点推定・区間推定・尤度", lessons: 10, level: "2級〜準1級", color: "green" },
  { icon: "≠", title: "仮説を検定する", desc: "p値・検出力・各種検定", lessons: 14, level: "2級〜準1級", color: "red" },
  { icon: "↗", title: "関係をモデル化する", desc: "回帰・分散分析・GLM", lessons: 13, level: "準1級", color: "orange" },
];

const quiz = {
  question: "標本サイズを大きくすると、標本平均の分布はどう変化する？",
  options: ["平均は変わらず、ばらつきが小さくなる", "平均もばらつきも大きくなる", "平均が0に近づく", "分布の形は必ず一様になる"],
  answer: 0,
};

function BellCurve({ spread }: { spread: number }) {
  const points = Array.from({ length: 41 }, (_, i) => {
    const x = (i - 20) / 5;
    const y = Math.exp(-(x * x) / (2 * spread * spread));
    return `${(i / 40) * 320},${112 - y * 92}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 320 125" role="img" aria-label="標本平均の分布">
      <line x1="8" y1="112" x2="312" y2="112" className="axis" />
      <line x1="160" y1="8" x2="160" y2="116" className="mean-line" />
      <polyline points={points} className="curve" />
      <text x="153" y="123" className="chart-label">μ</text>
    </svg>
  );
}

export default function LearningApp() {
  const [sampleSize, setSampleSize] = useState(10);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [started, setStarted] = useState(false);
  const spread = useMemo(() => Math.max(0.38, 1.75 / Math.sqrt(sampleSize / 5)), [sampleSize]);

  const scrollToLearn = () => document.getElementById("learn")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <nav className="nav shell" aria-label="メインナビゲーション">
        <a className="brand" href="#top" aria-label="統計のアトリエ ホーム"><span className="brand-mark">σ</span><span>統計のアトリエ</span></a>
        <div className="nav-links"><a href="#learn">学習する</a><a href="#concept">コンセプト</a><a href="#roadmap">ロードマップ</a></div>
        <button className="nav-button" onClick={scrollToLearn}>学習をはじめる</button>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span>●</span> STATISTICS, MADE INTUITIVE</div>
        <h1>統計は、公式ではなく<br /><em>「ものの見方」</em>だ。</h1>
        <p className="hero-copy">図を見て、手を動かして、数式の意味をつかむ。<br />統計検定2級から準1級までの、本質がわかる学習体験。</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => { setStarted(true); scrollToLearn(); }}>最初のレッスンへ <span>→</span></button>
          <a className="text-link" href="#concept">どんな教材？ <span>↓</span></a>
        </div>
        {started && <p className="welcome" role="status">準備完了。まずは「データを要約する」から始めましょう。</p>}
        <div className="stat-row">
          <div><strong>67</strong><span>レッスン</span></div><div><strong>120+</strong><span>確認問題</span></div><div><strong>6</strong><span>学習ユニット</span></div>
        </div>
      </section>

      <section className="concept-section" id="concept">
        <div className="shell concept-grid">
          <div className="section-intro"><span className="section-number">01 — CORE CONCEPT</span><h2>平均の「ばらつき」を<br />目で見て理解する。</h2><p>同じ母集団から何度も標本を取り出すと、標本平均は毎回少しずつ変わります。でも、標本サイズを増やすと何が起こるでしょう？</p><div className="formula">SE( x̄ ) = <span>σ</span> / √n</div></div>
          <div className="lab-card">
            <div className="lab-head"><span>INTERACTIVE LAB</span><span className="live-dot">● LIVE</span></div>
            <h3>標本平均の標本分布</h3>
            <BellCurve spread={spread} />
            <div className="range-label"><label htmlFor="sample">標本サイズ n</label><strong>{sampleSize}</strong></div>
            <input id="sample" type="range" min="5" max="100" step="5" value={sampleSize} onChange={(e) => setSampleSize(Number(e.target.value))} />
            <div className="range-scale"><span>5</span><span>100</span></div>
            <p className="insight"><span>↳</span> n が大きいほど標準誤差は小さくなり、標本平均は母平均 μ の近くに集まります。</p>
          </div>
        </div>
      </section>

      <section className="units shell" id="learn">
        <div className="section-title"><div><span className="section-number">02 — CURRICULUM</span><h2>理解を積み上げる、6つのユニット。</h2></div><p>順番に進めれば、基礎から応用まで<br />ひとつのストーリーとしてつながります。</p></div>
        <div className="unit-grid">
          {units.map((unit, i) => <article className={`unit-card ${unit.color}`} key={unit.title}><div className="unit-top"><span className="unit-index">0{i + 1}</span><span className="level">{unit.level}</span></div><div className="unit-icon">{unit.icon}</div><h3>{unit.title}</h3><p>{unit.desc}</p><div className="unit-bottom"><span>{unit.lessons} LESSONS</span><button aria-label={`${unit.title}を開く`} onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}>→</button></div></article>)}
        </div>
      </section>

      <section className="quiz-section" id="quiz">
        <div className="shell quiz-wrap">
          <div className="quiz-copy"><span className="section-number light">03 — CHECK YOUR UNDERSTANDING</span><h2>「わかったつもり」を、<br />その場で確かめる。</h2><p>答えだけでなく、なぜそうなるのかまで解説。間違いは、理解を深めるためのヒントです。</p></div>
          <div className="quiz-card"><span className="question-count">QUESTION 01 / 05</span><h3>{quiz.question}</h3><div className="options">{quiz.options.map((option, i) => <button key={option} onClick={() => { setSelected(i); setChecked(false); }} className={checked ? (i === quiz.answer ? "correct" : selected === i ? "wrong" : "") : selected === i ? "selected" : ""}><span>{String.fromCharCode(65 + i)}</span>{option}</button>)}</div><button className="check" disabled={selected === null} onClick={() => setChecked(true)}>答えを確認する</button>{checked && <div className={selected === quiz.answer ? "feedback success" : "feedback"}><strong>{selected === quiz.answer ? "正解！" : "もう一度考えてみよう"}</strong><p>標本平均の期待値は μ のまま、標準誤差は σ/√n なので n が増えるほど小さくなります。</p></div>}</div>
        </div>
      </section>

      <section className="roadmap shell" id="roadmap"><span className="section-number">LEARNING PATH</span><h2>今日の「なぜ？」を、<br />明日の「わかった！」へ。</h2><p>小さなレッスンを積み重ねて、自分のペースで理解を深めよう。</p><button className="primary" onClick={scrollToLearn}>無料ではじめる <span>→</span></button></section>
      <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">σ</span><span>統計のアトリエ</span></a><p>統計を、もっと身近な思考の道具に。</p><span>© 2026 Statistics Atelier</span></footer>
    </main>
  );
}
