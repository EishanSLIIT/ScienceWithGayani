import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { grades, timetable, registrationLink, whatsapp, year } from "../lib/classes.ts";
import { lessons as activities } from "../lib/lessons.ts";
import { lessons, topicPreviews, topicLinks } from "../lib/curriculum.ts";
import { scoreFor, validAttempt, freshAttempt } from "../lib/progress.ts";
import { force, pressure, density } from "../lib/models.ts";
import { validateSubmission, counterWrite } from "../lib/submission.ts";

function bilingual(v) {
  assert.ok(v.si?.trim() && v.en?.trim(), "Both languages must be populated");
}
test("Grade links and lessons are complete and unique", () => {
  const ids = new Set();
  for (const g of grades) {
    assert.ok(lessons[g].length);
    for (const l of lessons[g]) {
      assert.match(l.id, /^[a-z0-9-]+$/);
      assert.ok(!ids.has(l.id));
      ids.add(l.id);
      [l.title, l.hook, ...l.summary].forEach(bilingual);
      assert.equal(l.summary.length, 3);
      assert.ok(l.competency.match(/^[1-4]\.\d+/));
      assert.equal(l.quiz.length, l.activity ? 4 : 3);
      if (!l.activity) continue;
      checkActivity(l.activity);
    }
  }
});
function checkActivity(l) {
  [l.heading, l.intro, l.prompt, l.task].forEach(bilingual);
  if (l.choices) {
    assert.equal(l.choices.length, l.notes.length);
    l.choices.forEach((c, i) => {
      bilingual(c);
      bilingual(l.notes[i]);
      if (l.id !== "label") {
        const path = `public/diagrams/${l.id}-${i}.svg`;
        assert.ok(existsSync(path), path);
        assert.match(readFileSync(path, "utf8"), /^<svg/);
      }
    });
  } else {
    assert.equal(l.sliders.length, 2);
    l.sliders.forEach((s) => {
      bilingual(s.label);
      assert.ok(s.min <= s.initial && s.initial <= s.max && s.step > 0);
    });
  }
}
test("Every question has a full answer key and scores correctly", () => {
  for (const lesson of Object.values(lessons).flat()) {
    const { quiz } = lesson;
    for (const q of quiz) {
      bilingual(q.question);
      q.options.forEach(bilingual);
      bilingual(q.explanation);
      assert.ok(q.options[q.correct]);
      for (const lang of ["si", "en"])
        assert.equal(new Set(q.options.map((o) => o[lang])).size, q.options.length);
    }
    assert.equal(
      scoreFor(
        quiz,
        quiz.map((q) => q.correct),
      ),
      quiz.length,
    );
    assert.equal(
      scoreFor(
        quiz,
        quiz.map((q) => (q.correct + 1) % q.options.length),
      ),
      0,
    );
    assert.ok(validAttempt(freshAttempt(), quiz));
    assert.ok(
      validAttempt({ step: quiz.length, answers: quiz.map((q) => q.correct), shared: false }, quiz),
    );
    assert.equal(validAttempt({ step: 1, answers: [42], shared: false }, quiz), false);
  }
});
test("WhatsApp draft, recipient and weekday match each grade", () => {
  for (const g of grades) {
    const date = new Date(timetable[g].start.en + " " + year + " 12:00:00 UTC");
    assert.equal(
      date.toLocaleDateString("en-GB", { weekday: "long", timeZone: "Asia/Colombo" }),
      timetable[g].day.en,
    );
    for (const language of ["si", "en"]) {
      const url = new URL(registrationLink(g, language));
      assert.equal(url.origin, "https://wa.me");
      assert.equal(url.pathname, "/" + whatsapp);
      const text = url.searchParams.get("text");
      assert.ok(text.includes(language === "en" ? "Grade " + g : g + " ශ්‍රේණියේ"));
      assert.ok(text.includes("Zoom"));
    }
  }
});
test("All physics models respond to the chosen values", () => {
  assert.deepEqual(force(15, 40), { magnitude: 25, direction: 1 });
  assert.deepEqual(force(40, 15), { magnitude: 25, direction: -1 });
  assert.deepEqual(force(20, 20), { magnitude: 0, direction: 0 });
  assert.equal(pressure(80, 4), 20);
  assert.equal(pressure(80, 8), 10);
  assert.ok(density(60, 100).top < 63);
  assert.equal(density(100, 100).value, 1);
  assert.ok(density(200, 100).top > 63);
  for (const l of activities[9]) {
    const [x, y] = l.sliders;
    for (let a = x.min; a <= x.max; a += x.step)
      for (let b = y.min; b <= y.max; b += y.step) {
        const results =
          l.id === "pressure"
            ? [pressure(a, b)]
            : Object.values(l.id === "density" ? density(a, b) : force(a, b));
        assert.ok(results.every(Number.isFinite));
      }
  }
});
test("Aggregate writes are limited to known lessons and numerical totals", () => {
  const sample = { grade: 7, lesson: "leaf", score: 2 };
  for (const data of [
    null,
    [],
    {},
    { ...sample, grade: "7" },
    { ...sample, lesson: "density" },
    { ...sample, score: -1 },
    { ...sample, score: 5 },
    { ...sample, score: 2.5 },
    { ...sample, name: "Extra" },
  ]) {
    assert.equal(validateSubmission(data, lessons), null);
  }
  const checked = validateSubmission(sample, lessons);
  assert.deepEqual(counterWrite(checked), {
    filter: { _id: "7-leaf-4" },
    update: {
      $setOnInsert: { grade: 7, lesson: "leaf", questions: 4 },
      $inc: { attempts: 1, points: 2, perfect: 0 },
    },
  });
  assert.equal(counterWrite({ ...checked, score: 4 }).update.$inc.perfect, 1);
});
test("The bundled home illustrations and fonts are available offline", () => {
  for (const f of [
    "lab.webp",
    "book.webp",
    "grades.webp",
    "atom.svg",
    "si-Regular.woff",
    "si-Bold.woff",
    "dm-Regular.woff",
    "dm-Bold.woff",
  ])
    assert.ok(existsSync("public/assets/" + f), f);
});

