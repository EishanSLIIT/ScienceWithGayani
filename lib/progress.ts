import type { Question } from "./lessons";
export type Attempt = { step: number; answers: number[]; shared: boolean };
export const freshAttempt = (): Attempt => ({ step: 0, answers: [], shared: false });
export function scoreFor(questions: Question[], answers: number[]) {
  return answers.filter((value, i) => value === questions[i]?.correct).length;
}
export function validAttempt(value: unknown, questions: Question[]): value is Attempt {
  if (!value || typeof value !== "object") return false;
  const { step, answers, shared } = value as Attempt;
  return (
    Number.isInteger(step) &&
    step >= 0 &&
    step <= questions.length &&
    Array.isArray(answers) &&
    answers.length <= questions.length &&
    (answers.length === step || answers.length === step + 1) &&
    answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < questions[i].options.length) &&
    typeof shared === "boolean"
  );
}
export function best(id: string, max: number) {
  try {
    const saved = window.localStorage.getItem("gp:score:" + id + ":" + max);
    if (saved !== null && Number.isInteger(Number(saved)) && Number(saved) >= 0 && Number(saved) <= max)
      return Number(saved);
  } catch {}
  return undefined;
}
export function saveBest(id: string, points: number, max: number) {
  const result = Math.max(points, best(id, max) ?? 0);
  try {
    window.localStorage.setItem("gp:score:" + id + ":" + max, String(result));
  } catch {}
  return result;
}
