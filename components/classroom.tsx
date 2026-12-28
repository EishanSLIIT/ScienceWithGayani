"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gradeName, type Grade, timetable, hours } from "@/lib/classes";
import type { Topic, TopicLink } from "@/lib/curriculum";
import { saveBest } from "@/lib/progress";
import { Register, useSite } from "./site";
import { icon } from "./icons";
import { Activity } from "./activity";
import { Quiz } from "./quiz";
import { GradeNav, References, useScores } from "./topic-directory";

type Props = {
  grade: Grade;
  list: TopicLink[];
  lesson: Topic;
  sharing: boolean;
};

export function Classroom({ grade: g, list, lesson, sharing }: Props) {
  const { lang, t } = useSite();
  const { scores, setScores } = useScores(list);
  const links = useRef<HTMLElement>(null);
  const router = useRouter();
  const active = lesson.number;
  const activity = lesson.activity;
  useEffect(() => {
    const nav = links.current;
    const row = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    // Keep the selected lesson visible without scrolling the page.
    if (nav && row)
      nav.scrollTop = Math.max(0, row.offsetTop - (nav.clientHeight - row.offsetHeight) / 2);
  }, [lesson.id, lang]);

  function finish(points: number) {
    const top = saveBest(lesson.id, points, lesson.quiz.length);
    setScores((s) => ({ ...s, [lesson.id]: top }));
  }
  const next = list[active];
  const previous = list[active - 2];
  const join = <Register grade={g} label={t("පන්තියට එක්වන්න", "Join this class")} />;
  return (
    <div className={"school grade-" + g}>
      <GradeNav grade={g} inLesson />
      <div className="wrap classroom">
        <aside>
          <h2>
            {icon("book", 24)}
            {gradeName(g, lang)} · {t("විද්‍යාව", "Science")}
          </h2>
          <nav className="unit-list" ref={links} aria-label={t("පාඩම්", "Lessons")}>
            {list.map((item) => (
              <Link
                key={item.id}
                aria-current={item.id === lesson.id ? "page" : undefined}
                href={"/learn/" + g + "/" + item.id}
                prefetch={false}
              >
                <small>{String(item.number).padStart(2, "0")}</small>
                <strong>{item.title[lang]}</strong>
                {scores[item.id] !== undefined && (
                  <span title={t("හොඳම ලකුණු", "Best score")}>
                    {scores[item.id]}/{item.count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <label className="compact-list">
            {icon("book", 20)}
            <select
              aria-label={t("පාඩමක් තෝරන්න", "Choose a topic")}
              value={lesson.id}
              onChange={(e) => router.push("/learn/" + g + "/" + e.target.value)}
            >
              {list.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.number}. {item.title[lang]}
                  {scores[item.id] !== undefined ? " · " + scores[item.id] + "/" + item.count : ""}
                </option>
              ))}
            </select>
          </label>
          <div className="join-side">
            {icon("video")}
            {timetable[g].day[lang]} · Zoom<small>{hours[lang]}</small>
            {join}
          </div>
        </aside>
        <article className="lesson">
          <div className="lesson-title">
            <div className="lesson-tools">
              <span>
                {icon("book", 20)}
                {t("පාඩම", "Topic")} {active} / {list.length}
              </span>
              <a href="#quiz">
                {icon("learn", 18)} {t("ප්‍රශ්නවලට යන්න", "Go to quiz")}
              </a>
            </div>
            <h1>{lesson.title[lang]}</h1>
            <p className="wonder">{lesson.hook[lang]}</p>
          </div>
          <section className="summary" aria-labelledby="notes-title">
            <h2 id="notes-title">
              {icon("bulb", 23)}
              {t("කෙටි සටහන්", "Short notes")}
            </h2>
            <ul>
              {lesson.summary.map((line, i) => (
                <li key={i}>{line[lang]}</li>
              ))}
            </ul>
          </section>
          {activity && (
            <>
              <div className="focus-example">
                <h2>{activity.heading[lang]}</h2>
                <p>{activity.intro[lang]}</p>
              </div>
              <Activity lesson={activity} />
              <div className="task">
                {icon("bulb", 25)}
                <div>
                  <b>{t("ඔබේ වාරය", "Your turn")}</b>
                  <p>{activity.task[lang]}</p>
                </div>
              </div>
            </>
          )}
          <Quiz
            key={lesson.id}
            grade={g}
            lesson={lesson}
            nextId={next?.id}
            record={finish}
            bestScore={scores[lesson.id]}
            sharing={sharing}
          />
          <nav className="neighbours" aria-label={t("පාඩම් අතර යන්න", "Browse topics")}>
            {previous && (
              <Link href={"/learn/" + g + "/" + previous.id}>
                <span>{t("පෙර පාඩම", "Previous")}</span>
                {previous.title[lang]}
              </Link>
            )}
            {next ? (
              <Link href={"/learn/" + g + "/" + next.id}>
                <span>{t("ඊළඟ පාඩම", "Next")}</span>
                {next.title[lang]}
              </Link>
            ) : (
              <Link href={"/learn/" + g}>
                <span>
                  {t("පාඩම් ලැයිස්තුව", "All topics")} {icon("grid", 17)}
                </span>
                {gradeName(g, lang)}
              </Link>
            )}
          </nav>
          <References grade={g} competency={lesson.competency} topic={lesson.id} />
          <div className="join-bottom">{join}</div>
        </article>
      </div>
    </div>
  );
}
