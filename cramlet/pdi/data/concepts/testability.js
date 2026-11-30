registerConcept({
  id: "testability",
  oneLiner:
    "Code is testable when you can <b>control</b> its inputs and <b>observe</b> its outputs. The main tool is <b>dependency injection</b>: pass collaborators in (usually through the constructor) instead of creating or looking them up inside.",

  related: ["testing", "architecture", "coupling-cohesion"],

  summary: {
    keyPoints: [
      { lec: [11], kind: "key", html: "<b>Testability = controllability + observability.</b> Can the test set up the state it needs? Can it see what the code did?" },
      { lec: [11], kind: "key", html: "<b>Dependency injection (DI)</b>: a class receives its collaborators (through the constructor, usually) instead of making them with <code>new</code> or fetching them from a singleton. Then a test can pass in doubles." },
      { lec: [11], kind: "warn", html: "<b>Hidden dependencies</b> kill testability: <code>new HttpClient()</code> inside a method, <code>LibraryService.getInstance()</code>, <code>LocalTime.now()</code>, <code>System.out</code>. The test can’t replace them." },
      { lec: [11], html: "Fixes: inject an interface (a <code>Clock</code>, a <code>PrintStream</code>, a <code>PriceApi</code>), or wrap a static in an interface (<code>TimeProvider</code> with <code>SystemTimeProvider</code> and <code>FixedTimeProvider</code>)." },
      { lec: [11], html: "Separate <b>domain logic</b> from <b>infrastructure</b> (files, network, UI). Domain code with injected interfaces is easy to unit test." },
      { lec: [11], html: "Design smells that hurt tests: a private method you badly want to test → <b>extract a class</b>; a constructor with 5+ dependencies → the class does too much; a tangled boolean → named predicate methods." },
    ],
    compare: {
      head: ["", "Hard to test", "Testable"],
      rows: [
        ["Collaborators", "<code>new HvacService()</code> inside the method", "Passed into the constructor"],
        ["Shared services", "<code>Library.getInstance()</code> (singleton)", "<code>Library</code> field set by the constructor"],
        ["Time", "<code>LocalTime.now()</code>", "Injected <code>Clock</code> / <code>TimeProvider</code>"],
        ["Output", "<code>System.out.println</code>", "Injected <code>PrintStream</code>, or return/store the result"],
      ],
    },
  },

  details: [
    {
      id: "control-observe",
      title: "Controllability and observability",
      lec: [11],
      html: `
        <p><b>Controllability</b>: can a test put the code into the situation it wants to check? If the code asks the real clock or calls a real web API, the test can’t choose “it’s 11pm” or “the API is down.”</p>
        <p><b>Observability</b>: can a test see the result? If the code only prints to <code>System.out</code>, the test has nothing to assert on. Returning a value, storing entries, or writing to an injected <code>PrintStream</code> fixes that.</p>`,
    },
    {
      id: "di",
      title: "Dependency injection",
      lec: [11],
      html: `
        <p>Instead of a class building its own collaborators, they’re <b>handed to it</b>, most often through the constructor and typed as interfaces:</p>
        <ul>
          <li>Production code passes the real implementations.</li>
          <li>Tests pass stubs, fakes or mocks.</li>
        </ul>
        <p>This works because the field’s type is an interface, so any type-compatible object fits. Swapping a hidden <code>getInstance()</code> call for a constructor parameter is the textbook DI refactoring. (It’s still composition underneath, but the precise name for “pass the collaborator in from outside” is <b>dependency injection</b>.)</p>
        <p class="callout tip">DI also lowers coupling: the class depends on an interface, not on how or where the real object is built.</p>`,
    },
    {
      id: "hidden",
      title: "Hidden dependencies: new, singletons, statics",
      lec: [11],
      html: `
        <p>A dependency is <b>hidden</b> when nothing in the class’s constructor or method signatures reveals it:</p>
        <ul>
          <li><code>new</code> inside a method: <code>Hvac h = new Hvac();</code>. The test can’t substitute it.</li>
          <li>A singleton lookup: <code>LibraryService.getInstance().add(r)</code>. It’s global state that every test shares, and it can’t be replaced for testing or reused with a different library.</li>
          <li>Static calls to the outside world: <code>LocalTime.now()</code>, <code>Math.random()</code>, <code>Files.readString(...)</code>.</li>
        </ul>
        <p>None of these cause a crash or a slowdown; the problem is that the dependency can’t be swapped. The fix is to inject it, or wrap the static in an interface (<code>TimeProvider</code> → <code>SystemTimeProvider</code> for production, <code>FixedTimeProvider</code> for tests).</p>`,
    },
    {
      id: "smells",
      title: "When a test is hard, fix the design",
      lec: [11],
      html: `
        <ul>
          <li><b>You want to test a private method</b>: it’s probably a separate responsibility. Extract it into its own class (e.g., a <code>DeviceHealthAssessor</code>) and test that.</li>
          <li><b>Five constructor dependencies</b>: the class is doing too much (low cohesion). Split it.</li>
          <li><b>A complicated boolean condition</b>: give the pieces names (<code>isTooCold()</code>, <code>isAway()</code>) so each can be tested and read.</li>
          <li><b>Domain logic mixed with infrastructure</b>: separate them, so the domain part can be unit tested without files, networks or UI.</li>
        </ul>`,
    },
  ],

  code: [
    {
      title: "Hidden dependency → dependency injection",
      lec: [11],
      code: `// Hard to test: the dependency is created/fetched inside
public class Exporter {
    public void export(Recipe r) {
        Cloud.getInstance().upload(r.toJson());   // hidden singleton
    }
}

// Testable: the dependency is injected
public class Exporter {
    private final Storage storage;                // an interface
    public Exporter(Storage storage) { this.storage = storage; }
    public void export(Recipe r) { storage.upload(r.toJson()); }
}

// In a test:
Storage s = mock(Storage.class);
new Exporter(s).export(pancakes);
verify(s).upload(anyString());`,
    },
    {
      title: "Wrapping time so tests control it",
      lec: [11],
      code: `interface TimeProvider { LocalTime now(); }

class SystemTimeProvider implements TimeProvider {
    public LocalTime now() { return LocalTime.now(); }
}
class FixedTimeProvider implements TimeProvider {
    private final LocalTime t;
    FixedTimeProvider(LocalTime t) { this.t = t; }
    public LocalTime now() { return t; }
}

// new NightMode(new FixedTimeProvider(LocalTime.of(23, 0)), lights)`,
    },
  ],

  flashcards: [
    { front: "Testability", back: "Controllability (can the test set things up?) + observability (can it see the result?)." },
    { front: "Dependency injection", back: "Passing a class its collaborators (usually via the constructor) instead of creating or looking them up inside." },
    { front: "Why is <code>X.getInstance()</code> inside a method a problem?", back: "It’s a hidden dependency on global state: it can’t be replaced for testing or reuse." },
    { front: "Why is <code>new Hvac()</code> inside a method hard to test?", back: "The test can’t substitute a double; the dependency is hidden inside." },
    { front: "How to test code that uses the current time?", back: "Inject a Clock / TimeProvider; tests pass a fixed time." },
    { front: "You want to unit test a private method. Design hint?", back: "Extract it into its own class." },
    { front: "A constructor needs 5+ dependencies. Design hint?", back: "The class probably does too much; split responsibilities." },
  ],

  quiz: [
    {
      type: "mc", lec: [11],
      code: `public class Alarm {
    public void check() {
        if (LocalTime.now().getHour() >= 22) {
            new Siren().sound();
        }
    }
}`,
      q: "Why is <code>Alarm</code> hard to unit test?",
      options: ["Both the time and the siren are hidden dependencies the test can’t control or replace", "<code>check()</code> returns void, so a test has no way to observe anything it does", "It depends on the real clock, so it fails whenever the tests run before 10pm", "It mixes two responsibilities, checking the time and sounding the siren"],
      answer: 0,
      whys: [null, "A test could observe the siren if it could replace it; the problem is control.", "Close, but the root cause is that the test can’t replace the clock or the siren.", "Possibly, but the question is about testing: the hidden dependencies."],
      explain: "Inject a time provider and a Siren interface; then the test controls the hour and verifies the siren.",
    },
    {
      type: "mc", lec: [11],
      q: "A class changes from calling <code>Db.getInstance()</code> to receiving a <code>Db</code> through its constructor. What is this refactoring called?",
      options: ["Dependency injection", "Inheritance", "The Command pattern", "Encapsulation of fields"],
      answer: 0,
      whys: [null, "Nothing is extended.", "No instruction is turned into an object.", "The change is about where the collaborator comes from."],
      explain: "The collaborator is now passed in from outside, so tests can pass a double.",
    },
    {
      type: "mc", lec: [11],
      q: "Which design choice makes code <b>harder</b> to test?",
      options: ["Creating collaborators with <code>new</code> inside methods", "Taking collaborators through the constructor", "Typing fields as interfaces", "Keeping domain logic apart from file and network code"],
      answer: 0,
      whys: [null, "That’s DI, which helps.", "Interfaces let tests substitute doubles.", "That separation helps testing."],
      explain: "<code>new</code> inside a method hides the dependency.",
    },
    {
      type: "tf", lec: [11],
      q: "True or false: printing results with <code>System.out.println</code> hurts observability.",
      answer: true,
      explain: "The test can’t easily assert on console output. Return the result, store it, or inject a <code>PrintStream</code>.",
    },
  ],
});
