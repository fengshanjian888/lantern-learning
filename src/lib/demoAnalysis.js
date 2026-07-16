export function buildDemoAnalysis(question, reasoning) {
  const mentionsDivision = /divide|division|\/|÷|denominator/i.test(`${question} ${reasoning}`);

  return {
    summary: mentionsDivision
      ? "The procedure is remembered, but the meaning of division by a fraction is not yet stable."
      : "The response shows a plausible procedure without a reliable check on the underlying concept.",
    confidence: 0.86,
    misconception: mentionsDivision
      ? "Treating division as making a number smaller in every situation"
      : "Using a memorized rule without connecting it to a representation",
    evidence: [
      "The reasoning applies a familiar operation immediately.",
      "No estimate, diagram, or inverse check is used to test the result.",
    ],
    conceptMap: [
      { label: "Current idea", detail: "Division always makes smaller", status: "unstable" },
      { label: "Missing bridge", detail: "How many groups fit?", status: "next" },
      { label: "Target model", detail: "Division as measurement", status: "target" },
    ],
    socraticQuestions: [
      "If each serving is one half cup, how many servings fit in two cups?",
      "Should dividing by one half give more groups or fewer groups than dividing by one?",
      "What multiplication could you use to check your result?",
    ],
    microExercise: {
      prompt: "Sketch two wholes. Circle groups of one half, then write the matching division sentence.",
      successSignal: "The learner connects four half-sized groups with 2 ÷ 1/2 = 4.",
    },
    teacherNote: "Ask for a group model before introducing keep-change-flip language again.",
  };
}
