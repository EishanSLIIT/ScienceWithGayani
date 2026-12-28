"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { grades, gradeName, type Grade } from "@/lib/classes";
import type { TopicLink, TopicPreview } from "@/lib/curriculum";
import { best } from "@/lib/progress";
import { Register, useSite } from "./site";
import { icon } from "./icons";

export function useScores(list: TopicLink[]) {
  const [scores, setScores] = useState<Record<string, number | undefined>>({});
  useEffect(() => {
    const refresh = () =>
      setScores(Object.fromEntries(list.map((item) => [item.id, best(item.id, item.count)])));
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [list]);
  return { scores, setScores };
}

export function GradeNav({ grade, inLesson = false }: { grade: Grade; inLesson?: boolean }) {
  const { lang, t } = useSite();
  return (
    <div className="wrap class-head">
      <Link href={inLesson ? "/learn/" + grade : "/#lessons"}>
        {icon("grid", 19)}
        {inLesson ? t("පාඩම් ලැයිස්තුව", "All topics") : t("සියලු ශ්‍රේණි", "All grades")}
      </Link>
      <nav className="grade-links" aria-label={t("ශ්‍රේණි", "Grades")}>
        {grades.map((g) => (
          <Link
            key={g}
            href={"/learn/" + g}
            aria-current={grade === g ? (inLesson ? "true" : "page") : undefined}
          >
            {gradeName(g, lang)}
          </Link>
        ))}
      </nav>
    </div>
  );
}

const references = {
  7: { si: 349, en: 454, guide: "e7tim169.pdf" },
  8: { si: 351, en: 532, guide: "eGr08TG%20Science.pdf" },
  9: { si: 347, en: 819, guide: "eGr09TG%20Science.pdf" },
};
export function References({
  grade,
  competency,
  topic,
}: {
  grade: Grade;
  competency?: string;
  topic?: string;
}) {
  const { lang, t } = useSite();
  const r = references[grade];
  return (
    <div className="references">
      <a
        href={"https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=" + r[lang]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("පෙළපොත · ඊ-තක්සලාව", "Textbook · e‑Thaksalawa")}
      </a>
      <a href={"https://nie.lk/pdffiles/tg/" + r.guide} target="_blank" rel="noopener noreferrer">
        {t("ගුරු මාර්ගෝපදේශය · NIE", "NIE teacher’s guide")}
        {competency && " · " + competency}
      </a>
      {topic === "lightning" && (
        <a
          href="https://www.weather.gov/safety/lightning-tips"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("අකුණුවලින් ආරක්ෂාව", "Lightning safety")}
        </a>
      )}
      {topic === "earth-hazards" && (
        <a
          href="https://www.noaa.gov/education/resource-collections/ocean-coasts/tsunamis"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("සුනාමි ආරක්ෂාව", "Tsunami safety")}
        </a>
      )}
    </div>
  );
}
export function TopicDirectory({ grade, items }: { grade: Grade; items: TopicPreview[] }) {
  const { lang, t } = useSite();
  const [query, setQuery] = useState("");
  const { scores } = useScores(items);
  const attempts = items.filter((l) => scores[l.id] !== undefined).length;
  const normalize = (s: string) =>
    s
      .normalize("NFC")
      .replace(/[\u200c\u200d]/g, "")
      .toLowerCase()
      .trim();
  const term = normalize(query);
  const visible = items.filter(
    (l) =>
      !term ||
      Number(term) === l.number ||
      [l.title.si, l.title.en, l.hook.si, l.hook.en].some((s) => normalize(s).includes(term)),
  );
  const total = items.reduce((n, l) => n + l.count, 0);
  const prompt = t("පාඩමේ නම හෝ අංකය සොයන්න", "Search by topic or number");
  return (
    <div className={"school directory grade-" + grade}>
      <GradeNav grade={grade} />
      <div className="wrap">
        <section className="directory-head">
          <div>
            <div className="dir-kicker">
              {icon("book", 19)}
              {gradeName(grade, lang)} · {t("විද්‍යාව", "Science")}
            </div>
            <h1>{t("පාඩම් ලැයිස්තුව", "Science topics")}</h1>
            <p>
              {t(
                "පාඩම් " + items.length + "ක් සහ බහුවරණ ප්‍රශ්න " + total + "ක්",
                items.length + " topics and " + total + " multiple-choice questions",
              )}
            </p>
            <div className="dir-progress">
              <progress
                aria-label={t("අවසන් කළ ප්‍රශ්න කට්ටල", "Quizzes completed")}
                value={attempts}
                max={items.length}
              />
              <span>
                {t("අවසන් කළ ප්‍රශ්න කට්ටල", "Quizzes completed")} · {attempts}/{items.length}
              </span>
            </div>
          </div>
          <div className="directory-illustration" aria-hidden="true" />
        </section>
        <div className="tools">
          <div className="find-topic">
            {icon("search", 21)}
            <input
              type="text"
              inputMode="search"
              aria-label={prompt}
              placeholder={prompt}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button aria-label={t("සෙවීම මකන්න", "Clear search")} onClick={() => setQuery("")}>
                {icon("close", 18)}
              </button>
            )}
          </div>
          <div className="list-meta" role="status">
            {term
              ? t(
                  "සෙවුම් ප්‍රතිඵල " + visible.length,
                  visible.length + (visible.length === 1 ? " match" : " matches"),
                )
              : t("පෙළපොතේ අනුපිළිවෙළට", "In textbook order")}
          </div>
        </div>
        {visible.length === 0 && (
          <div className="topic-empty">
            <p>
              {t(
                "ගැළපෙන පාඩමක් නැහැ. නමක් හෝ අංකයක් යොදා බලන්න.",
                "No matching topic. Try a different word or a chapter number.",
              )}
            </p>
            <button className="btn outline" onClick={() => setQuery("")}>
              {t("සියලු පාඩම් බලන්න", "Show all topics")}
            </button>
          </div>
        )}
        <ol className="topic-grid">
          {visible.map((item) => {
            const score = scores[item.id];
            return (
              <li key={item.id}>
                <Link href={"/learn/" + grade + "/" + item.id} prefetch={false} className="topic-tile">
                  <span className="chapter-number">{String(item.number).padStart(2, "0")}</span>
                  <div className="tile-copy">
                    <h2>{item.title[lang]}</h2>
                    <p>{item.hook[lang]}</p>
                    <div className="tile-meta">
                      <span>
                        {icon("learn", 16)}
                        {t("ප්‍රශ්න " + item.count, item.count + " MCQs")}
                      </span>
                      {item.interactive && (
                        <span>
                          {icon("lab", 16)}
                          {t("ක්‍රියාකාරකම", "Activity")}
                        </span>
                      )}
                      {score !== undefined && (
                        <b>
                          {icon("check", 15)}
                          {t("හොඳම ලකුණු", "Best")} {score}/{item.count}
                        </b>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="directory-foot">
          <References grade={grade} />
          <Register grade={grade} label={t("පන්තියට එක්වන්න", "Join this class")} />
        </div>
      </div>
    </div>
  );
}
