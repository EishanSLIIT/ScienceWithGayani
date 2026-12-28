"use client";
import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Grade, type Language, grades, teacher, year, phoneLabel, whatsapp } from "@/lib/classes";
import { icon } from "./icons";
import { Registration } from "./registration";

type AppState = {
  lang: Language;
  t: (si: string, en: string) => string;
  open: (grade?: Grade) => void;
};
const Context = createContext<AppState | null>(null);
export function useSite() {
  const value = useContext(Context);
  if (!value) throw new Error("Missing site layout");
  return value;
}

export function Register({ grade, label }: { grade?: Grade; label?: string }) {
  const { open, t } = useSite();
  return (
    <button className="btn green" onClick={() => open(grade)}>
      {icon("wa", 23)}
      {label || t("ලියාපදිංචි වන්න", "Register")}
    </button>
  );
}

function Brand() {
  return (
    <Link className="brand" href="/#home" aria-label="Science with Gayani Pathirana">
      <img src="/assets/atom.svg" alt="" width="50" height="50" />
      <span>
        Science<small>with Gayani</small>
      </span>
    </Link>
  );
}

const menuItems = [
  ["home", "මුල් පිටුව", "Home"],
  ["lessons", "පාඩම්", "Lessons"],
  ["schedule", "කාලසටහන", "Timetable"],
  ["teacher", "ගුරුතුමිය", "Teacher"],
] as const;

function Header({ switchLanguage }: { switchLanguage: () => void }) {
  const path = usePathname();
  const { lang, t } = useSite();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(path === "/" ? "home" : "lessons");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    }
    function esc(event: KeyboardEvent) {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);

  useEffect(() => {
    setMenu(false);
    if (path !== "/") {
      setActive("lessons");
      return;
    }
    let request = 0;
    function measure() {
      let current: string = "home";
      for (const [id] of menuItems) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < (header.current?.offsetHeight ?? 80) + 95)
          current = id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      )
        current = "teacher";
      setActive(current);
    }
    function scroll() {
      cancelAnimationFrame(request);
      request = requestAnimationFrame(measure);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [path, lang]);

  return (
    <header id="header" ref={header}>
      <div
        className="wrap topbar"
        onClick={(e) => {
          if (!(e.target as Element).closest(".menubtn")) setMenu(false);
        }}
      >
        <Brand />
        <nav className={menu ? "show" : ""} id="nav" aria-label={t("ප්‍රධාන මෙනුව", "Main menu")}>
          {menuItems.map(([id, si, en]) => (
            <Link key={id} href={"/#" + id} aria-current={active === id ? "location" : undefined}>
              {t(si, en)}
            </Link>
          ))}
        </nav>
        <div className="actions">
          <button
            className="language"
            aria-label={t("Switch to English", "සිංහලට මාරු වන්න")}
            title={t("English", "සිංහල")}
            onClick={switchLanguage}
          >
            {icon("globe", 19)}
            {t("EN", "සිං")}
          </button>
          <Register />
          <button
            ref={toggle}
            className="menubtn"
            aria-label={t("මෙනුව", "Menu")}
            aria-controls="nav"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {icon(menu ? "close" : "menu", 26)}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Site({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("si");
  const [registration, setRegistration] = useState<Grade | null>(null);
  const path = usePathname();
  const t = (si: string, en: string) => (lang === "si" ? si : en);
  const current = grades.find((g) => path === "/learn/" + g || path.startsWith("/learn/" + g + "/"));
  useEffect(() => {
    try {
      if (localStorage.getItem("gp:lang") === "en") setLang("en");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    setRegistration(null);
  }, [path]);
  function switchLanguage() {
    const next = lang === "si" ? "en" : "si";
    setLang(next);
    try {
      localStorage.setItem("gp:lang", next);
    } catch {}
  }
  return (
    <Context.Provider value={{ lang, t, open: (grade) => setRegistration(grade ?? current ?? 7) }}>
      <a className="skip" href="#content">
        {t("අන්තර්ගතයට යන්න", "Skip to content")}
      </a>
      <Header switchLanguage={switchLanguage} />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <footer id="footer">
        <div className="wrap foot">
          <Brand />
          <span>
            © {year} {teacher.en}
          </span>
          <a
            className="foot-contact"
            href={"https://wa.me/" + whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {icon("wa")}
            {phoneLabel}
          </a>
        </div>
      </footer>
      {registration !== null && (
        <Registration initial={registration} lang={lang} onClose={() => setRegistration(null)} />
      )}
    </Context.Provider>
  );
}
