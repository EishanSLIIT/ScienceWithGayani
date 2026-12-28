import type { Grade, Text } from "./classes";
import { lessons as originals, type Lesson, type Question } from "./lessons.ts";
import { grade7 } from "./units/grade7.ts";
import { grade8 } from "./units/grade8.ts";
import { grade9 } from "./units/grade9.ts";

export type Unit = {
  id: string;
  competency: string;
  title: Text;
  hook: Text;
  summary: Text[];
  quiz: Question[];
};
export type Topic = Unit & { number: number; activity?: Lesson };
export type TopicLink = Pick<Topic, "id" | "number" | "title"> & { count: number };
export type TopicPreview = TopicLink & Pick<Topic, "hook"> & { interactive: boolean };

// Preserve the original nine IDs and activities while using textbook order.
function assemble(grade: Grade, units: Unit[]): Topic[] {
  return units.map((unit, i) => {
    const activity = originals[grade].find((item) => item.id === unit.id);
    return {
      ...unit,
      number: i + 1,
      ...(activity ? { activity } : {}),
      quiz: [...(activity?.quiz ?? []), ...unit.quiz],
    };
  });
}
export const lessons: Record<Grade, Topic[]> = {
  7: assemble(7, grade7),
  8: assemble(8, grade8),
  9: assemble(9, grade9),
};
export function topicLinks(grade: Grade): TopicLink[] {
  return lessons[grade].map(({ id, number, title, quiz }) => ({
    id,
    number,
    title,
    count: quiz.length,
  }));
}
export function topicPreviews(grade: Grade): TopicPreview[] {
  return topicLinks(grade).map((item, i) => ({
    ...item,
    hook: lessons[grade][i].hook,
    interactive: Boolean(lessons[grade][i].activity),
  }));
}
