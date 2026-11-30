// Exam questions for Debugging & Test Suites (lecture 11). See ../../../course/exam.js for the format.
registerExam("debugging", [
  {
    id: "mc-sci-breakpoint", type: "mc", lec: [11], sec: "scientific",
    q: "A <code>Booking</code> ends up with a null <code>guest</code>. A developer writes down “the copy constructor forgets to copy <code>guest</code>,” sets a breakpoint there, and runs the failing case. This is an example of:",
    options: ["The scientific method for debugging: observe, hypothesize, predict, test", "Trial-and-error debugging: try the likeliest fix and rerun", "Print-statement debugging: inspect values at the suspect line", "Rubber-duck debugging: walk through the constructor step by step"],
    answer: 0,
    whys: [null, "No fix is tried; one stated hypothesis is tested.", "No prints; a breakpoint tests the prediction.", "Rubber-ducking is explaining the code, not testing a prediction."],
    explain: "A stated hypothesis followed by a targeted experiment.",
  },
  {
    id: "mc-trial-error", type: "mc", lec: [11], sec: "other-styles",
    q: "A developer keeps changing <code>&lt;</code> to <code>&lt;=</code>, then adding <code>+1</code>, then removing it, rerunning each time, until the test passes. This is:",
    options: ["Trial-and-error debugging", "The scientific method", "Rubber-duck debugging", "Test-driven development"],
    answer: 0,
    whys: [null, "There’s no hypothesis or prediction, only random edits.", "Nothing is being explained.", "TDD writes tests first; it isn’t random edits."],
    explain: "It may make the symptom go away without understanding the cause.",
  },
  {
    id: "mc-duck", type: "mc", lec: [11], sec: "other-styles",
    q: "Stuck, a student explains their loop to a classmate, line by line, and halfway through spots the off-by-one error. This is:",
    options: ["Rubber-duck debugging", "Scientific debugging with a breakpoint", "Pair programming with a navigator", "Mock testing"],
    answer: 0,
    whys: [null, "No breakpoint or prediction.", "They aren’t writing code together.", "No test doubles."],
    explain: "Explaining step by step forces you to notice what the code actually does.",
  },
  {
    id: "mc-flaky", type: "mc", lec: [11], sec: "suites",
    q: "Which test is most likely to be <b>flaky</b>?",
    options: ["One that checks a greeting says “Good evening” using the real current time", "One that stubs the clock to 7pm and checks the greeting says “Good evening”", "One that verifies a mock was called once with an exact argument", "One that builds a fresh greeter in @BeforeEach and checks two fixed times"],
    answer: 0,
    whys: [null, "A stubbed clock is deterministic.", "Exact verification can be brittle, but it gives the same result every run.", "Fixed times and fresh setup are deterministic and independent."],
    explain: "Real time makes the result depend on when you run the tests.",
  },
  {
    id: "multi-firm", type: "multi", lec: [11], sec: "suites",
    q: "Select <b>all</b> practices that make a test suite more reliable.",
    options: ["Creating fresh objects in <code>@BeforeEach</code>", "Sharing a static list between tests to save time", "Injecting a fixed clock", "Naming tests after the behavior they check"],
    answers: [0, 2, 3],
    explain: "Shared static state makes tests depend on each other’s order.",
  },
]);
