import { notFound } from "next/navigation";
import { grades } from "@/lib/classes";
import { lessons, topicLinks } from "@/lib/curriculum";
import { Classroom } from "@/components/classroom";

type Params = { params: Promise<{ grade: string; lesson: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return grades.flatMap((g) => lessons[g].map((l) => ({ grade: String(g), lesson: l.id })));
}

async function findLesson({ params }: Params) {
  const { grade, lesson } = await params;
  const g = grades.find((n) => String(n) === grade);
  if (!g) notFound();
  const l = lessons[g].find((entry) => entry.id === lesson);
  if (!l) notFound();
  return { g, l };
}
export async function generateMetadata(props: Params) {
  const { g, l } = await findLesson(props);
  return { title: gradeTitle(g, l.title.en), description: l.hook.si };
}
function gradeTitle(g: number, title: string) {
  return "Grade " + g + " · " + title;
}

export default async function LessonPage(props: Params) {
  const { g, l } = await findLesson(props);
  const list = topicLinks(g);
  // Only a feature flag crosses the server/client boundary.
  return (
    <Classroom
      key={g + "-" + l.id}
      grade={g}
      list={list}
      lesson={l}
      sharing={Boolean(process.env.MONGODB_URI?.trim())}
    />
  );
}
