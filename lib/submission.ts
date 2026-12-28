import type { Grade } from "./classes";
import type { Topic } from "./curriculum";

export type Counter = {
  _id: string;
  grade: Grade;
  lesson: string;
  questions: number;
  attempts: number;
  points: number;
  perfect: number;
};
export type Submission = Pick<Counter, "grade" | "lesson" | "questions"> & { score: number };

// No arbitrary fields, unbounded document IDs or user-supplied database operations.
export function validateSubmission(
  value: unknown,
  catalog: Record<Grade, Pick<Topic, "id" | "quiz">[]>,
): Submission | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  if (Object.keys(value).sort().join(",") !== "grade,lesson,score") return null;
  const { grade, lesson, score } = value as Record<string, unknown>;
  if (grade !== 7 && grade !== 8 && grade !== 9) return null;
  const course = catalog[grade].find((l) => l.id === lesson);
  if (
    !course ||
    typeof score !== "number" ||
    !Number.isInteger(score) ||
    score < 0 ||
    score > course.quiz.length
  )
    return null;
  return { grade, lesson: course.id, score, questions: course.quiz.length };
}

export function counterWrite({ grade, lesson, questions, score }: Submission) {
  return {
    filter: { _id: [grade, lesson, questions].join("-") },
    update: {
      $setOnInsert: { grade, lesson, questions },
      $inc: { attempts: 1, points: score, perfect: score === questions ? 1 : 0 },
    },
  };
}
