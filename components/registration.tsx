"use client";
import { useRef, useState, useEffect } from "react";
import {
  gradeName,
  type Grade,
  grades,
  type Language,
  classStart,
  hours,
  timetable,
  registrationLink,
  phoneLabel,
  whatsapp,
} from "@/lib/classes";
import { icon } from "./icons";

type Props = { initial: Grade; lang: Language; onClose: () => void };

export function Registration({ initial, lang, onClose }: Props) {
  const t = (si: string, en: string) => (lang === "si" ? si : en);
  const [grade, setGrade] = useState(initial);
  const [copy, setCopy] = useState<"copy" | "copied" | "selected">("copy");
  const box = useRef<HTMLDialogElement>(null);
  const number = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const dlg = box.current!;
    const returnTo = document.activeElement;
    dlg.showModal();
    return () => {
      if (dlg.open) dlg.close();
      if (returnTo instanceof HTMLElement) returnTo.focus({ preventScroll: true });
    };
  }, []);
  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(phoneLabel.replaceAll(" ", ""));
      setCopy("copied");
    } catch {
      if (!number.current) return;
      const range = document.createRange();
      range.selectNodeContents(number.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopy("selected");
    }
  }
  return (
    <dialog
      id="join"
      ref={box}
      aria-labelledby="join-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target !== box.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          onClose();
      }}
    >
      <button className="close" aria-label={t("වසන්න", "Close")} onClick={onClose}>
        {icon("close", 24)}
      </button>
      <div className="join-head">
        {icon("wa", 32)}
        <h2 id="join-title">{t("පන්තියට එක්වන්න", "Join a science class")}</h2>
      </div>
      <p>
        {t(
          "නොමිලේ පැවැත්වෙන පළමු පන්තියට ලියාපදිංචි වීමට ශ්‍රේණිය තෝරන්න.",
          "Choose a grade to register for the free first class.",
        )}
      </p>
      <div className="join-tabs">
        {grades.map((n) => (
          <button key={n} onClick={() => setGrade(n)} aria-pressed={grade === n}>
            {gradeName(n, lang)}
          </button>
        ))}
      </div>
      <div className="join-info" aria-live="polite">
        {icon("cal", 23)}
        <div>
          <b>
            {timetable[grade].day[lang]} · {hours[lang]}
          </b>
          <br />
          {classStart(grade, lang)} · Zoom
        </div>
      </div>
      <p>
        {t(
          "WhatsApp පණිවිඩයට දරුවාගේ මුල් නම එක් කර ගුරුතුමියට යවන්න. Zoom සබැඳිය එහිදී ඉල්ලා ගන්න.",
          "Add the student’s first name to the WhatsApp message and send it to Gayani to request the Zoom link.",
        )}
      </p>
      <a
        className="btn green wa-link"
        target="_blank"
        rel="noopener noreferrer"
        href={registrationLink(grade, lang)}
      >
        {icon("wa", 24)}
        {t("WhatsApp විවෘත කරන්න", "Open WhatsApp")}
      </a>
      <div className="copy-line">
        <a ref={number} href={"tel:+" + whatsapp}>
          {phoneLabel}
        </a>
        <button className="copy-number" onClick={copyPhone} aria-live="polite">
          {icon(copy === "copied" ? "check" : "copy", 17)}
          {copy === "copy"
            ? t("පිටපත් කරන්න", "Copy number")
            : copy === "copied"
              ? t("පිටපත් කළා", "Copied")
              : t("අංකය තෝරා ඇත", "Number selected")}
        </button>
      </div>
    </dialog>
  );
}
