// Exam questions for Testability & Dependency Injection (lecture 11). See ../../../course/exam.js for the format.
registerExam("testability", [
  {
    id: "mc-singleton-hidden", type: "mc", lec: [11], sec: "hidden",
    code: `public class Checkout {
    public void pay(Order o) {
        double total = o.total();
        PaymentGateway.getInstance().charge(o.card(), total);
    }
}`,
    q: "What problem does <code>PaymentGateway.getInstance()</code> introduce?",
    options: ["A hidden dependency that can’t be swapped out for testing or reuse", "A guaranteed NullPointerException", "Slower code, because static calls are slow", "A compile error, because singletons can’t be called from methods"],
    answer: 0,
    whys: [null, "getInstance normally returns a valid object; nothing forces a null.", "Speed isn’t the issue.", "It compiles fine."],
    explain: "Tests would charge real cards or need hacks. Inject a <code>PaymentGateway</code> instead.",
  },
  {
    id: "mc-di-name", type: "mc", lec: [11], sec: "di",
    code: `public class Checkout {
    private final PaymentGateway gateway;
    public Checkout(PaymentGateway gateway) { this.gateway = gateway; }
    public void pay(Order o) { gateway.charge(o.card(), o.total()); }
}`,
    q: "The class was refactored to this. What is the best name for the change?",
    options: ["Dependency injection", "Inheritance", "Strategy pattern", "Information hiding"],
    answer: 0,
    whys: [null, "Nothing extends anything.", "It can look similar, but the point here is supplying a collaborator from outside; there’s no family of interchangeable algorithms.", "No representation is being hidden."],
    explain: "The collaborator is now passed in through the constructor.",
  },
  {
    id: "mc-new-inside", type: "mc", lec: [11], sec: "hidden",
    q: "Which of these makes a class <b>hardest</b> to unit test?",
    options: ["<code>Mailer m = new SmtpMailer();</code> inside a method", "A constructor parameter of type <code>Mailer</code>", "A <code>Mailer</code> field set once in the constructor", "A method that takes a <code>Mailer</code> argument"],
    answer: 0,
    whys: [null, "Constructor injection is testable.", "Same: set from outside, so a test can pass a double.", "Method injection is also testable."],
    explain: "Creating the collaborator inside the method hides it from the test.",
  },
  {
    id: "mc-clock", type: "mc", lec: [11], sec: "control-observe",
    q: "A method behaves differently after 10pm, using <code>LocalTime.now()</code>. What is the best way to make it testable?",
    options: ["Inject a time provider (or <code>Clock</code>) that tests can fix to 10:30pm", "Run the tests only at night", "Add a public setter for the hour on every object", "Catch any exception from <code>LocalTime.now()</code>"],
    answer: 0,
    whys: [null, "Tests must be deterministic.", "That exposes internals and is still clumsy.", "It doesn’t throw; the issue is control."],
    explain: "That restores controllability.",
  },
  {
    id: "mc-observability", type: "mc", lec: [11], sec: "control-observe",
    q: "<code>report()</code> only prints its result with <code>System.out.println</code>. Which property of testability suffers most?",
    options: ["Observability", "Controllability", "Cohesion", "Liskov substitution"],
    answer: 0,
    whys: [null, "Controllability is about setting up inputs.", "Cohesion is a design property, not testability.", "LSP is about subclasses."],
    explain: "The test can’t see the result easily. Return it, or inject a <code>PrintStream</code>.",
  },
  {
    id: "mc-private-method", type: "mc", lec: [11], sec: "smells",
    q: "A developer badly wants to unit test a long private method <code>scoreHealth()</code>. What does the lecture suggest?",
    options: ["Extract it into its own class with a public method and test that", "Make it public, since test access is a valid reason to widen visibility", "Make it protected and test it through a subclass in the test folder", "Copy its body into the test class and test the copy"],
    answer: 0,
    whys: [null, "That exposes an implementation detail.", "Brittle, and it hides the design problem.", "Copying the logic means two versions that can drift apart."],
    explain: "A private method that needs its own tests is usually a separate responsibility.",
  },
  {
    id: "mc-five-deps", type: "mc", lec: [11], sec: "smells",
    q: "A constructor needs a sensor, an HVAC, a notifier, a logger, a database and a price API. What does this most likely signal?",
    options: ["The class has too many responsibilities (low cohesion)", "The class is well designed because everything is injected", "Mockito can only handle five mocks", "The class should use singletons instead"],
    answer: 0,
    whys: [null, "Injection is good, but this many collaborators suggests the class does too much.", "No such limit.", "Singletons would hide the same dependencies."],
    explain: "Split it up so each piece is easier to understand and test.",
  },
  {
    id: "design-weather", type: "design", lec: [11], sec: "di",
    q: "<code>WeatherAlert</code> calls a real weather web API inside <code>check()</code>. Tests are slow and fail when the Wi-Fi is down. What should you do?",
    options: ["Put the API behind an interface and inject it; tests pass a stub", "Retry the call three times in tests", "Make <code>check()</code> static", "Delete the tests"],
    answer: 0,
    whys: [null, "Still slow and non-deterministic.", "Static makes substitution harder.", "The behavior still needs testing."],
    model: "The API is a hidden dependency that hurts <b>controllability</b> (you can’t choose the weather) and makes tests slow and flaky. Defining a <code>WeatherSource</code> interface and injecting it through the constructor lets the production code pass the real API adapter and lets tests pass a <b>stub</b> that returns, say, a storm. That’s dependency injection.",
    explain: "Inject an interface; stub it in tests.",
  },
  {
    id: "bug-hidden-dep", type: "bug", lec: [11], sec: "hidden",
    q: "This class is meant to be unit tested with a mock <code>Notifier</code>. Click the line that prevents that.",
    lines: [
      "public class LeakWatcher {",
      "    private final Sensor sensor;",
      "    public LeakWatcher(Sensor sensor) { this.sensor = sensor; }",
      "    public void check() {",
      "        if (sensor.isWet()) {",
      "            new EmailNotifier().send(\"Leak!\");",
      "        }",
      "    }",
      "}",
    ],
    answer: 5,
    explain: "The notifier is created inside the method, so a test can’t replace it. Inject a <code>Notifier</code> like the sensor.",
  },
]);