test("All 53 textbook topics are in order, with 168 complete questions", () => {
  const counts = { 7: 19, 8: 15, 9: 19 };
  const stems = { si: new Set(), en: new Set() };
  for (const grade of grades) {
    const previews = topicPreviews(grade);
    assert.equal(previews.length, counts[grade]);
    assert.deepEqual(
      previews.map((x) => x.number),
      Array.from({ length: counts[grade] }, (_, i) => i + 1),
    );
    assert.deepEqual(
      previews.map((x) => x.id),
      topicLinks(grade).map((x) => x.id),
    );
    assert.equal(previews.filter((x) => x.interactive).length, 3);
    for (const t of lessons[grade]) {
      assert.equal(previews[t.number - 1].count, t.quiz.length);
      assert.ok(!("quiz" in previews[t.number - 1]));
      for (const q of t.quiz) {
        assert.equal(q.options.length, 3);
        for (const lang of ["si", "en"]) {
          assert.ok(!stems[lang].has(q.question[lang]), q.question[lang]);
          stems[lang].add(q.question[lang]);
          assert.ok(q.explanation[lang].length > 8);
        }
      }
    }
  }
  for (const lang of ["si", "en"]) assert.equal(stems[lang].size, 168);
});
test("Existing links still lead to the corresponding textbook chapter and model", () => {
  const slots = { 7: [1, 2, 10], 8: [2, 4, 13], 9: [4, 5, 11] };
  for (const grade of grades) {
    activities[grade].forEach((a, i) => {
      const current = lessons[grade][slots[grade][i] - 1];
      assert.equal(current.id, a.id);
      assert.equal(current.activity.id, a.id);
      assert.deepEqual(current.quiz.slice(0, a.quiz.length), a.quiz);
    });
  }
});
test("Quiz submissions follow each lesson's actual number of questions", () => {
  for (const grade of grades)
    for (const unit of lessons[grade]) {
      const body = { grade, lesson: unit.id, score: unit.quiz.length };
      const v = validateSubmission(body, lessons);
      assert.equal(v.questions, unit.quiz.length);
      assert.equal(counterWrite(v).update.$inc.perfect, 1);
      assert.equal(validateSubmission({ ...body, score: body.score + 1 }, lessons), null);
    }
});
