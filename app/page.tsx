import { Home } from "@/components/home";
import { grades } from "@/lib/classes";
import { lessons } from "@/lib/lessons";

export default function Homepage() {
  return <Home courses={grades.map((grade) => ({ grade, ids: lessons[grade].map((l) => l.id) }))} />;
}
