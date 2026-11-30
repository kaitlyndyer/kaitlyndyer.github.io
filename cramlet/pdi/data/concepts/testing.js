registerConcept({
  id: "testing",
  oneLiner:
    "A <b>test double</b> is a type-compatible stand-in for a real dependency. A <b>stub</b> feeds the code canned answers; a <b>mock/spy</b> records calls so the test can check them with <code>verify</code>.",

  related: ["testability", "debugging", "architecture"],

  summary: {
    keyPoints: [
      { lec: [11], html: "Three layers of tests: <b>unit</b> (one class in isolation: fast, pinpoints bugs, lots of them), <b>integration</b> (components together: slower, harder to debug, some), <b>end-to-end</b> (the whole system as a user would: valuable but slow, expensive and flaky, few)." },
      { lec: [11], kind: "key", html: "<b>Stub</b>: returns canned answers so the code under test can run (a sensor that always reads 65.0). <b>Fake</b>: a simplified but working implementation (an in-memory store, a notifier that appends to a list). <b>Spy</b>: records how it was called so the test can check later." },
      { lec: [11], kind: "key", html: "Mockito: <code>mock(X.class)</code> makes a double, <code>when(m.call(..)).thenReturn(v)</code> <b>stubs</b> it (sets up input), and <code>verify(m).call(..)</code> <b>checks</b> a call happened, exactly once with those arguments by default (checks output)." },
      { lec: [11], html: "A double’s <b>role</b> is decided by how the test uses it: if the test only uses <code>when/thenReturn</code> on it, it’s acting as a stub; if the test <code>verify</code>s it, it’s acting as a mock." },
      { lec: [11], html: "Unstubbed calls on a Mockito mock return a default: <code>0</code>, <code>false</code>, or <code>null</code> (empty collections for collection types). Matchers: <code>anyString()</code>, <code>eq(..)</code>, <code>argThat(lambda)</code>." },
      { lec: [11], kind: "warn", html: "Over-mocking gives <b>false confidence</b>: every unit test passes, but the real parts may not fit together. Keep some integration tests. Also: don’t mock the thing you’re testing, and verifying exact calls makes tests break on harmless refactors." },
      { lec: [11], html: "Use doubles when the real thing is <b>slow, unreliable, or unavailable</b>, to <b>simulate errors</b>, to <b>verify interactions</b>, or to <b>avoid side effects</b> (sending emails, charging cards)." },
    ],
    compare: {
      head: ["", "Stub", "Fake", "Mock / Spy"],
      rows: [
        ["What it does", "Returns canned answers", "Works, but simplified", "Records the calls it gets"],
        ["Used for", "<b>Input</b>: feeding the code under test", "Standing in for heavy infrastructure", "<b>Output</b>: checking the code called it right"],
        ["Mockito", "<code>when(..).thenReturn(..)</code>", "(write a small class)", "<code>verify(..)</code>"],
        ["Example", "Sensor that always reads 65.0", "In-memory database", "Checking <code>hvac.activate(\"den\")</code> was called"],
      ],
    },
  },

  details: [
    {
      id: "layers",
      title: "Unit, integration, and end-to-end tests",
      lec: [11],
      html: `
        <ul>
          <li><b>Unit tests</b> check one class in isolation. They’re fast, and when one fails you know exactly where the bug is. Write lots of them.</li>
          <li><b>Integration tests</b> check that components work together: data formats, protocols, timing. They’re slower and a failure is harder to trace. Write some.</li>
          <li><b>End-to-end (E2E) tests</b> drive the whole system the way a user would. They catch what users would see, but they’re slow, expensive and often flaky. Write a few.</li>
        </ul>
        <p>Test doubles are what make true <b>unit</b> tests possible: they cut the class off from its real collaborators.</p>`,
    },
    {
      id: "doubles",
      title: "Stubs, fakes, and spies",
      lec: [11],
      html: `
        <p>A <b>test double</b> is any object that stands in for a real dependency during a test. It must be <b>type-compatible</b>: it implements the same interface, so the class under test can’t tell the difference.</p>
        <ul>
          <li><b>Stub</b>: hands back pre-set answers. A stub temperature sensor always returns 65.0, so you can test “heat when below target” without a real room.</li>
          <li><b>Fake</b>: a real but lightweight implementation, like a notification service that just appends messages to a list, or an in-memory database.</li>
          <li><b>Spy</b>: remembers how it was called (<code>wasActivateCalled()</code>), so the test can check afterward that the right thing happened.</li>
        </ul>
        <p class="callout key">The question to ask: does this double <b>feed data in</b> (stub) or let the test <b>check what came out</b> (mock/spy)?</p>
        <p>The lines are blurry in practice, and Mockito doesn’t really distinguish them: one <code>mock()</code> can be stubbed <i>and</i> verified.</p>`,
    },
    {
      id: "mockito",
      title: "Mockito: mock, when/thenReturn, verify",
      lec: [11],
      html: `
        <p>Mockito builds doubles at run time (using reflection), so you don’t hand-write stub classes.</p>
        <ul>
          <li><code>Sensor s = mock(Sensor.class);</code> creates a double that implements <code>Sensor</code>.</li>
          <li><code>when(s.read("den")).thenReturn(61.5);</code> <b>stubs</b> it: that call now returns 61.5.</li>
          <li><code>verify(hvac).activate("den");</code> <b>checks</b> that <code>activate("den")</code> was called <b>exactly once</b>. Use <code>verify(hvac, times(2))</code> or <code>never()</code> for other counts.</li>
        </ul>
        <p>Any call you didn’t stub returns a default: <code>0</code> for numbers, <code>false</code> for booleans, <code>null</code> for objects. <code>verify</code> doesn’t call anything real, and it doesn’t set up return values; it only inspects the calls the mock recorded.</p>
        <p>Argument matchers make checks less strict: <code>anyString()</code>, <code>eq("den")</code>, <code>argThat(t -&gt; t &gt; 70)</code>.</p>`,
    },
    {
      id: "when-to-mock",
      title: "When doubles help, and when they hurt",
      lec: [11],
      html: `
        <p><b>Advantages:</b> fast, deterministic, they isolate the bug to one class, and they make edge cases (a sensor failure, a timeout) easy to set up.</p>
        <p><b>Use them</b> when the real dependency is slow, unreliable or unavailable; to simulate errors; to verify interactions; and to avoid real side effects like sending emails or charging a card.</p>
        <p class="callout warn">The big risk of <b>only</b> testing with doubles is false confidence. Every unit test passes, yet the real components might not integrate (a wrong format, a wrong assumption about what the real service returns). Keep integration and E2E tests too.</p>
        <p>Other traps: don’t mock the class you’re testing; mock setup that’s more complicated than the code is a smell; verifying every exact call ties tests to implementation details, so renaming <code>activate</code> to <code>start</code> breaks tests even though behavior didn’t change; be careful mocking third-party types you don’t own.</p>`,
    },
    {
      id: "ai-tests",
      title: "Generating tests with AI",
      lec: [11],
      html: `
        <p>Only generate tests you can review. A sensible workflow: describe the behavior → plan the tests → review them → <b>check they fail when the code is broken</b> → sanity-check the mocks (is the stub returning something realistic?).</p>`,
    },
  ],

  code: [
    {
      title: "A stub and a mock in one Mockito test",
      lec: [11],
      code: `@Test
void coolsWhenAboveTarget() {
    Sensor sensor = mock(Sensor.class);          // will act as a STUB
    Hvac hvac = mock(Hvac.class);                // will act as a MOCK

    when(sensor.read("den")).thenReturn(80.0);   // input: canned answer

    Thermostat t = new Thermostat(sensor, hvac); // injected through the constructor
    t.adjustTo(70.0, "den");

    verify(hvac).setMode(Mode.COOLING, "den");   // output: was it called, once, like this?
    verify(hvac, never()).setMode(Mode.HEATING, "den");
}`,
    },
    {
      title: "Hand-written doubles",
      lec: [11],
      code: `// Stub: canned answer
class StubSensor implements Sensor {
    public double read(String room) { return 65.0; }
}

// Fake: simplified but working
class FakeNotifier implements Notifier {
    final List<String> log = new ArrayList<>();
    public void send(String msg) { log.add(msg); }
}

// Spy: remembers calls for the test to check
class SpyHvac implements Hvac {
    boolean activated = false;
    public void activate(String room) { activated = true; }
}`,
    },
  ],

  flashcards: [
    { front: "Test double", back: "A type-compatible stand-in for a real dependency, used in tests." },
    { front: "Stub", back: "Returns canned answers so the code under test can run. Feeds <b>input</b>." },
    { front: "Fake", back: "A simplified working implementation (in-memory DB, a notifier that logs to a list)." },
    { front: "Spy / mock (verified)", back: "Records the calls it receives so the test can check them. Checks <b>output</b>." },
    { front: "<code>when(x.f()).thenReturn(v)</code>", back: "Stubs the double: calling <code>f()</code> now returns v." },
    { front: "<code>verify(x).f(\"a\")</code>", back: "Asserts <code>f(\"a\")</code> was called on x, exactly once by default." },
    { front: "Unstubbed call on a Mockito mock returns…", back: "A default: 0, false, or null." },
    { front: "Main risk of testing only with doubles", back: "False confidence: tests pass even though real components don’t integrate." },
    { front: "Unit vs integration vs E2E", back: "One class isolated (many) · components together (some) · whole system as a user (few)." },
  ],

  quiz: [
    {
      type: "mc", lec: [11],
      code: `Clock clock = mock(Clock.class);
Lights lights = mock(Lights.class);
when(clock.hour()).thenReturn(22);

new NightMode(clock, lights).check();

verify(lights).dimAll(20);`,
      q: "In this test, what role is <code>clock</code> playing?",
      options: ["A stub: it supplies a canned value the code reads", "A mock checked with verify", "A fake: a working simplified clock", "An integration fixture"],
      answer: 0,
      whys: [null, "The test never verifies <code>clock</code>; it only stubs it.", "It has no working logic, just one canned answer.", "Nothing real is connected."],
      explain: "<code>clock</code> only feeds input with <code>when/thenReturn</code>. <code>lights</code> is the one being verified.",
    },
    {
      type: "mc", lec: [11],
      q: "What does <code>verify(lights).dimAll(20)</code> check?",
      options: ["That <code>dimAll(20)</code> was called on the mock exactly once", "That <code>dimAll</code> was configured to return 20 when called", "That <code>dimAll(20)</code> was called at least once, any number of times", "That the real lights connected to the mock dimmed to 20%"],
      answer: 0,
      whys: [null, "Return values are set with when/thenReturn, not verify.", "The default is exactly once; atLeastOnce() would be different.", "A mock has no real behavior."],
      explain: "By default <code>verify</code> means <code>times(1)</code> with those exact arguments.",
    },
    {
      type: "mc", lec: [11],
      q: "A Mockito mock of <code>Sensor</code> is never stubbed. What does <code>sensor.read(\"den\")</code> return if it returns a <code>double</code>?",
      options: ["0.0", "It throws an exception", "A random value", "null"],
      answer: 0,
      whys: [null, "Mockito mocks don’t throw for unstubbed calls.", "Mocks are deterministic.", "A primitive double can’t be null; the default is 0.0."],
      explain: "Unstubbed calls return defaults: 0 / false / null.",
    },
    {
      type: "mc", lec: [11],
      q: "Every unit test passes with mocks, but the app crashes when the real payment service is plugged in. What does this illustrate?",
      options: ["Test doubles can give false confidence about integration", "Mocks are too slow", "Mockito is broken", "Unit tests should never use interfaces"],
      answer: 0,
      whys: [null, "Speed isn’t the issue; the doubles didn’t behave like the real service.", "Mockito did exactly what it was told.", "Interfaces are what make the doubles possible."],
      explain: "Doubles only behave the way you assumed. Integration tests check the assumptions.",
    },
    {
      type: "tf", lec: [11],
      q: "True or false: end-to-end tests should be the most numerous tests because they are the most realistic.",
      answer: false,
      explain: "They’re valuable but slow, expensive and flaky. Write many unit tests, some integration tests, and few E2E tests.",
    },
    {
      type: "mc", lec: [11],
      q: "Which is a good reason to use a test double?",
      options: ["The real email service would actually send emails during the test", "You want to check the double’s own logic before the class uses it", "The class under test has no dependencies, so doubles isolate it further", "Doubles give a more realistic test than the real service would"],
      answer: 0,
      whys: [null, "Never test the double itself.", "With no dependencies there’s nothing to replace.", "Doubles are less realistic; their benefit is speed and control."],
      explain: "Avoiding side effects is one of the main reasons to use doubles.",
    },
  ],
});
