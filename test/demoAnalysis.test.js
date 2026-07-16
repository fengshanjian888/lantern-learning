import test from "node:test";
import assert from "node:assert/strict";
import { buildDemoAnalysis } from "../src/lib/demoAnalysis.js";

test("returns a complete misconception analysis", () => {
  const result = buildDemoAnalysis("What is 2 divided by one half?", "I divided 2 by 2 and got 1.");
  assert.equal(result.conceptMap.length, 3);
  assert.equal(result.socraticQuestions.length, 3);
  assert.ok(result.teacherNote.length > 10);
  assert.ok(result.confidence > 0 && result.confidence <= 1);
});
