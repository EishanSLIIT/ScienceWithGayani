"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { type Grade, year, teacher, gradeName, timetable, hours, classStart } from "@/lib/classes";
import { useSite, Register } from "./site";
import { icon } from "./icons";

type Course = { grade: Grade; ids: string[]; count: number };
function Sparkle({ pos }: { pos: string }) {
  return (
    <svg aria-hidden="true" className={"spark " + pos} viewBox="0 0 36 42">
      <path
        fill="currentColor"
        d="M17.5 1C19 1 19 10 23 15Q26 18 35 20Q36 21 35 22Q25 24 22 28C19 32 19 41 17.5 41C16 41 16 32 13 28Q11 24 1 22Q0 21 1 20Q10 18 13 14C16 10 16 1 17.5 1"
      />
    </svg>
  );
}

function Intro() {
  const { lang, t } = useSite();
  return (
    <section id="home" className="hero">
      <div className="wrap intro">
        <div className="copy">
          <div className="tag">
            {icon("cap", 22)} {t("7, 8, 9 ශ්‍රේණි සඳහා", "Grades 7, 8 & 9")}
            <i />
            {year}
          </div>
          <h1>
            {t("විද්‍යාව ඉගෙන ගමු", "Learn science with")}
            <br />
            <span>
              {teacher[lang]}
              <svg aria-hidden="true" viewBox="0 0 330 22" preserveAspectRatio="none">
                <path d="M3 15Q145 -7 323 8Q336 10 323 14Q150 9 16 21Q-5 22 3 15" fill="#ffbd39" />
              </svg>
            </span>
            {t(" සමඟ", "")}
          </h1>
          <p>
            {t(
              "සිංහල මාධ්‍යයෙන් පැවැත්වෙන සජීවී Zoom පන්ති, කෙටි පාඩම් සහ පුහුණු ප්‍රශ්න එකම තැනකින්.",
              "Explore science through interactive lessons, practice questions and live Sinhala-medium Zoom classes.",
            )}
          </p>
          <div className="buttons">
            <a className="btn green" href="#lessons">
              {icon("book", 23)}
              {t("පාඩම් බලන්න", "Explore lessons")}
            </a>
            <a className="btn outline" href="#schedule">
              {icon("cal", 22)}
              {t("පන්ති කාලසටහන", "Class timetable")}
            </a>
          </div>
        </div>
        <div className="visual" aria-hidden="true">
          <div className="orbit-bg" />
          <svg className="orbit" viewBox="0 0 660 505" fill="none">
            <g
              stroke="#50aa8a"
              strokeDasharray="6 8"
              strokeWidth="1.7"
              strokeLinecap="round"
              opacity=".62"
            >
              <path d="M40 338C-54 237 69 98 255 42S554 0 607 90s-81 350-377 390" />
            </g>
          </svg>
          <Sparkle pos="s1" />
          <Sparkle pos="s2" />
          <Sparkle pos="s3" />
          <img
            className="labart"
            src="/assets/lab.webp"
            width="1448"
            height="1086"
            fetchPriority="high"
            alt=""
          />
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#fff" d="M0 16C324 66 540 34 800 23S1190 6 1440 29V50H0Z" />
      </svg>
    </section>
  );
}

