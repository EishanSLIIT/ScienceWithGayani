"use client";
import { useEffect, useState } from "react";
import type { Lesson } from "@/lib/lessons";
import { force, pressure, density } from "@/lib/models";
import { icon } from "./icons";
import { useSite } from "./site";

function ChoicePicture({ id, index }: { id: string; index: number }) {
  const { t } = useSite();
  if (id !== "label")
    return <img src={`/diagrams/${id}-${index}.svg`} width={300} height={168} alt="" />;
  const lines = [
    <>
      MFD 2027-01-02
      <br />
      EXP 2027-07-02
    </>,
    t("අඹ, සීනි, දෙහි යුෂ", "Mango, sugar, lime juice"),
    t("ශුද්ධ බර", "Net weight") + " 250 g",
  ];
  return (
    <div className="labelpic">
      <strong>{t("අඹ ජෑම්", "Mango jam")}</strong>
      {lines.map((line, k) => (
        <span key={k} className={index === k ? "lit" : ""}>
          {line}
        </span>
      ))}
    </div>
  );
}

function ModelPicture({ id, a, b }: { id: string; a: number; b: number }) {
  const w = 28 + 20 * b;
  const { size, top } = id === "density" ? density(a, b) : { size: 0, top: 0 };
  return (
    <svg viewBox="0 0 300 168">
      {id === "force" ? (
        <>
          <path d="M16 88H284" stroke="#dfb470" strokeWidth="6" strokeLinecap="round" />
          <path stroke="#116e69" strokeWidth="14" d={"M143 88h-" + a * 1.08} />
          <path stroke="#e96737" strokeWidth="14" d={"M157 88h" + b * 1.08} />
          <circle cx="150" cy="88" r="10" fill="#154137" />
          <g fontSize="18" fontWeight="700" textAnchor="middle">
            <text x="71" y="58" fill="#116e69">
              {a} N
            </text>
            <text x="229" y="58" fill="#b94f21">
              {b} N
            </text>
          </g>
        </>
      ) : id === "pressure" ? (
        <>
          <rect x="12" y="130" width="276" height="12" rx="6" fill="#dbc9a6" />
          <rect x={150 - w / 2} y="86" width={w} height="44" rx="4" fill="#e98745" />
          <path d={`M150 ${72 - a * 0.4}V86`} stroke="#295749" strokeWidth="7" />
          <path d="M140 72L150 85 160 72" stroke="#295749" strokeWidth="5" fill="none" />
          <text x="150" y={60 - a * 0.4} fill="#154137" fontSize="17" textAnchor="middle">
            {a} N
          </text>
          <text x="150" y="114" fontSize="16" fontWeight="bold" fill="#50270d" textAnchor="middle">
            {b} m²
          </text>
        </>
      ) : (
        <>
          <rect x="33" y="63" width="234" height="87" fill="#9cdded" />
          <rect x={150 - size / 2} y={top} width={size} height={size} rx="4" fill="#e78535" />
          <rect x="33" y="63" width="234" height="87" fill="#13a0cf" opacity=".36" />
          <path
            d="M32 13V150H268V13"
            fill="none"
            stroke="#3c7e87"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
function Result({ id, a, b }: { id: string; a: number; b: number }) {
  const { t } = useSite();
  if (id === "force") {
    const { direction, magnitude } = force(a, b);
    const label =
      direction === 0
        ? t("බල තුලනය වී ඇත", "Balanced forces")
        : direction > 0
          ? t("දකුණට", "To the right")
          : t("වමට", "To the left");
    return (
      <>
        <b>{label}</b> · {Math.max(a, b)} N − {Math.min(a, b)} N = {magnitude} N
      </>
    );
  }
  const sign = (a * 100) % b ? "≈" : "=";
  if (id === "pressure")
    return (
      <>
        <b>{t("පීඩනය", "Pressure")}</b> · {a} N ÷ {b} m² {sign} {Number(pressure(a, b).toFixed(2))} Pa
      </>
    );
  const { value } = density(a, b);
  return (
    <>
      <b>
        {value < 1
          ? t("පාවේ", "Floats")
          : value === 1
            ? t("ජලය තුළ රැඳේ", "Suspended in water")
            : t("ගිලේ", "Sinks")}
      </b>{" "}
      · {a} g ÷ {b} cm³ {sign} {Number(value.toFixed(2))} g/cm³
    </>
  );
}

export function Activity({ lesson: l }: { lesson: Lesson }) {
  const { t, lang } = useSite();
  const [values, setValues] = useState(() => l.sliders?.map((s) => s.initial) ?? [0]);
  const key = "gp:activity:" + l.id;
  useEffect(() => {
    try {
      const v: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (!Array.isArray(v) || !v.every(Number.isFinite)) return;
      if (
        l.sliders
          ? v.length === 2 &&
            l.sliders.every((s, i) => v[i] >= s.min && v[i] <= s.max && (v[i] - s.min) % s.step === 0)
          : v.length === 1 && Number.isInteger(v[0]) && l.choices[v[0]]
      )
        setValues(v);
    } catch {}
  }, [key, l]);
  function update(next: number[]) {
    setValues(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }
  const [a, b] = values;
  return (
    <section className="interactive">
      <h2>
        {icon("lab", 25)}
        {t("අත්හදා බලමු", "Try it out")}
      </h2>
      <p>{l.prompt[lang]}</p>
      <div className={"activity " + l.id}>
        <div className="picture" aria-hidden={l.id !== "label"}>
          {l.choices ? <ChoicePicture id={l.id} index={a} /> : <ModelPicture id={l.id} a={a} b={b} />}
        </div>
        <div className="settings">
          {l.choices
            ? l.choices.map((choice, i) => (
                <button key={i} aria-pressed={a === i} onClick={() => update([i])}>
                  {choice[lang]}
                </button>
              ))
            : l.sliders.map((s, i) => (
                <label key={i}>
                  <span>
                    {s.label[lang]}{" "}
                    <output>
                      {values[i]} {s.unit}
                    </output>
                  </span>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={values[i]}
                    aria-label={s.label[lang] + " (" + s.unit + ")"}
                    onChange={(e) =>
                      update(values.map((v, k) => (i === k ? e.target.valueAsNumber : v)))
                    }
                  />
                </label>
              ))}
        </div>
      </div>
      <div className="note" aria-live="polite">
        {l.notes ? l.notes[a][lang] : <Result id={l.id} a={a} b={b} />}
      </div>
    </section>
  );
}
