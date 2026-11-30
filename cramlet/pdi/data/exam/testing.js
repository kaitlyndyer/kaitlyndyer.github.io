// Exam questions for Test Doubles & Mockito (lecture 11). See ../../../course/exam.js for the format.
registerExam("testing", [
  {
    id: "mc-role-reminder-stub", type: "mc", lec: [11], sec: "doubles",
    code: `@Test
void remindsWhenPillMissed() {
    Calendar cal = mock(Calendar.class);
    Pager pager = mock(Pager.class);
    Log log = mock(Log.class);
    when(cal.dosesToday("ana")).thenReturn(0);

    new PillReminder(cal, pager, log).check("ana");

    verify(pager).page("ana", "Take your pill");
}`,
    q: "In this test, <code>cal</code> is acting as a:",
    options: ["Stub: it hands the code a pre-set value", "Mock checked with <code>verify</code>", "Fake: a simplified working calendar", "End-to-end fixture"],
    answer: 0,
    whys: [null, "Only <code>pager</code> is verified.", "It has no working logic, only one canned return value.", "Nothing real is involved."],
    explain: "<code>cal</code> is only used with <code>when/thenReturn</code>, so its job is to feed input: a stub.",
  },
  {
    id: "mc-role-reminder-mock", type: "mc", lec: [11], sec: "doubles",
    code: `when(cal.dosesToday("ana")).thenReturn(0);
new PillReminder(cal, pager, log).check("ana");
verify(pager).page("ana", "Take your pill");`,
    q: "In the same test, <code>pager</code>’s main role is:",
    options: ["A mock verified with <code>verify</code>: the test checks how it was called", "A stub that returns canned values", "A fake with real paging logic", "It has no role; it’s only there so the code compiles"],
    answer: 0,
    whys: [null, "Nothing is stubbed on pager.", "It’s a Mockito mock, so it has no real logic.", "The test’s assertion is about pager."],
    explain: "The assertion is <code>verify(pager)…</code>: pager is how the test observes the output.",
  },
  {
    id: "mc-role-log", type: "mc", lec: [11], sec: "doubles",
    q: "In that test, <code>log</code> is mocked but never stubbed or verified. Why is it there at all?",
    options: ["The constructor needs a Log; the mock is a placeholder so the code under test can run", "Mockito records every call on it, and the test fails if any call is unexpected", "It turns the test into an integration test, since logging is real infrastructure", "It acts as a stub: Mockito returns sensible log messages to the controller"],
    answer: 0,
    whys: [null, "Nothing checks it unless the test calls verify.", "No real component is connected.", "Unstubbed calls return defaults (null), not sensible messages."],
    explain: "A double that’s only passed along (sometimes called a dummy) just satisfies the parameter. Unstubbed calls on it return defaults.",
  },
  {
    id: "mc-verify-means", type: "mc", lec: [11], sec: "mockito",
    q: "What does <code>verify(door).lock(\"front\")</code> assert?",
    options: ["<code>lock(\"front\")</code> was called on <code>door</code> exactly once during the test", "<code>lock(\"front\")</code> was called on <code>door</code> at least once, possibly many times", "<code>door</code> is configured so that <code>lock</code> returns <code>\"front\"</code>", "<code>lock</code> was called with any String argument at least once"],
    answer: 0,
    whys: [null, "The default is exactly once, not at least once.", "Return values are set with when/thenReturn.", "\"front\" is an exact argument, not a matcher like anyString()."],
    explain: "The default count is <code>times(1)</code>; use <code>times(n)</code>, <code>atLeastOnce()</code> or <code>never()</code> to change it.",
  },
  {
    id: "mc-when-means", type: "mc", lec: [11], sec: "mockito",
    q: "What does <code>when(prices.current()).thenReturn(0.42)</code> do?",
    options: ["Configures the mock so that <code>current()</code> returns 0.42", "Asserts that <code>current()</code> returned 0.42", "Calls the real price API once", "Waits until the price is 0.42"],
    answer: 0,
    whys: [null, "That would be an assertion; this is setup (stubbing).", "Mocks never contact the real service.", "Nothing waits; it just sets a canned answer."],
    explain: "<code>when/thenReturn</code> is setup (input). <code>verify</code> is checking (output).",
  },
  {
    id: "mc-unstubbed-boolean", type: "mc", lec: [11], sec: "mockito",
    q: "<code>Auth auth = mock(Auth.class);</code> is never stubbed. What does <code>auth.isAdmin(\"kai\")</code> return?",
    options: ["<code>false</code>", "<code>true</code>", "It throws UnsupportedOperationException", "<code>null</code>"],
    answer: 0,
    whys: [null, "Defaults are the “zero” value, so false.", "Mockito mocks don’t throw for unstubbed calls.", "A primitive boolean can’t be null."],
    explain: "Unstubbed calls return 0, false, or null (empty for collections).",
  },
  {
    id: "mc-false-confidence", type: "mc", lec: [11], sec: "when-to-mock",
    q: "A team tests every class with mocks only. What is the main risk?",
    options: ["Tests may pass even though the real components don’t work together", "Mocks make tests slower, because Mockito builds classes with reflection", "Mocks can’t verify calls on classes that use dependency injection", "Mocked tests are non-deterministic, because unstubbed calls return random values"],
    answer: 0,
    whys: [null, "Mocks are usually faster than real objects.", "DI is what makes mocks easy to inject.", "Unstubbed calls return fixed defaults, not random values."],
    explain: "Doubles behave the way you assumed the real thing behaves. Integration tests check those assumptions.",
  },
  {
    id: "mc-brittle-verify", type: "mc", lec: [11], sec: "when-to-mock",
    q: "After renaming <code>hvac.activate()</code> to <code>hvac.start()</code> (same behavior), 30 tests fail. What is the most likely cause?",
    options: ["The tests verify exact method calls, tying them to implementation details", "The rename changed behavior, so the failures reveal a real bug", "Mockito can’t mock methods that were renamed after the mock was created", "The tests stub too many return values, so any change breaks them"],
    answer: 0,
    whys: [null, "Behavior is unchanged, so it isn’t a real bug.", "Mockito mocks whatever methods the interface has now.", "Stubs feed input; the brittleness comes from verifying exact calls."],
    explain: "Over-specified <code>verify</code> calls make tests break on harmless refactors.",
  },
  {
    id: "mc-test-layer", type: "mc", lec: [11], sec: "layers",
    q: "A test starts the app, clicks “Import” in the real GUI, and checks the recipe appears in the real database. What kind of test is it?",
    options: ["End-to-end", "Unit", "Stub test", "Static analysis"],
    answer: 0,
    whys: [null, "A unit test isolates one class.", "There are no doubles here.", "Static analysis doesn’t run the program."],
    explain: "E2E tests drive the whole system like a user. Valuable, but slow and flaky, so write few.",
  },
  {
    id: "mc-why-double", type: "mc", lec: [11], sec: "when-to-mock",
    q: "Which is <b>not</b> a good reason to use a test double?",
    options: ["To test the double’s own logic", "The real service charges a credit card", "To simulate the network timing out", "The real database is slow to start"],
    answer: 0,
    whys: [null, "Avoiding side effects is a classic reason.", "Simulating errors is a classic reason.", "Slow dependencies are a classic reason."],
    explain: "Never mock the thing you are testing.",
  },
  {
    id: "fill-mockito", type: "fill", lec: [11], sec: "mockito",
    q: "Fill in the Mockito calls: make the sensor read 58.0, then check the heater was turned on once.",
    code: `Sensor s = [[1]](Sensor.class);
Heater h = mock(Heater.class);
[[2]](s.read()).thenReturn(58.0);
new Thermostat(s, h).tick(65.0);
[[3]](h).on();`,
    blanks: [["mock"], ["when"], ["verify"]],
    explain: "<code>mock</code> creates, <code>when…thenReturn</code> stubs, <code>verify</code> checks.",
  },
  {
    id: "multi-stub-vs-mock", type: "multi", lec: [11], sec: "doubles",
    q: "Select <b>all</b> statements that are true.",
    options: ["A stub feeds the code under test canned input", "A test that only uses <code>when/thenReturn</code> on a double is using it as a stub", "<code>verify</code> configures what a mock returns", "A fake contains simplified but working logic"],
    answers: [0, 1, 3],
    explain: "<code>verify</code> checks calls afterward; <code>when/thenReturn</code> configures return values.",
  },
]);
