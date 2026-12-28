"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { gradeName, type Grade, type Text, timetable, hours } from "@/lib/classes";
import type { Lesson } from "@/lib/lessons";
import { best, saveBest } from "@/lib/progress";
import { Register, useSite } from "./site";
import { icon } from "./icons";
import { Activity } from "./activity";
import { Quiz } from "./quiz";

type Props = {
  grade: Grade;
  list: { id: string; title: Text; count: number }[];
  courses: { grade: Grade; first: string }[];
  lesson: Lesson;
  sharing: boolean;
};

export function Classroom({ grade: g, courses, list, lesson, sharing }: Props) {
  const { lang, t } = useSite();
  const [scores, setScores] = useState<Record<string, number | undefined>>({});
  useEffect(() => {
    setScores(Object.fromEntries(list.map(({ id, count }) => [id, best(id, count)])));
  }, [list]);
  function finish(points: number) {
    const top = saveBest(lesson.id, points, lesson.quiz.length);
    setScores((s) => ({ ...s, [lesson.id]: top }));
  }
  const next = list[list.findIndex((l) => l.id === lesson.id) + 1];
  const join = <Register grade={g} label={t("පන්තියට එක්වන්න", "Join this class")} />;
  return (
    <div className={"school grade-" + g}>
      <div className="wrap class-head">
        <Link href="/#lessons">
          {icon("grid", 19)}
          {t("සියලු ශ්‍රේණි", "All grades")}
        </Link>
        <div className="grade-links">
          {courses.map(({ grade, first }) => (
            <Link
              key={grade}
              href={"/learn/" + grade + "/" + first}
              aria-current={g === grade ? "page" : undefined}
            >
              {gradeName(grade, lang)}
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap classroom">
        <aside>
          <h2>
            {icon("book", 24)}
            {gradeName(g, lang)} · {t("විද්‍යාව", "Science")}
          </h2>
          <nav className="unit-list" aria-label={t("පාඩම්", "Lessons")}>
            {list.map((item) => (
              <Link
                key={item.id}
                aria-current={item.id === lesson.id ? "page" : undefined}
                href={"/learn/" + g + "/" + item.id}
              >
                {item.title[lang]}
                {scores[item.id] !== undefined && (
                  <span title={t("හොඳම ලකුණු", "Best score")}>
                    {scores[item.id] === item.count && icon("check", 15)}
                    {scores[item.id]}/{item.count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="join-side">
            {icon("video")}
            {timetable[g].day[lang]} · Zoom<small>{hours[lang]}</small>
            {join}
          </div>
        </aside>
        <section className="lesson">
          <div className="lesson-title">
            <span>
              {icon("book", 20)} {lesson.title[lang]}
            </span>
            <h1>{lesson.heading[lang]}</h1>
            <p>{lesson.intro[lang]}</p>
          </div>
          <Activity lesson={lesson} />
          <div className="task">
            {icon("bulb", 25)}
            <div>
              <b>{t("ඔබේ වාරය", "Your turn")}</b>
              <p>{lesson.task[lang]}</p>
            </div>
          </div>
          <Quiz
            grade={g}
            lesson={lesson}
            nextId={next?.id}
            record={finish}
            bestScore={scores[lesson.id]}
            sharing={sharing}
          />
          <div className="join-bottom">{join}</div>
        </section>
      </div>
    </div>
  );
}
