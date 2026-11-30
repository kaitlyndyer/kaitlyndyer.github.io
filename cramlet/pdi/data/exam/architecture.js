// Exam questions for Architecture: MVC & Hexagonal (lecture 14). See ../../../course/exam.js for the format.
registerExam("architecture", [
  {
    id: "mc-hex-benefit", type: "mc", lec: [14], sec: "hexagonal",
    code: `public class LeakResponder {
    private final ValvePort valves;
    private final AlertPort alerts;
    public LeakResponder(ValvePort valves, AlertPort alerts) {
        this.valves = valves;
        this.alerts = alerts;
    }
}`,
    q: "<code>ValvePort</code> is a port and <code>ZWaveValveAdapter</code> (talking to real valves) is an adapter. What is the main benefit of this split?",
    options: ["<code>LeakResponder</code> can be tested and reused without any particular valve technology", "Adapters let <code>LeakResponder</code> call the valve hardware directly without an interface", "Ports let the valves call <code>LeakResponder</code> when a leak is detected", "The adapter can be tested without hardware, because it implements the port"],
    answer: 0,
    whys: [null, "The core goes through the port interface, never straight to hardware.", "Ports describe what the core needs; the direction isn’t the point.", "The benefit is for the core (LeakResponder), not the adapter."],
    explain: "The core depends only on ports. Tests pass stubs; production passes real adapters.",
  },
  {
    id: "mc-port-or-adapter", type: "mc", lec: [14], sec: "hexagonal",
    q: "Which of these is an <b>adapter</b>?",
    options: ["<code>PostgresRecipeStore implements RecipeStorePort</code>", "<code>interface RecipeStorePort</code>", "<code>RecipeScaler</code>, the business logic", "<code>Recipe</code>, a domain record"],
    answer: 0,
    whys: [null, "That’s the port: the interface.", "That’s core logic.", "That’s a domain type in the core."],
    explain: "Adapters implement ports for one specific technology.",
  },
  {
    id: "mc-port-shape", type: "mc", lec: [14], sec: "hex-qualities",
    q: "Which port method best follows hexagonal guidelines?",
    options: ["<code>double currentPrice()</code>", "<code>GridVendorJsonResponse fetchPrice()</code>", "<code>HttpResponse get(String url)</code>", "<code>ResultSet query(String sql)</code>"],
    answer: 0,
    whys: [null, "That leaks a vendor type into the core.", "That leaks HTTP into the core.", "That leaks SQL into the core."],
    explain: "Ports should speak domain language and pass only the data the core needs.",
  },
  {
    id: "mc-hex-test-layers", type: "mc", lec: [14], sec: "hex-qualities",
    q: "In a hexagonal app, how does a <b>unit test</b> of the core usually supply its ports?",
    options: ["With stubs or spies implementing the port interfaces", "With the production adapters against live services", "By editing the core to skip external calls", "It can’t; the core can only be tested end-to-end"],
    answer: 0,
    whys: [null, "That’s end-to-end testing.", "The core shouldn’t change for tests.", "Testability is the whole point."],
    explain: "Integration tests use real adapters with test instances; E2E uses production adapters. The core is the same in all.",
  },
  {
    id: "mc-mvc-delegate", type: "mc", lec: [14], sec: "mvc",
    q: "Two versions of a “Convert to metric” button: A’s handler loops over every ingredient converting units itself; B’s handler calls <code>model.toMetric()</code> and then refreshes the view. Which better follows MVC?",
    options: ["B, because conversion logic belongs in the Model and the Controller should delegate", "A, because the Controller should do the computation so the Model stays a simple data holder", "A, because looping in the handler gives the Controller direct control of each ingredient", "B, because two-way binding between Model and View converts the list automatically"],
    answer: 0,
    whys: [null, "MVC’s Model holds the functionality; a Model that only stores data pushes logic into controllers.", "Direct control isn’t the goal. Logic in a handler can’t be reused or tested without the UI.", "B is right, but not for that reason: nothing in B binds the View, the handler calls the Model and refreshes the View."],
    explain: "The Model owns the functionality; the Controller translates input into model calls and view updates.",
  },
  {
    id: "mc-mvc-roles", type: "mc", lec: [14], sec: "mvc",
    q: "In an IDE, which part is the <b>Model</b>?",
    options: ["The code that compiles and analyzes the source", "The editor window that displays code", "The keyboard shortcut handler", "The color theme"],
    answer: 0,
    whys: [null, "Displaying is the View.", "Handling input is the Controller.", "Styling is part of the View."],
    explain: "The Model is the actual functionality.",
  },
  {
    id: "mc-mvc-cohesion", type: "mc", lec: [14], sec: "mvc",
    q: "Why does MVC improve changeability?",
    options: ["Each class has one role (cohesion) and model and view don’t talk directly (low coupling)", "The controller holds the business logic, so the model and view can both stay very simple", "The view reads the model’s fields directly, so screens always show the latest data", "Model, view and controller share one interface, so any of them can replace another"],
    answer: 0,
    whys: [null, "Business logic belongs in the Model; the controller coordinates.", "Model and view don’t talk directly in MVC; that’s what keeps coupling low.", "The three roles are different; they aren’t interchangeable implementations of one interface."],
    explain: "You can change the UI without touching the logic, and vice versa.",
  },
  {
    id: "mc-arch-decision", type: "mc", lec: [14], sec: "arch-vs-design",
    q: "Which best describes software <b>architecture</b>?",
    options: ["The major components, how they communicate, and decisions that are expensive to change", "The classes inside one component and the data structures each class uses", "The order in which features are built and released to users over time", "The coding standards, naming rules and formatting the whole team follows"],
    answer: 0,
    whys: [null, "That’s design: the inside of one component.", "That’s planning or project management.", "That’s style and readability."],
    explain: "“Architecture is about the important stuff.”",
  },
  {
    id: "design-email", type: "design", lec: [14], sec: "hexagonal",
    q: "The core <code>OrderService</code> calls <code>SendGridClient</code> directly. The team may switch email vendors next year. What should they do?",
    options: ["Define an <code>EmailPort</code> in domain terms; make a <code>SendGridAdapter</code>; inject the port into <code>OrderService</code>", "Copy <code>SendGridClient</code> into the core", "Make <code>OrderService</code> extend <code>SendGridClient</code>", "Wait until the switch, then edit every call site"],
    answer: 0,
    whys: [null, "Still coupled to the vendor.", "Inheritance couples the core even more tightly.", "That’s expensive and risky."],
    model: "This is a ports-and-adapters move. The core depends on an <b>EmailPort</b> (technology-agnostic), and the vendor-specific code lives in an <b>adapter</b>. Switching vendors means writing a new adapter; the core doesn’t change, and tests can stub the port.",
    explain: "Core → port ← adapter.",
  },
]);
