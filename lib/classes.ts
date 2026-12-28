export const grades = [7, 8, 9] as const;
export type Grade = (typeof grades)[number];
export type Language = "si" | "en";
export type Text = { si: string; en: string };

export const teacher = { si: "ගයනි පතිරණ", en: "Gayani Pathirana" };
export const year = 2027;
export const whatsapp = "94761698582";
export const phoneLabel = "076 169 8582";
export const hours = { si: "සවස 6.00 – රාත්‍රී 8.00", en: "6:00 – 8:00 pm" };

// The dates shown to families are in Sri Lanka time.
export const timetable: Record<Grade, { day: Text; start: Text }> = {
  7: { day: { si: "සඳුදා", en: "Monday" }, start: { si: "ජනවාරි 4", en: "4 January" } },
  8: { day: { si: "අඟහරුවාදා", en: "Tuesday" }, start: { si: "ජනවාරි 5", en: "5 January" } },
  9: { day: { si: "බදාදා", en: "Wednesday" }, start: { si: "ජනවාරි 6", en: "6 January" } },
};
export const gradeName = (g: Grade, lang: Language) => (lang === "si" ? g + " ශ්‍රේණිය" : "Grade " + g);
export function classStart(g: Grade, lang: Language) {
  const start = timetable[g].start[lang];
  return lang === "si" ? year + " " + start + " සිට" : "From " + start + " " + year;
}
export function registrationLink(g: Grade, lang: Language) {
  const msg =
    lang === "si"
      ? `ආයුබෝවන් ගුරුතුමියනි! ${year} වසරේ ${g} ශ්‍රේණියේ පළමු විද්‍යාව පන්තියට ලියාපදිංචි වීමට කැමතියි. කරුණාකර Zoom සබැඳිය එවන්න. දරුවාගේ මුල් නම – `
      : `Hello Gayani, I would like to register for the first Grade ${g} science class in ${year}. Please send the Zoom link. Student’s first name – `;
  return "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(msg);
}
