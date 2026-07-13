"use client";

import { useState, type KeyboardEvent } from "react";
import { quiz } from "@/data/content";

export default function QuizSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const chooseOption = (index: number) => {
    setSelected(index);
    setChecked(false);
  };

  const moveOption = (index: number, direction: number) => {
    const next = (index + direction + quiz.options.length) % quiz.options.length;
    chooseOption(next);
    document.getElementById(`option-${next}`)?.focus();
  };

  const handleOptionKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      moveOption(index, 1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveOption(index, -1);
    }
  };

  const optionTabIndex = (index: number) => {
    if (selected === null) return index === 0 ? 0 : -1;
    return selected === index ? 0 : -1;
  };

  const optionClassName = (index: number) => {
    if (checked) return index === quiz.answerIndex ? "correct" : selected === index ? "wrong" : "";
    return selected === index ? "selected" : "";
  };

  return (
    <section className="quiz-section" id="quiz">
      <div className="shell quiz-wrap">
        <div className="quiz-copy">
          <span className="section-number light">03 — CHECK YOUR UNDERSTANDING</span>
          <h2>「わかったつもり」を、<br />その場で確かめる。</h2>
          <p>答えだけでなく、なぜそうなるのかまで解説。間違いは、理解を深めるためのヒントです。</p>
        </div>
        <div className="quiz-card">
          <span className="question-count">CHECK 01 — 標本平均と標準誤差</span>
          <h3 id="quiz-question">{quiz.question}</h3>
          <div className="options" role="radiogroup" aria-labelledby="quiz-question">
            {quiz.options.map((option, i) => (
              <button
                id={`option-${i}`}
                type="button"
                role="radio"
                aria-checked={selected === i}
                tabIndex={optionTabIndex(i)}
                key={option}
                onClick={() => chooseOption(i)}
                onKeyDown={(event) => handleOptionKeyDown(i, event)}
                className={optionClassName(i)}
              >
                <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                {option}
                {checked && i === quiz.answerIndex && <span className="sr-only"> 正解</span>}
                {checked && selected === i && i !== quiz.answerIndex && <span className="sr-only"> 不正解</span>}
              </button>
            ))}
          </div>
          <button className="check" disabled={selected === null} onClick={() => setChecked(true)}>答えを確認する</button>
          {checked && (
            <div role="status" aria-live="polite" className={selected === quiz.answerIndex ? "feedback success" : "feedback"}>
              <strong>{selected === quiz.answerIndex ? "正解！" : "もう一度考えてみよう"}</strong>
              <p>{quiz.explanation}</p>
              <div className="term-guide">
                <strong>用語の解説</strong>
                <dl>
                  {quiz.terms.map(({ term, definition }) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{definition}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
