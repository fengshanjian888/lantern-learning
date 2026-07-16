# Lantern

Lantern turns a learner's explanation into a misconception map, Socratic follow-up questions, and a small next exercise. It is designed to help teachers respond to the idea behind a wrong answer without giving away the answer.

Built for the OpenAI Build Week Education track with Codex and GPT-5.6.

## Why it matters

Most AI tutoring tools optimize for producing an answer. Lantern treats a wrong answer as evidence of a learner's current mental model. The learner view supports a single reasoning trace. The teacher view groups similar traces into actionable misconception clusters.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:4173`.

The app works without an API key using a clearly labeled demo response. For live GPT-5.6 analysis, add your OpenAI API key to `.env`:

```env
OPENAI_API_KEY=your_api_key_here
```

## Verify

```bash
npm test
npm run build
npm start
```

## How GPT-5.6 is used

The server calls the OpenAI Responses API with `gpt-5.6`. Structured Outputs enforce a stable analysis shape for the interface. The prompt explicitly prevents direct answer disclosure and asks for:

- a likely misconception and supporting evidence
- a three-node concept map
- three Socratic follow-up questions
- one concrete micro-exercise
- one practical teacher move

The relevant implementation is in `server.mjs`.

## How Codex accelerated the build

Codex was used to translate the product concept into a runnable full-stack prototype, implement the GPT-5.6 structured response schema, build the responsive interface, and create verification tests. Product decisions were kept visible in the repository so judges can trace the implementation.

## Demo flow

1. Open Learner studio.
2. Keep the sample fraction problem or enter a new problem and learner explanation.
3. Select **Map the misconception**.
4. Explain the diagnosis, concept map, next questions, and micro-exercise.
5. Open Class map to show how individual traces become a teacher action.

## Privacy and limitations

This prototype does not persist learner data. Do not enter personally identifiable student information. The analysis is an instructional hypothesis for a teacher to review, not a clinical or psychological assessment.

## License

MIT
