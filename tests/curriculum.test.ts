
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  courses,
  findLesson,
  findCourse,
  getAllLessons,
} from "../src/lib/curriculum";

describe("Curriculum Tests", () => {
  it("should contain courses", () => {
    assert.ok(courses.length > 0);
  });

  it("should return all lessons", () => {
    const lessons = getAllLessons();
    assert.ok(lessons.length > 0);
  });

  it("should find every existing course", () => {
    for (const course of courses) {
      assert.deepEqual(findCourse(course.slug), course);
    }
  });

  it("should return undefined for a missing course", () => {
    assert.equal(findCourse("unknown-course"), undefined);
  });

  it("should find every existing lesson", () => {
    for (const course of courses) {
      for (const lesson of course.lessons) {
        const result = findLesson(lesson.slug);

        assert.ok(result);
        assert.equal(result.course.slug, course.slug);
        assert.equal(result.lesson.slug, lesson.slug);
      }
    }
  });

  it("should return null for a missing lesson", () => {
    assert.equal(findLesson("unknown-lesson"), null);
  });

  it("should not contain duplicate course slugs", () => {
    const slugs = courses.map((course) => course.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  });

 it("should not contain duplicate lesson slugs", () => {
  const lessons = getAllLessons();
  const slugs = lessons.map((item) => item.lesson.slug);

  const uniqueSlugs = new Set(slugs);

  assert.equal(
    uniqueSlugs.size,
    slugs.length,
    `Duplicate lesson slugs found: ${slugs.join(", ")}`
   );
   
 });

});

