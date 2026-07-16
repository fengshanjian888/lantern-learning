import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon as ArrowRight,
  BackpackIcon as BookOpen,
  CheckIcon as Check,
  ExclamationTriangleIcon as Warning,
  GroupIcon as UsersThree,
  LightningBoltIcon as LightbulbFilament,
  MagicWandIcon as Flask,
  MixIcon as Brain,
  MoonIcon as Moon,
  PersonIcon as Student,
  QuestionMarkCircledIcon as CirclesThreePlus,
  ReaderIcon as ChalkboardTeacher,
  StarFilledIcon as Sparkle,
  SunIcon as Sun,
} from "@radix-ui/react-icons";

const sampleQuestion = "Maya says 2 ÷ 1/2 = 1 because division makes numbers smaller. Explain her reasoning.";
const sampleReasoning = "I divided 2 by 2 because the fraction has a 2 on the bottom. I got 1, which makes sense because division should make the number smaller.";

const clusters = [
  { name: "Division always shrinks", learners: 8, move: "Use a measurement model" },
  { name: "Denominator as divisor", learners: 5, move: "Connect symbols to groups" },
  { name: "Rule is stable", learners: 11, move: "Ask for an inverse check" },
];

function App() {
  const [view, setView] = useState("student");
  const [theme, setTheme] = useState("dark");
  const [question, setQuestion] = useState(sampleQuestion);
  const [reasoning, setReasoning] = useState(sampleReasoning);
  const [analysis, setAnalysis] = useState(null);
  const [mode, setMode] = useState("demo");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const ready = useMemo(() => question.trim() && reasoning.trim(), [question, reasoning]);

  async function analyze() {
    if (!ready) return;
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, reasoning }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Analysis failed.");
      setAnalysis(body.analysis);
      setMode(body.mode);
      setStatus("success");
    } catch (requestError) {
      setError(requestError.message);
      setStatus("error");
    }
  }

  return (
    <div className="app" data-theme={theme}>
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Lantern home">
          <span className="brand-mark"><LightbulbFilament /></span>
          <span>LANTERN</span>
        </a>

        <nav aria-label="Workspace">
          <button className={view === "student" ? "nav-item active" : "nav-item"} onClick={() => setView("student")}>
            <Student /> Learner studio
          </button>
          <button className={view === "teacher" ? "nav-item active" : "nav-item"} onClick={() => setView("teacher")}>
            <ChalkboardTeacher /> Class map
          </button>
        </nav>

        <div className="sidebar-note">
          <Brain />
          <p>Answers close a loop. Good questions reveal the model underneath.</p>
        </div>

        <button className="theme-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun /> : <Moon />}
          {theme === "dark" ? "Light theme" : "Dark theme"}
        </button>
      </aside>

      <main id="top">
        <header className="topbar">
          <div>
            <span className="course">MATHEMATICS / FRACTIONS</span>
            <h1>{view === "student" ? "See the thinking." : "See the class clearly."}</h1>
          </div>
          <div className="model-badge"><Sparkle /> GPT-5.6</div>
        </header>

        <AnimatePresence mode="wait">
          {view === "student" ? (
            <motion.section
              key="student"
              className="workspace"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <section className="input-panel" aria-labelledby="reasoning-heading">
                <div className="section-heading">
                  <div>
                    <h2 id="reasoning-heading">Trace a learner's reasoning</h2>
                    <p>Lantern looks for the idea that made the wrong answer feel right.</p>
                  </div>
                  <button className="sample-button" onClick={() => { setQuestion(sampleQuestion); setReasoning(sampleReasoning); setAnalysis(null); }}>
                    Load example
                  </button>
                </div>

                <label htmlFor="problem">Problem or prompt</label>
                <textarea id="problem" rows="3" value={question} onChange={(event) => setQuestion(event.target.value)} />

                <label htmlFor="reasoning">Learner's reasoning</label>
                <textarea id="reasoning" rows="5" value={reasoning} onChange={(event) => setReasoning(event.target.value)} />

                {error && <div className="error"><Warning /> {error}</div>}

                <button className="primary-button" disabled={!ready || status === "loading"} onClick={analyze}>
                  {status === "loading" ? "Mapping the reasoning..." : "Map the misconception"}
                  {status !== "loading" && <ArrowRight />}
                </button>
              </section>

              <section className="output-panel" aria-live="polite">
                {status === "loading" && <LoadingState />}
                {!analysis && status !== "loading" && <EmptyState />}
                {analysis && status !== "loading" && <Analysis analysis={analysis} mode={mode} />}
              </section>
            </motion.section>
          ) : (
            <TeacherView key="teacher" />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="orbit" aria-hidden="true">
        <span /><span /><span />
        <Brain />
      </div>
      <h2>A wrong answer is evidence.</h2>
      <p>Add the learner's own words. Lantern will map the misconception without giving away the answer.</p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <div className="skeleton wide" />
      <div className="skeleton medium" />
      <div className="skeleton map" />
      <div className="skeleton short" />
    </div>
  );
}

function Analysis({ analysis, mode }) {
  return (
    <motion.div className="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="analysis-status">
        <span><Check /> Reasoning mapped</span>
        <span>{mode === "live" ? "Live GPT-5.6" : "Demo response"}</span>
      </div>

      <div className="diagnosis">
        <span className="label">LIKELY MISCONCEPTION</span>
        <h2>{analysis.misconception}</h2>
        <p>{analysis.summary}</p>
      </div>

      <div className="concept-map" aria-label="Concept map">
        {analysis.conceptMap.map((node, index) => (
          <div className={`concept-node ${node.status}`} key={node.label}>
            <span>{node.label}</span>
            <strong>{node.detail}</strong>
            {index < analysis.conceptMap.length - 1 && <ArrowRight className="map-arrow" />}
          </div>
        ))}
      </div>

      <div className="analysis-grid">
        <section>
          <h3><CirclesThreePlus /> Ask next</h3>
          <ol>
            {analysis.socraticQuestions.map((question, index) => <li key={question}><span>{index + 1}</span>{question}</li>)}
          </ol>
        </section>
        <section className="micro-exercise">
          <h3><Flask /> Micro-exercise</h3>
          <p>{analysis.microExercise.prompt}</p>
          <small>Look for: {analysis.microExercise.successSignal}</small>
        </section>
      </div>

      <div className="teacher-note"><ChalkboardTeacher /><span><strong>Teacher move</strong>{analysis.teacherNote}</span></div>
    </motion.div>
  );
}

function TeacherView() {
  return (
    <motion.section className="teacher-view" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="class-hero">
        <div>
          <span className="label">CLASS SNAPSHOT</span>
          <h2>Fractions, period 3</h2>
          <p>24 learner explanations grouped by the conceptual model behind them.</p>
        </div>
        <div className="class-count"><strong>24</strong><span>reasoning traces</span></div>
      </div>

      <div className="teacher-layout">
        <section className="cluster-list">
          <h3><UsersThree /> Misconception clusters</h3>
          {clusters.map((cluster, index) => (
            <div className="cluster" key={cluster.name}>
              <span className="cluster-index">0{index + 1}</span>
              <div><strong>{cluster.name}</strong><small>{cluster.move}</small></div>
              <b>{cluster.learners}</b>
            </div>
          ))}
        </section>

        <section className="lesson-move">
          <BookOpen />
          <span className="label">RECOMMENDED NEXT MOVE</span>
          <h3>Start with groups, not the rule.</h3>
          <p>Pair a two-cup visual with half-cup scoops. Ask learners to predict the number of groups before writing symbols.</p>
          <button>Open 8-minute lesson <ArrowRight /></button>
        </section>
      </div>
    </motion.section>
  );
}

export default App;
