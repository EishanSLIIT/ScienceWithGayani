"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import type { Grade } from "@/lib/classes";
import type { Topic } from "@/lib/curriculum";
import { freshAttempt, validAttempt, scoreFor, type Attempt } from "@/lib/progress";
import { icon } from "./icons";
import { useSite } from "./site";

type QuizProps = {
  grade: Grade;
  lesson: Topic;
  nextId?: string;
  record: (points: number) => void;
  bestScore?: number;
  sharing: boolean;
};

export function Quiz({ grade, lesson, nextId, record, bestScore, sharing }: QuizProps) {
  const { lang, t } = useSite();
  const box = useRef<HTMLElement>(null);
  const key = "gp:try:" + lesson.id + ":" + lesson.quiz.length;
  const [run, setRun] = useState<Attempt>(freshAttempt);
  const [status, setStatus] = useState<"ready" | "saving" | "failed">("ready");
  const quiz = lesson.quiz;
  const index = run.step;
  const total = quiz.length;
  const done = index === total;
  const current = quiz[index];
  const selected = run.answers[index];
  const answered = selected !== undefined;
  const points = scoreFor(quiz, run.answers);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (validAttempt(saved, quiz)) setRun(saved);
    } catch {}
  }, [key, quiz]);
  function store(next: Attempt) {
    setRun(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }
  function show(next: Attempt) {
    store(next);
    requestAnimationFrame(() => {
      const target =
        box.current?.querySelector<HTMLElement>(".advance,.result h2") ??
        box.current?.querySelector<HTMLElement>("h3");
      if (!target) return;
      target.focus({ preventScroll: true });
      const rect = target.getBoundingClientRect();
      if (rect.bottom > innerHeight - 16 || rect.top < 94)
        target.scrollIntoView({
          block: next.step < total && next.answers.length > next.step ? "end" : "center",
        });
    });
  }
  function advance() {
    if (index + 1 === total) record(points);
    show({ ...run, step: index + 1 });
  }
  async function share() {
    if (!done || run.shared || status === "saving") return;
    setStatus("saving");
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grade, lesson: lesson.id, score: points }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error("Save unavailable");
      store({ ...run, shared: true });
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <section ref={box} id="quiz" className="quiz" aria-label={t("පුහුණු ප්‍රශ්න", "Practice quiz")}>
      {done ? (
        <div className="result">
          <div className="score">
            {points}/{total}
          </div>
          <h2 tabIndex={-1}>
            {points === total ? t("විශිෂ්ටයි!", "Excellent work!") : t("පුහුණුව අවසන්!", "Quiz complete!")}
          </h2>
          <p>
            {t("මේ පාඩමේ ඔබේ හොඳම ලකුණු", "Your best score for this lesson")} ·{" "}
            {Math.max(bestScore ?? 0, points)}/{total}
          </p>
          <div className="buttons">
            <button
              className="btn outline retry"
              disabled={status === "saving"}
              onClick={() => {
                setStatus("ready");
                show(freshAttempt());
              }}
            >
              {icon("reset", 19)}
              {t("නැවත උත්සාහ කරන්න", "Try again")}
            </button>
            {nextId ? (
              <Link className="btn green" href={`/learn/${grade}/${nextId}`}>
                {icon("book")}
                {t("ඊළඟ පාඩම", "Next lesson")}
              </Link>
            ) : (
              <Link className="btn green" href={"/learn/" + grade}>
                {icon("grid")}
                {t("පාඩම් ලැයිස්තුව", "All topics")}
              </Link>
            )}
          </div>
          {sharing && (
            <div className="share" aria-live="polite">
              {run.shared ? (
                <b>
                  {icon("check")} {t("පන්තියේ ලකුණු එකතුවට එක් කළා.", "Added to the class totals.")}
                </b>
              ) : (
                <>
                  <p>
                    {t(
                      "කැමති නම් ශ්‍රේණිය, පාඩම සහ ලකුණු පමණක් ගුරුතුමියට යවන්න. ඔබේ නම හෝ පිළිතුරු යවන්නේ නැහැ.",
                      "You can share your grade, lesson and score with Gayani. Your name and answers stay off the report.",
                    )}
                  </p>
                  <button className="btn outline" disabled={status === "saving"} onClick={share}>
                    {status === "saving" ? t("යවමින්…", "Sending…") : t("ලකුණු යවන්න", "Share my score")}
                  </button>
                  {status === "failed" && (
                    <p role="alert">
                      {t(
                        "යැවීම තහවුරු කළ නොහැක. ඔබගේ ලකුණු මෙහි තිබෙනවා.",
                        "Could not confirm delivery. Your result is still available here.",
                      )}
                    </p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="quiz-head">
            <h2>
              {icon("learn", 23)}
              {t("පුහුණු ප්‍රශ්න", "Practice quiz")}
            </h2>
            <span>
              {index + 1} / {total}
            </span>
          </div>
          <div className="track">
            <i style={{ width: ((index + 1) * 100) / total + "%" }} />
          </div>
          <h3 tabIndex={-1}>{current.question[lang]}</h3>
          <div className="answers">
            {current.options.map((option, i) => {
              const good = answered && i === current.correct;
              const marked = i === selected;
              return (
                <button
                  className={"answer" + (good ? " good" : marked ? " wrong" : "")}
                  key={index + ":" + i}
                  disabled={answered}
                  onClick={() => show({ ...run, answers: [...run.answers, i] })}
                >
                  <span>{String.fromCharCode(65 + i)}</span>
                  {option[lang]}
                  {(good || marked) && icon(good ? "check" : "close", 21)}
                </button>
              );
            })}
          </div>
          {answered && (
            <>
              <div
                role="status"
                className={"feedback" + (selected === current.correct ? "" : " retry-hint")}
              >
                <b>
                  {selected === current.correct
                    ? t("හරිම හරි!", "Correct!")
                    : t("නිවැරදි පිළිතුර", "Correct answer") +
                      " · " +
                      current.options[current.correct][lang]}
                </b>
                <p>{current.explanation[lang]}</p>
              </div>
              <button className="btn green advance" onClick={advance}>
                {index < total - 1 ? t("ඊළඟ ප්‍රශ්නය", "Next question") : t("ලකුණු බලන්න", "See results")}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
