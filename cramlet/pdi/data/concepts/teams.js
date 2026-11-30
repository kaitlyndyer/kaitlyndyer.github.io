registerConcept({
  id: "teams",
  oneLiner:
    "Software is a team sport: communication costs grow fast (<b>Brooks’ Law</b>), so teams need shared knowledge, <b>HRT</b> (humility, respect, trust), a charter, and good Git/PR/review habits.",

  related: ["ai-agents", "requirements"],

  summary: {
    keyPoints: [
      { lec: [13], html: "The “10x engineer” is a myth: one person’s output has a ceiling, the needed skills are broad, and a brilliant developer who doesn’t communicate can lower the whole team’s productivity. Diverse perspectives catch blind spots." },
      { lec: [13], kind: "key", html: "<b>Brooks’ Law</b>: “Adding manpower to a late software project makes it later.” A team of <i>n</i> has <b>n(n−1)/2</b> communication paths: 4 people → 6, 8 → 28, 16 → 120." },
      { lec: [13], html: "Foundations: scalable knowledge sharing (documentation beats repeating yourself 1:1), conflict resolution (agree on facts, focus on the issue not the person), accountability (own commitments, flag problems early), seeking feedback, and <b>HRT: Humility, Respect, Trust</b>." },
      { lec: [13], html: "A <b>team charter</b> agrees on communication channels, availability, how decisions are made and recorded, who does what, and how conflicts get resolved." },
      { lec: [13], html: "<b>Pair programming</b>: the <b>driver</b> types; the <b>navigator</b> reviews and thinks ahead; switch often." },
      { lec: [13], kind: "key", html: "Git workflow: <code>main</code> stays stable; work on a <b>branch per feature</b>; merge via <b>pull requests</b> that are small (reviewable in 15–30 min), link the issue (“Fixes #42”), and explain <i>why</i>. <b>CI</b> runs tests on every push and can block merges." },
      { lec: [13], html: "Code review with HRT: “Have you considered a HashMap here? Lookups would be O(1)” instead of “This is wrong.” Good bug reports: specific title, numbered steps to reproduce, expected vs. actual, environment." },
    ],
  },

  details: [
    {
      id: "brooks",
      title: "Brooks’ Law and communication paths",
      lec: [13],
      html: `
        <p>Every pair of people is a possible communication path: <b>n(n−1)/2</b>. Doubling a team from 8 to 16 grows paths from 28 to 120. New people also need ramp-up time from existing members. So adding people to a late project usually makes it later.</p>`,
    },
    {
      id: "foundations",
      title: "Team foundations and HRT",
      lec: [13],
      html: `
        <ul>
          <li><b>Knowledge sharing that scales</b>: 1:1 &lt; 1:many &lt; written documentation.</li>
          <li><b>Conflict resolution</b>: agree on the facts first, keep a move-forward mindset, focus on the issue, not the person.</li>
          <li><b>Accountability</b>: own your commitments, communicate early when you’re stuck, focus on outcomes rather than effort.</li>
          <li><b>Seeking feedback</b>: ask specific questions of the right people, and don’t get defensive.</li>
          <li><b>HRT</b>: Humility, Respect, Trust.</li>
        </ul>`,
    },
    {
      id: "git",
      title: "Branches, pull requests, reviews, CI",
      lec: [13],
      html: `
        <ul>
          <li><code>main</code> is stable and production-ready. Each feature gets its own branch; abandoned branches never touch main.</li>
          <li><b>Pull requests</b> are a checkpoint: require them, assign reviewers. Keep them small, link the issue, write meaningful commit messages, explain the why.</li>
          <li><b>Issues</b> track problems: clear title, numbered reproduction steps, expected vs. actual behavior, environment, screenshots.</li>
          <li><b>Continuous integration</b> (e.g., GitHub Actions) runs style checks and tests on every push and can block a merge.</li>
        </ul>`,
    },
  ],

  flashcards: [
    { front: "Brooks’ Law", back: "Adding people to a late software project makes it later." },
    { front: "Communication paths for n people", back: "n(n−1)/2 (e.g., 6 people → 15)." },
    { front: "HRT", back: "Humility, Respect, Trust." },
    { front: "Driver vs navigator", back: "Driver types; navigator reviews and strategizes. Switch regularly." },
    { front: "Good PR habits", back: "Small (15–30 min review), linked issue, meaningful commits, explain why." },
    { front: "CI", back: "Automatically runs checks/tests on pushes; can block merges." },
    { front: "Team charter", back: "Agreement on communication, availability, decisions, division of work, conflict resolution." },
  ],

  quiz: [
    {
      type: "mc", lec: [13],
      q: "How many communication paths does a team of 6 have?",
      options: ["15", "6", "12", "36"],
      answer: 0,
      whys: [null, "That’s just the head count.", "That’s 6 × 2.", "That’s 6 × 6 (counts each pair twice plus self-pairs)."],
      explain: "6 × 5 / 2 = 15.",
    },
    {
      type: "mc", lec: [13],
      q: "Which review comment best reflects HRT?",
      options: ["“Have you considered a Set here? It would prevent duplicates.”", "“Use a Set here. A List allows duplicates, which is a bug.”", "“This should obviously be a Set; please read the docs.”", "“LGTM!” after a quick skim, to keep the PR moving"],
      answer: 0,
      whys: [null, "Correct but blunt: an instruction, with no room for the author’s reasoning.", "“Obviously” and “read the docs” are condescending, the opposite of humility and respect.", "Approving without reading isn’t trust; it skips the review."],
      explain: "Specific, issue-focused, respectful.",
    },
    {
      type: "tf", lec: [13],
      q: "True or false: Brooks’ Law says adding developers to a late project usually speeds it up.",
      answer: false,
      explain: "It usually makes it later: more communication paths plus ramp-up time.",
    },
  ],
});
