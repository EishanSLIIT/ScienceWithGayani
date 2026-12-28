import { notFound } from "next/navigation";
import { grades } from "@/lib/classes";
import { topicPreviews } from "@/lib/curriculum";
import { TopicDirectory } from "@/components/topic-directory";

type Params = { params: Promise<{ grade: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return grades.map((n) => ({ grade: String(n) }));
}
async function getGrade({ params }: Params) {
  const { grade } = await params;
  const g = grades.find((n) => String(n) === grade);
  if (!g) notFound();
  return g;
}
export async function generateMetadata(props: Params) {
  const g = await getGrade(props);
  return {
    title: "Grade " + g + " · Science topics",
    description: g + " ශ්‍රේණිය විද්‍යාව සඳහා පාඩම් ලැයිස්තුව, කෙටි සටහන් හා බහුවරණ ප්‍රශ්න.",
  };
}
export default async function Topics(props: Params) {
  const grade = await getGrade(props);
  return <TopicDirectory key={grade} grade={grade} items={topicPreviews(grade)} />;
}
