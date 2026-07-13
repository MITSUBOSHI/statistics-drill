"use client";

import { useState, type KeyboardEvent } from "react";
import type { Unit } from "@/data/curriculum";

type LessonBrowserProps = {
  units: Unit[];
  initialUnit?: number;
};

const padIndex = (value: number) => String(value).padStart(2, "0");

export default function LessonBrowser({ units, initialUnit = 0 }: LessonBrowserProps) {
  const [unitIndex, setUnitIndex] = useState(initialUnit);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const unit = units[unitIndex];
  const lesson = unit.lessons[lessonIndex];

  const chooseUnit = (index: number) => {
    setUnitIndex(index);
    setLessonIndex(0);
    setAnswer(null);
    setChecked(false);
  };

  const chooseLesson = (index: number) => {
    setLessonIndex(index);
    setAnswer(null);
    setChecked(false);
  };

  const chooseAnswer = (index: number) => {
    setAnswer(index);
    setChecked(false);
  };

  const moveAnswer = (index: number, direction: number) => {
    const next = (index + direction + lesson.options.length) % lesson.options.length;
    chooseAnswer(next);
    document.getElementById(`lesson-option-${next}`)?.focus();
  };

  const handleOptionKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      moveAnswer(index, 1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveAnswer(index, -1);
    }
  };

  const optionTabIndex = (index: number) => {
    if (answer === null) return index === 0 ? 0 : -1;
    return answer === index ? 0 : -1;
  };

  const optionClassName = (index: number) => {
    if (checked) return index === lesson.answer ? "correct" : answer === index ? "wrong" : "";
    return answer === index ? "selected" : "";
  };

  return (
    <div className="course-browser" id="lesson-browser">
      <div className="course-tabs" role="tablist" aria-label="学習ユニット">
        {units.map((item, i) => (
          <button
            id={`unit-tab-${i}`}
            role="tab"
            aria-selected={i === unitIndex}
            key={item.title}
            className={i === unitIndex ? "active" : ""}
            onClick={() => chooseUnit(i)}
          >
            <span>{item.icon}</span>
            {item.title}
          </button>
        ))}
      </div>
      <div className="course-body">
        <aside className="lesson-nav" aria-label={`${unit.title}のレッスン`}>
          <span className="browser-label">UNIT {padIndex(unitIndex + 1)}</span>
          <h3>{unit.title}</h3>
          {unit.lessons.map((item, i) => (
            <button
              key={item.title}
              className={i === lessonIndex ? "active" : ""}
              aria-current={i === lessonIndex ? "page" : undefined}
              onClick={() => chooseLesson(i)}
            >
              <span>{padIndex(i + 1)}</span>
              {item.title}
            </button>
          ))}
        </aside>
        <article className="lesson-content">
          <div className="lesson-meta">
            <span>{lesson.level}</span>
            <span>LESSON {lessonIndex + 1} / {unit.lessons.length}</span>
          </div>
          <h3>{lesson.title}</h3>
          <p className="concept-copy">{lesson.concept}</p>
          <div className="lesson-formula">{lesson.formula}</div>
          <p className="lesson-caution"><strong>注意：</strong>{lesson.caution}</p>
          <div className="lesson-quiz">
            <span className="browser-label">CHECK YOUR UNDERSTANDING</span>
            <h4 id="lesson-question">{lesson.question}</h4>
            <div className="lesson-options" role="radiogroup" aria-labelledby="lesson-question">
              {lesson.options.map((option, i) => (
                <button
                  id={`lesson-option-${i}`}
                  key={option}
                  role="radio"
                  aria-checked={answer === i}
                  tabIndex={optionTabIndex(i)}
                  className={optionClassName(i)}
                  onClick={() => chooseAnswer(i)}
                  onKeyDown={(event) => handleOptionKeyDown(i, event)}
                >
                  <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                  {option}
                </button>
              ))}
            </div>
            <button className="lesson-check" disabled={answer === null} onClick={() => setChecked(true)}>
              答えと解説を確認
            </button>
            {checked && (
              <div
                className={answer === lesson.answer ? "lesson-feedback success" : "lesson-feedback"}
                role="status"
                aria-live="polite"
              >
                <strong>{answer === lesson.answer ? "正解です" : "答えを見直しましょう"}</strong>
                <p>{lesson.explanation}</p>
                <div className="term-guide">
                  <strong>用語の解説</strong>
                  <dl>
                    {lesson.terms.map(({ term, definition }) => (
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
          <div className="lesson-pager">
            <button disabled={lessonIndex === 0} onClick={() => chooseLesson(lessonIndex - 1)}>
              ← 前へ
            </button>
            <button disabled={lessonIndex === unit.lessons.length - 1} onClick={() => chooseLesson(lessonIndex + 1)}>
              次へ →
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
