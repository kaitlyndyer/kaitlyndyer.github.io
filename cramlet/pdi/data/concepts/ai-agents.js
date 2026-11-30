registerConcept({
  id: "ai-agents",
  oneLiner:
    "AI coding agents are powerful <b>tools</b>, not replacements: you supply context and judgment, and you must be able to <b>evaluate</b> what they produce. Accepting output you can’t judge is the <b>“vibe coding” trap</b>.",

  related: ["teams", "testing", "requirements"],

  summary: {
    keyPoints: [
      { lec: [12], html: "An LLM predicts likely next tokens from patterns. Its <b>context</b> is everything it can see in the session. A coding agent lives in the IDE, reads your files, and iterates using compiler errors, linters and tests." },
      { lec: [12], html: "<b>Strengths</b>: common patterns, syntax, translating between domains, natural language, quick prototypes. <b>Limits</b>: limited context window, training cutoff, little project-specific knowledge, <b>hallucination</b>, weak grasp of design rationale. Those limits resemble an inexperienced developer, so experienced developers <b>delegate, steer, verify and supervise</b>." },
      { lec: [12], kind: "key", html: "Workflow: <b>Identify</b> what the AI needs → <b>Engage</b> with a clear prompt → <b>Evaluate</b> the output → <b>Calibrate</b> with feedback → <b>Tweak</b> to your standards → <b>Finalize</b> and document decisions." },
      { lec: [12], html: "Good prompts give context at the right level, success criteria, the process to follow, and explicit deliverables. Each new chat starts from zero; keep shared artifacts (PLAN.md, DESIGN.md, DECISIONS.md) in version control." },
      { lec: [12], kind: "warn", html: "<b>Vibe coding</b>: judging AI code only by running it (“it runs, ship it”; “it broke, describe the error, try again”) without understanding it or applying domain knowledge. It leads to code you can’t debug, maintain, or give good feedback on." },
      { lec: [12], kind: "key", html: "Red flags: if you <b>can’t evaluate</b> the output, stop. If you can evaluate but can’t get it right after several tries (can’t <b>calibrate</b>), stop and change approach. Ask: “Could I do this myself, given time?” If not, you’re building <b>learning debt</b> and risk deskilling." },
    ],
  },

  details: [
    {
      id: "what",
      title: "What an AI agent is (and isn’t)",
      lec: [12],
      html: `
        <p>AI is one more tool in a long line (compilers, linters, version control). It changes the developer’s role rather than removing it: someone still has to understand the socio-technical context, the goals, and the trade-offs.</p>
        <p>Using a chat model directly means copying code back and forth and managing context by hand. A <b>coding agent</b> works inside the IDE: it can read the project, propose edits, and loop on compile errors and test results.</p>`,
    },
    {
      id: "workflow",
      title: "Identify · Engage · Evaluate · Calibrate · Tweak · Finalize",
      lec: [12],
      html: `
        <ol>
          <li><b>Identify</b> what the AI needs to know (top-down, bottom-up, from artifacts, by exploring the domain).</li>
          <li><b>Engage</b>: prompt clearly: context, success criteria, process, deliverables. Too little context → generic output; too much → the important parts get lost.</li>
          <li><b>Evaluate</b>: code review, compare against design artifacts, run tests, check domain correctness.</li>
          <li><b>Calibrate</b>: give specific feedback and iterate.</li>
          <li><b>Tweak</b> the result to your team’s standards.</li>
          <li><b>Finalize</b>: document decisions so the “why” isn’t lost.</li>
        </ol>`,
    },
    {
      id: "vibe",
      title: "The vibe-coding trap and learning debt",
      lec: [12],
      html: `
        <p><b>Vibe coding</b> means evaluating AI-generated code only by whether it runs. You can’t troubleshoot what you don’t understand, so progress collapses as the project grows, and maintenance suffers: outdated practices, unexamined code, lost intent, unclear attribution.</p>
        <p class="callout warn">Classic exam scenario: someone has an agent generate a whole module (say, authentication) and ships it without reviewing it or understanding how it works. That’s the vibe-coding trap, not “effective productivity.”</p>
        <p>Pay the <b>learning tax</b>: implement some things by hand so you can judge the AI’s work. If you couldn’t do the task yourself given time, you’re accumulating <b>learning debt</b>.</p>`,
    },
  ],

  flashcards: [
    { front: "Vibe coding", back: "Accepting AI code judged only by whether it runs, without understanding or domain evaluation." },
    { front: "The six workflow steps", back: "Identify → Engage → Evaluate → Calibrate → Tweak → Finalize." },
    { front: "You can’t evaluate the AI’s output. What now?", back: "Stop. Learn the topic or get help; don’t accept it blindly." },
    { front: "You can evaluate but can’t calibrate after many tries", back: "Stop and change approach (do it by hand, talk to stakeholders)." },
    { front: "Learning debt", back: "Relying on AI for things you couldn’t do yourself, risking deskilling." },
    { front: "Main AI limits", back: "Context window, training cutoff, little project context, hallucination, weak design rationale." },
    { front: "Why keep PLAN.md / DECISIONS.md?", back: "Each chat starts fresh; shared artifacts carry context and the “why.”" },
  ],

  quiz: [
    {
      type: "mc", lec: [12],
      q: "A student has an agent write their whole payment module, sees that it runs, and submits it without reading it. This best describes:",
      options: ["The vibe-coding trap", "Effective delegation", "Pair programming with AI", "Test-driven development"],
      answer: 0,
      whys: [null, "Delegation still requires evaluating the result.", "Pairing means actively reviewing.", "No tests or evaluation."],
      explain: "Judging AI code only by whether it runs.",
    },
    {
      type: "mc", lec: [12],
      q: "You can’t tell whether the AI’s concurrency code is correct. What does the lecture say to do?",
      options: ["Stop and build understanding (or get help) before relying on it", "Accept it if the tests you didn’t write pass", "Ask the AI if it’s correct and trust its answer", "Ship it and fix bugs later"],
      answer: 0,
      whys: [null, "You still can’t evaluate those tests.", "The AI can be confidently wrong.", "That’s vibe coding."],
      explain: "Can’t evaluate → stop.",
    },
    {
      type: "tf", lec: [12],
      q: "True or false: each new chat with an AI assistant remembers your earlier conversations’ design decisions.",
      answer: false,
      explain: "Each session starts fresh; keep decisions in artifacts like DESIGN.md and DECISIONS.md.",
    },
  ],
});
