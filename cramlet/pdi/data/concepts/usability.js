registerConcept({
  id: "usability",
  oneLiner:
    "<b>Usability</b> is how well a system helps people reach their goals: learnability, effectiveness, productivity, retainability, satisfiability. Design <b>with</b> users: match their <b>mental models</b>, evaluate with heuristics and studies, and prototype cheaply first.",

  related: ["accessibility", "requirements", "gui"],

  summary: {
    keyPoints: [
      { lec: [16], kind: "key", html: "Five aspects: <b>Learnability</b> (easy the first time), <b>Effectiveness</b> (users can actually complete tasks), <b>Productivity</b> (fast once learned), <b>Retainability</b> (still usable after time away), <b>Satisfiability</b> (pleasant; builds on the others)." },
      { lec: [16], html: "CLI vs GUI: a CLI has low learnability and retainability but very high productivity for experts; a GUI is easy to learn and remember but slower for power users. Often offer both." },
      { lec: [16], kind: "key", html: "A <b>mental model</b> is the user’s picture of how the system works. Problems come when the interface doesn’t match it. Fixes: match the most common mental model, make the system’s actual behavior <b>visible</b> (preview effects, say when one action triggers others), or both." },
      { lec: [16], html: "<b>Personas</b> stand for real user groups: a tech-savvy power user who values productivity, and an older user who wants light-switch simplicity and values learnability and retainability." },
      { lec: [16], html: "Evaluate with <b>heuristic evaluation</b> (Nielsen’s 10), surveys/feedback, and <b>user studies</b>. Nielsen highlights: visibility of system status; match the real world; user control (undo, an exit); consistency; error prevention; recognition over recall; flexibility (shortcuts); minimalist design; good error messages; help." },
      { lec: [16], kind: "key", html: "<b>User-centered design</b>: design <i>with</i> users. Iterate understand → design → prototype → evaluate, increasing fidelity: <b>paper</b> prototype (a person “plays computer”) → <b>Wizard of Oz</b> (realistic UI, hidden human behind it) → working prototype → production." },
    ],
  },

  details: [
    {
      id: "aspects",
      title: "The five aspects of usability",
      lec: [16],
      html: `
        <ul>
          <li><b>Learnability</b>: how easily someone does the task the first time.</li>
          <li><b>Effectiveness</b>: whether users can complete tasks at all. Watch for “false completion” (they think they’re done but aren’t) and features nobody can find.</li>
          <li><b>Productivity</b>: how fast an experienced user works.</li>
          <li><b>Retainability</b>: how well people stay proficient after time away.</li>
          <li><b>Satisfiability</b>: how pleasant it is: do users feel in control, would they recommend it? The hardest to measure; the culmination of the other four.</li>
        </ul>`,
    },
    {
      id: "mental-models",
      title: "Mental models and personas",
      lec: [16],
      html: `
        <p>Users build an internal model of how the system works. If pressing “Away” also secretly locks the doors and lowers the heat, users whose model is “Away = lights off” get surprised.</p>
        <p>Strategies: (1) match the most common mental model; (2) make the real behavior visible: show what will happen, announce side effects; (3) both.</p>
        <p>Stakeholders can be <b>direct</b> (people who use it: primary users, admins) or <b>indirect</b> (device makers, aggregators). <b>Personas</b> are concrete, named representatives of user groups that keep the team designing for real needs.</p>`,
    },
    {
      id: "evaluate",
      title: "Evaluating usability",
      lec: [16],
      html: `
        <p><b>Heuristic evaluation</b>: experts check the UI against Nielsen’s 10 heuristics (visibility of system status, match between system and real world, user control and freedom, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency of use, aesthetic and minimalist design, help users recognize/diagnose/recover from errors, help and documentation).</p>
        <p><b>Surveys and feedback</b> scale cheaply. <b>User studies</b> (watching real people do real tasks) find what experts miss.</p>`,
    },
    {
      id: "ucd",
      title: "User-centered design and prototypes",
      lec: [16],
      html: `
        <p>Design <b>with</b> users, not just <b>for</b> them, iterating: understand → design → prototype → evaluate.</p>
        <ul>
          <li><b>Paper prototype</b>: sketches made in minutes; a person plays the computer. Users happily criticize paper.</li>
          <li><b>Wizard of Oz</b>: a realistic-looking UI where a hidden human produces the system’s responses.</li>
          <li><b>Working prototype</b>: real UI, simulated back end.</li>
          <li><b>Production</b>.</li>
        </ul>
        <p>AI can generate UI code, sample data and variations, but it can’t replace watching real users, and by default it designs for an “average” user. UCD also uncovers requirements and edge cases.</p>`,
    },
  ],

  flashcards: [
    { front: "Five usability aspects", back: "Learnability, Effectiveness, Productivity, Retainability, Satisfiability." },
    { front: "Retainability", back: "How well users remain proficient after time away." },
    { front: "CLI vs GUI", back: "CLI: low learnability, high expert productivity. GUI: high learnability and retainability, medium productivity." },
    { front: "Mental model", back: "The user’s internal picture of how the system works." },
    { front: "Wizard-of-Oz prototype", back: "Realistic UI with a hidden human producing the responses." },
    { front: "Paper prototype", back: "Quick sketches; a person plays the computer. Cheap and invites criticism." },
    { front: "Recognition over recall", back: "Show options instead of making users remember commands." },
  ],

  quiz: [
    {
      type: "mc", lec: [16],
      q: "Users who haven’t opened the app in two months can’t remember how to set up a schedule. Which aspect is weak?",
      options: ["Retainability", "Productivity", "Learnability", "Satisfiability only"],
      answer: 0,
      whys: [null, "Productivity is about speed once learned.", "Learnability is about the very first use.", "Satisfiability may suffer, but the core issue is retaining skill."],
      explain: "Retainability = proficiency after time away.",
    },
    {
      type: "mc", lec: [16],
      q: "A team tests a voice assistant idea by having a hidden teammate type the assistant’s replies. What is this?",
      options: ["A Wizard-of-Oz prototype", "A paper prototype", "A production release", "A heuristic evaluation"],
      answer: 0,
      whys: [null, "Paper prototypes are sketches.", "Nothing real is built yet.", "No heuristics are being checked."],
      explain: "A realistic front with a human behind the curtain.",
    },
    {
      type: "tf", lec: [16],
      q: "True or false: a command-line interface typically has higher expert productivity but lower learnability than a GUI.",
      answer: true,
      explain: "That’s why many tools offer both.",
    },
  ],
});