export function Home({ courses }: { courses: Course[] }) {
  const { lang, t } = useSite();
  const router = useRouter();
  // Keep original links like /#grade-8-3 usable after migration.
  useEffect(() => {
    function legacy() {
      const match = window.location.hash.match(/^#grade-([789])(?:-([1-9]\d*))?$/);
      if (!match) return;
      const course = courses.find((c) => c.grade === Number(match[1]));
      const id = course?.ids[Number(match[2] || 1) - 1];
      if (course && id) router.replace("/learn/" + course.grade + "/" + id);
    }
    legacy();
    window.addEventListener("hashchange", legacy);
    return () => window.removeEventListener("hashchange", legacy);
  }, [router, courses]);
  const every = (g: Grade) => t("සෑම " + timetable[g].day.si + "ම", "Every " + timetable[g].day.en);
  return (
    <>
      <Intro />
      <section className="wrap grade-section" id="lessons">
        <h2 className="center">
          {t("ඔබේ ශ්‍රේණිය තෝරන්න", "Choose your grade")}
          <svg viewBox="0 0 38 40" fill="none" aria-hidden="true">
            <path
              d="M4 16 8 3m5 18L26 9m-6 20 14-3"
              stroke="#ffb527"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        </h2>
        <div className="grade-grid">
          {courses.map(({ grade: g, count }) => (
            <Link
              key={g}
              className={"grade grade-" + g}
              href={"/learn/" + g}
              aria-label={gradeName(g, lang) + " · " + t("පාඩම් බලන්න", "View lessons")}
            >
              <div className="grade-heading">
                {lang === "en" ? (
                  <>
                    Grade <strong>{g}</strong>
                  </>
                ) : (
                  <>
                    <strong>{g}</strong> ශ්‍රේණිය
                  </>
                )}
              </div>
              <div className="grade-day">
                {icon("cal", 18)} {every(g)}
              </div>
              <div className="grade-action">
                {icon("book", 18)}
                {t("පාඩම් " + count + " බලන්න", "View " + count + " topics")}
              </div>
              <div aria-hidden="true" className="grade-art" />
              <Sparkle pos="grade-star" />
            </Link>
          ))}
        </div>
      </section>
      <section id="schedule">
        <div className="wrap times">
          <div className="times-copy">
            <h2>{t("පන්ති කාලසටහන", "Class timetable")}</h2>
            <p>
              {icon("video", 23)}
              {t("Zoom ඔස්සේ දිවයින පුරා", "Live on Zoom across Sri Lanka")}
            </p>
            <p>
              {icon("clock", 23)}
              {hours[lang]}
            </p>
            <strong className="gift">
              {icon("gift", 23)}
              {t("පළමු පන්තිය නොමිලේ!", "Your first class is free!")}
            </strong>
          </div>
          <div className="rows">
            {courses.map(({ grade: g }) => (
              <div key={g} className={"session grade-" + g}>
                <strong>{gradeName(g, lang)}</strong>
                <div>
                  <b>{every(g)}</b>
                  <small>{classStart(g, lang)}</small>
                </div>
                <Register grade={g} label={t("එක්වන්න", "Join class")} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap about" id="teacher">
        <div className="teacher-img">
          <img src="/assets/book.webp" width="1000" height="750" loading="lazy" alt="" />
        </div>
        <div>
          <span className="eyebrow">
            {icon("cap", 24)}
            {t("ඔබේ විද්‍යා ගුරුතුමිය", "Your science teacher")}
          </span>
          <h2>{teacher[lang]}</h2>
          <p>
            {t(
              "රජයේ පාසල් විද්‍යා ගුරුවරියක වන ගයනි පතිරණ සමඟ එදිනෙදා උදාහරණ ඇසුරින් විද්‍යා සංකල්ප හඳුනා ගන්න. පාඩමෙන් පාඩමට පසුගිය විභාග ප්‍රශ්න සාකච්ඡා කරමින් වාර විභාගයට සූදානම් වන්න.",
              "Gayani Pathirana teaches science at a government school. In her classes, students explore concepts through everyday examples and work through past exam questions alongside each lesson.",
            )}
          </p>
          <ul className="qualifications">
            <li>
              {icon("cap", 24)}
              <div>
                <b>BSc in Biological Science</b>
                <span>University of Sri Jayewardenepura</span>
              </div>
            </li>
            <li>
              {icon("cap", 24)}
              <div>
                <b>Postgraduate Diploma in Education</b>
                <span>The Open University of Sri Lanka · {t("හදාරමින් පවතී", "In progress")}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
