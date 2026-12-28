import { Home } from "@/components/home";
import { grades } from "@/lib/classes";
import { lessons as original } from "@/lib/lessons";
import { lessons } from "@/lib/curriculum";

export default function Homepage() {
  return (
    <Home
      courses={grades.map((grade) => ({
        grade,
        ids: original[grade].map((l) => l.id),
        count: lessons[grade].length,
      }))}
    />
  );
}
