registerConcept({
  id: "accessibility",
  oneLiner:
    "<b>Accessibility</b>: the software works for people with disabilities. <b>Inclusivity</b>: it works across all human diversity. Follow WCAG’s <b>POUR</b> principles, support assistive technology, and test with real users, since automated checkers catch only a fraction.",

  related: ["usability", "gui"],

  summary: {
    keyPoints: [
      { lec: [19], html: "<b>Accessibility</b> = usable by people with disabilities (visual, hearing, motor, cognitive); often a <b>legal</b> requirement. <b>Inclusivity</b> = usable across age, culture, language, expertise and situations; a social/business requirement. They overlap on a spectrum." },
      { lec: [19], html: "<b>Curb-cut effect</b>: designing for the margins helps everyone: captions in noisy places, keyboard shortcuts for power users, plain language, high contrast in sunlight." },
      { lec: [19], kind: "key", html: "WCAG’s <b>POUR</b>: <b>Perceivable</b> (don’t rely on one sense: color + text/shape), <b>Operable</b> (multiple ways to input: not only a precise drag), <b>Understandable</b> (plain language that matches mental models), <b>Robust</b> (works with assistive tech: expose role and state)." },
      { lec: [19], html: "Assistive tech: <b>screen readers</b> (need semantic structure and labels), <b>keyboard navigation</b> (Tab, Enter, arrows, Escape; visible, logical focus), <b>voice control</b> (“click Import” needs visible labels that match accessible names)." },
      { lec: [19], html: "Support them with semantic widgets, text alternatives (alt text, labels on icon buttons), full keyboard operation, focus management (focus moves into a dialog and back to the opener on close), and announcing dynamic changes." },
      { lec: [19], kind: "warn", html: "Evidence: automated checkers are fast but catch only ~<b>30%</b> of issues and can’t judge the experience; expert review catches more; testing <b>with disabled users</b> is the ground truth. A compliance checklist or a blindfold “empathy exercise” is <b>not</b> evidence of accessibility." },
    ],
  },

  details: [
    {
      id: "spectrum",
      title: "Accessibility vs. inclusivity",
      lec: [19],
      html: `
        <ul>
          <li>Blind user with a screen reader → accessibility.</li>
          <li>Older user with small touch targets → both.</li>
          <li>Reading a phone in bright sunlight → situational accessibility.</li>
          <li>A user who prefers step-by-step wizards → inclusivity.</li>
          <li>Idioms that confuse a non-native speaker → inclusivity.</li>
        </ul>`,
    },
    {
      id: "pour",
      title: "POUR in practice",
      lec: [19],
      html: `
        <ul>
          <li><b>Perceivable</b>: difficulty shown only as green/red → add text labels or shapes.</li>
          <li><b>Operable</b>: a slider that needs a precise drag excludes users with tremors → add a text field or +/− buttons.</li>
          <li><b>Understandable</b>: “Parse OCR output to Recipe model” → “Convert photo to recipe.”</li>
          <li><b>Robust</b>: a custom-drawn toggle that a screen reader can’t identify → use a standard widget or set its accessible role and state.</li>
        </ul>`,
    },
    {
      id: "evidence",
      title: "How do you know it’s accessible?",
      lec: [19],
      html: `
        <ul>
          <li><b>Automated testing</b>: fast, cheap, repeatable, but catches roughly 30% of issues, gives false positives, and can’t judge the experience.</li>
          <li><b>Expert heuristic evaluation</b>: catches more, including workflow problems, but depends on the evaluator’s expertise.</li>
          <li><b>Evaluation with disabled users</b>: the ground truth, but costly and harder to recruit for.</li>
        </ul>
        <p class="callout warn">Passing an automated checker ≠ accessible. A “WCAG compliant” checklist without testing isn’t evidence. Simulations (“we tried it blindfolded”) show how sighted people experience sudden vision loss, not how blind users actually work.</p>`,
    },
  ],

  flashcards: [
    { front: "POUR", back: "Perceivable, Operable, Understandable, Robust (WCAG)." },
    { front: "Accessibility vs inclusivity", back: "Disabilities (often legal) vs all human diversity (social/business)." },
    { front: "Curb-cut effect", back: "Designing for people at the margins benefits everyone." },
    { front: "Share of issues automated checkers catch", back: "Roughly 30%." },
    { front: "Ground truth for accessibility", back: "Evaluation with disabled users." },
    { front: "Focus management for a dialog", back: "Move focus into the dialog; return it to the opener when it closes." },
    { front: "Color-only status indicator violates…", back: "Perceivable: add text or shapes." },
  ],

  quiz: [
    {
      type: "mc", lec: [19],
      q: "Errors in a form are shown only by turning the field’s border red. Which POUR principle is violated?",
      options: ["Perceivable", "Operable", "Understandable", "Robust"],
      answer: 0,
      whys: [null, "Input methods aren’t the issue.", "The wording isn’t the issue.", "Assistive-tech compatibility could also suffer, but the core issue is relying on color alone."],
      explain: "Don’t rely on a single sense; add an icon and text.",
    },
    {
      type: "mc", lec: [19],
      q: "A team runs an automated accessibility checker, gets zero errors, and declares the app accessible. What’s wrong?",
      options: ["Automated tools catch only a fraction of issues and can’t judge the real experience", "Nothing: an automated checker tests every WCAG criterion, so zero errors means compliant", "They should also have run the checker on every screen size before deciding", "They should have confirmed it by testing the app blindfolded themselves"],
      answer: 0,
      whys: [null, "Checkers cover only about 30% of issues.", "More automated runs still miss what automation can’t judge.", "Simulations aren’t valid evidence; test with disabled users."],
      explain: "Combine with expert review and testing with disabled users.",
    },
    {
      type: "tf", lec: [19],
      q: "True or false: a volume slider that can only be set by dragging precisely violates the Operable principle.",
      answer: true,
      explain: "Offer another input method, like +/− buttons or a text field.",
    },
  ],
});
