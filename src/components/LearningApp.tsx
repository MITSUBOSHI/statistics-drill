"use client";

import { useState } from "react";
import SamplingLab from "@/components/SamplingLab";
import LessonBrowser from "@/components/LessonBrowser";
import { roadmapSteps } from "@/data/content";
import { curriculum, lessonCount, questionCount } from "@/data/curriculum";

const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function LearningApp() {
  const [started, setStarted] = useState(false);

  return (
    <main>
      <nav className="nav shell" aria-label="メインナビゲーション">
        <a className="brand" href="#top" aria-label="統計のアトリエ ホーム"><span className="brand-mark">σ</span><span>統計のアトリエ</span></a>
        <div className="nav-links"><a href="#learn">学習する</a><a href="#concept">コンセプト</a><a href="#roadmap">ロードマップ</a></div>
        <button className="nav-button" onClick={() => scrollToSection("learn")}>学習をはじめる</button>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span>●</span> STATISTICS, MADE INTUITIVE</div>
        <h1>統計は、公式ではなく<br /><em>「ものの見方」</em>だ。</h1>
        <p className="hero-copy">図を見て、手を動かして、数式の意味と成立条件をつかむ。<br />統計検定2級の基礎から準1級への橋渡しまで、30レッスンを公開中。</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => { setStarted(true); scrollToSection("learn"); }}>最初のレッスンへ <span>→</span></button>
          <a className="text-link" href="#concept">どんな教材？ <span>↓</span></a>
        </div>
        {started && <p className="welcome" role="status">準備完了。「データを要約する」から順に進めましょう。</p>}
        <div className="stat-row">
          <div><strong>{lessonCount}</strong><span>レッスン</span></div><div><strong>{questionCount}</strong><span>確認問題</span></div><div><strong>{curriculum.length}</strong><span>学習ユニット</span></div>
        </div>
      </section>

      <section className="concept-section" id="concept">
        <div className="shell concept-grid">
          <div className="section-intro">
            <span className="section-number">01 — CORE CONCEPT</span>
            <h2>平均の「ばらつき」を<br />目で見て理解する。</h2>
            <p>母平均 μ、母標準偏差 σ の母集団から、独立に同じ分布に従う標本を取るとします。標本平均は標本ごとに変わりますが、その期待値は μ、標準誤差は次式です。</p>
            <div className="formula" aria-label="標本平均の標準誤差は、母標準偏差シグマを標本サイズnの平方根で割った値">SE( x̄ ) = <span>σ</span> / √n</div>
            <p className="caveat"><strong>前提：</strong>独立・同一分布で有限分散をもつ標本。有限母集団からの非復元抽出では有限母集団修正が必要です。</p>
          </div>
          <SamplingLab />
        </div>
      </section>

      <section className="units shell" id="learn">
        <div className="section-title">
          <div><span className="section-number">02 — CURRICULUM</span><h2>理解を積み上げる、6つのユニット。</h2></div>
          <p>順番に進めれば、基礎から応用まで<br />ひとつのストーリーとしてつながります。</p>
        </div>
        <div className="unit-grid">
          {curriculum.map((unit, i) => (
            <article className={`unit-card ${unit.color}`} key={unit.title}>
              <div className="unit-top"><span className="unit-index">0{i + 1}</span><span className="level">{unit.level}</span></div>
              <div className="unit-icon">{unit.icon}</div>
              <h3>{unit.title}</h3>
              <p>{unit.desc}</p>
              <div className="unit-bottom">
                <span>{unit.lessons.length} LESSONS</span>
                <button aria-label={`${unit.title}のレッスン一覧へ進む`} onClick={() => { document.getElementById(`unit-tab-${i}`)?.click(); scrollToSection("lesson-browser"); }}>→</button>
              </div>
            </article>
          ))}
        </div>
        <LessonBrowser units={curriculum} />
      </section>

      <section className="roadmap shell" id="roadmap">
        <span className="section-number">LEARNING PATH</span>
        <h2>2級の基礎から、準1級の応用へ。</h2>
        <p className="roadmap-lead">各段階の前提と到達目標を確認しながら、30レッスンを順番に進められます。</p>
        <ol className="path">
          {roadmapSteps.map((step) => (
            <li key={step.title} className={step.current ? "current" : undefined}>
              <strong>{step.title}</strong>
              <span>{step.desc}</span>
            </li>
          ))}
        </ol>
        <button className="primary" onClick={() => scrollToSection("lesson-browser")}>レッスンを選ぶ <span>→</span></button>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#top"><span className="brand-mark">σ</span><span>統計のアトリエ</span></a>
        <p>統計を、もっと身近な思考の道具に。</p>
        <span>© 2026 Statistics Atelier</span>
      </footer>
    </main>
  );
}
