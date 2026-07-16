# Devpost submission draft

## Project name

Lantern

## Tagline

See the thinking behind a wrong answer.

## Track

Education

## Short description

Lantern turns a learner's explanation into a misconception map, Socratic follow-up questions, and a concrete next exercise. It helps teachers respond to the mental model behind a wrong answer without giving away the answer.

## Inspiration

AI tutors are very good at producing answers. In education, that can short-circuit the most valuable part of learning: explaining why an approach made sense. Lantern starts from the learner's own words and treats an incorrect response as evidence of a current conceptual model.

## What it does

The Learner studio analyzes a problem and the learner's reasoning. It returns a likely misconception, a three-part concept map, three Socratic questions, a micro-exercise, and one teacher move. The Class map demonstrates how multiple reasoning traces can be grouped into misconception clusters and converted into a focused lesson recommendation.

## How it was built

Lantern is a React and Express application. The server uses the OpenAI Responses API with GPT-5.6. A Zod schema and Structured Outputs keep the analysis reliable for the product interface. The prompt prevents direct answer disclosure and requests age-neutral, non-clinical instructional language. A deterministic demo mode keeps the complete experience testable without exposing an API key.

## How Codex helped

Codex was used for the majority of the implementation. It translated the product concept into a working full-stack prototype, implemented the GPT-5.6 schema and prompt, created responsive student and teacher views, added tests, and verified the full experience in a browser at desktop and mobile sizes.

## Challenges

The central product challenge was avoiding an answer machine disguised as a tutor. The output contract was designed around evidence, conceptual bridges, questions, and small exercises. The second challenge was keeping the demo reliable while protecting credentials, which led to a clearly labeled no-key demo mode.

## Accomplishments

- A complete reasoning-to-intervention flow that is easy to demonstrate in under three minutes
- Stable GPT-5.6 outputs through a structured schema
- A class-level view that connects individual diagnosis to teacher action
- A responsive, accessible interface with loading, empty, error, and demo states
- Local tests and a production build with zero known package vulnerabilities

## What is next

The next version would accept image-based student work, let teachers confirm or revise a diagnosis, and build a privacy-preserving misconception timeline across assignments. Any school deployment would require stronger student-data controls, consent policies, and educator evaluation.

## Submission fields still needed

- Public deployment URL
- Public YouTube demo URL
- Public repository URL, or private repository shared with `testing@devpost.com` and `build-week-event@openai.com`
- Codex `/feedback` Session ID from the task where the majority of the core functionality was built
- Devpost team members, if any
