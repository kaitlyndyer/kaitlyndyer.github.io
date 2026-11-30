registerConcept({
  id: "debugging",
  oneLiner:
    "Debug like a scientist: <b>observe → hypothesize → predict → test</b>, and repeat. Good test suites are <b>fast, deterministic, independent and readable</b>.",

  related: ["testing", "testability", "program-understanding"],

  summary: {
    keyPoints: [
      { lec: [11], kind: "key", html: "<b>Scientific debugging</b>: observe the failure, form a specific <b>hypothesis</b> (“<code>notes</code> is set to null in the constructor”), <b>predict</b> what you’d see if it’s true, <b>test</b> it (a breakpoint, a targeted test), then refine." },
      { lec: [11], html: "Compare with weaker habits: <b>trial and error</b> (change things until it works), scattering <b>print statements</b> with no hypothesis, or <b>rubber-duck</b> debugging (explaining code line by line to clarify your thinking; useful, but not the same thing)." },
      { lec: [11], kind: "key", html: "Good tests are <b>F</b>ast, <b>D</b>eterministic (no real clock, randomness, HashSet order, network), <b>I</b>ndependent (no shared static state; set up fresh in <code>@BeforeEach</code>), and <b>R</b>eadable (behavior names; Given / When / Then)." },
      { lec: [11], kind: "warn", html: "A test that sometimes passes and sometimes fails (<b>flaky</b>) usually depends on time, randomness, ordering, shared state, or an external service." },
    ],
  },

  details: [
    {
      id: "scientific",
      title: "The scientific method for bugs",
      lec: [11],
      html: `
        <ol>
          <li><b>Observe</b>: what exactly goes wrong? (A <code>Recipe</code> has a null <code>notes</code> field.)</li>
          <li><b>Hypothesize</b>: one specific, checkable cause. (“The constructor never assigns <code>notes</code>.”)</li>
          <li><b>Predict</b>: if that’s true, what will you see? (“Right after construction, <code>notes</code> is null.”)</li>
          <li><b>Test</b>: run an experiment that could prove you wrong: a breakpoint in the constructor, or a small unit test.</li>
          <li><b>Repeat</b> with a new hypothesis if the prediction failed.</li>
        </ol>
        <p class="callout key">The giveaway on exam questions: a stated <b>hypothesis</b> followed by a targeted <b>experiment</b> (like a breakpoint at the suspected spot) = the scientific method.</p>`,
    },
    {
      id: "other-styles",
      title: "Other debugging styles",
      lec: [11],
      html: `
        <ul>
          <li><b>Trial and error</b>: random edits until the symptom disappears. Often “fixes” the wrong thing.</li>
          <li><b>Print-statement debugging</b>: adding prints. Fine as an experiment if it tests a hypothesis; weak if scattered blindly.</li>
          <li><b>Rubber-duck debugging</b>: explaining the code line by line, out loud or in writing, until you notice the mistake.</li>
        </ul>`,
    },
    {
      id: "suites",
      title: "What makes a good test suite",
      lec: [11],
      html: `
        <ul>
          <li><b>Fast</b>: so you run them all the time.</li>
          <li><b>Deterministic</b>: the same result every run. Avoid the real clock, random numbers, relying on <code>HashSet</code>/<code>HashMap</code> iteration order, test execution order, and live external services.</li>
          <li><b>Independent</b>: tests don’t share state. No static fields that one test changes and another reads; set up fresh objects in <code>@BeforeEach</code>.</li>
          <li><b>Readable</b>: names that describe behavior (<code>heatsWhenBelowTarget</code>), structured as Given / When / Then (Arrange / Act / Assert).</li>
        </ul>`,
    },
  ],

  code: [
    {
      title: "Given / When / Then with a fresh setup",
      lec: [11],
      code: `class ThermostatTest {
    private Sensor sensor;
    private Hvac hvac;

    @BeforeEach
    void setUp() {                       // fresh objects for every test: independent
        sensor = mock(Sensor.class);
        hvac = mock(Hvac.class);
    }

    @Test
    void heatsWhenBelowTarget() {        // behavior name: readable
        when(sensor.read("den")).thenReturn(60.0);           // Given
        new Thermostat(sensor, hvac).adjustTo(70.0, "den");  // When
        verify(hvac).setMode(Mode.HEATING, "den");           // Then
    }
}`,
    },
  ],

  flashcards: [
    { front: "Scientific debugging steps", back: "Observe → hypothesize → predict → test → repeat." },
    { front: "Hypothesis + a breakpoint at the suspected line is…", back: "The scientific method applied to debugging." },
    { front: "Rubber-duck debugging", back: "Explaining your code line by line until you spot the mistake." },
    { front: "F-D-I-R", back: "Good tests are Fast, Deterministic, Independent, Readable." },
    { front: "Common causes of flaky tests", back: "Real time, randomness, hash ordering, test order, shared static state, external services." },
    { front: "Given / When / Then", back: "Set up the situation, do the action, check the result (Arrange / Act / Assert)." },
  ],

  quiz: [
    {
      type: "mc", lec: [11],
      q: "A <code>Playlist</code> shows 0 songs after loading. The developer guesses “<code>load()</code> reads the wrong file path,” predicts the path variable will be wrong, and sets a breakpoint to check it. This is:",
      options: ["The scientific method: observe, hypothesize, predict, test", "Print-statement debugging: inspect a variable’s value", "Rubber-duck debugging: talk through what load() does", "Trial and error: try the most likely fix first"],
      answer: 0,
      whys: [null, "A breakpoint can look like inspection, but it’s testing a stated prediction.", "Nothing is being explained line by line.", "There’s no fix being tried, just a hypothesis being checked."],
      explain: "A hypothesis plus an experiment designed to check it.",
    },
    {
      type: "mc", lec: [11],
      q: "A test passes alone but fails when the whole suite runs. What’s the most likely cause?",
      options: ["Tests share static state, so they aren’t independent", "The suite runs tests in parallel, so timing differs", "@BeforeEach runs only once for the whole suite", "Other tests’ mocks replace this test’s mocks"],
      answer: 0,
      whys: [null, "Parallelism can cause it, but the classic cause is shared static state.", "@BeforeEach runs before every test.", "Each test creates its own mocks."],
      explain: "Another test leaves state behind. Make each test set up its own objects.",
    },
    {
      type: "tf", lec: [11],
      q: "True or false: asserting on the iteration order of a <code>HashSet</code> can make a test non-deterministic.",
      answer: true,
      explain: "Hash ordering isn’t specified. Use a sorted or ordered collection, or compare as sets.",
    },
  ],
});
