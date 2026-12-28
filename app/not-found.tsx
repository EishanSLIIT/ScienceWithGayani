import Link from "next/link";

export default function MissingLesson() {
  return (
    <div className="wrap missing">
      <h1>පාඩම සොයාගත නොහැක</h1>
      <p>This page could not be found. Choose a grade to see the available lessons.</p>
      <Link className="btn green" href="/#lessons">
        පාඩම් බලන්න · View lessons
      </Link>
    </div>
  );
}
