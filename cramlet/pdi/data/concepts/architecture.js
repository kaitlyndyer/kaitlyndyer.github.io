registerConcept({
  id: "architecture",
  oneLiner:
    "<b>Architecture</b> is the big, expensive-to-change structure. <b>MVC</b> splits a program into Model / View / Controller; <b>Hexagonal</b> (ports and adapters) keeps the core logic free of any specific technology.",

  related: ["testability", "gui", "coupling-cohesion"],

  summary: {
    keyPoints: [
      { lec: [14], html: "<b>Architecture</b>: the major components, how they communicate, and decisions that are <b>expensive to change</b> (e.g., which database or platform). <b>Design</b>: the internals of one component (a HashMap vs a TreeMap)." },
      { lec: [14], kind: "key", html: "<b>MVC</b>: <b>Model</b> = the real functionality and data; <b>View</b> = shows results; <b>Controller</b> = takes user input and tells the model and view what to do. Each class has exactly one role (cohesion); model and view don’t talk directly (low coupling)." },
      { lec: [14], kind: "warn", html: "Business logic (e.g., scaling a recipe) belongs in the <b>Model</b>. A controller that loops over ingredients itself is doing the model’s job; it should just call <code>model.scale(..)</code> and update the view." },
      { lec: [14], kind: "key", html: "<b>Hexagonal / Ports and Adapters</b>: the <b>core</b> holds business logic and knows nothing about technology. <b>Ports</b> are technology-agnostic interfaces for what the core needs (<code>PricePort</code>). <b>Adapters</b> implement a port for one technology (<code>GridApiPriceAdapter</code>, <code>PostgresPrefsAdapter</code>)." },
      { lec: [14], html: "The payoff: the core can be <b>tested and reused without any specific external system</b>. Unit tests plug in stubs for ports; integration tests use real adapters with test instances; production uses real adapters. The core code is identical in all three." },
      { lec: [14], html: "Let ports come from what the <b>domain needs</b> (pass a <code>double</code> price), not from what some API happens to return (a <code>GridApiResponse</code>)." },
    ],
    compare: {
      head: ["", "MVC", "Hexagonal"],
      rows: [
        ["Splits by", "Role in the user interaction", "Core logic vs. external technology"],
        ["Parts", "Model · View · Controller", "Core · Ports (interfaces) · Adapters (implementations)"],
        ["Main benefit", "Cohesive roles; model independent of the UI", "Core testable and reusable with any external system"],
        ["Good for", "Apps with a UI", "Apps with many front ends or external systems"],
      ],
    },
  },

  details: [
    {
      id: "arch-vs-design",
      title: "Architecture vs. design",
      lec: [14],
      html: `
        <p><b>Architecture</b> is the high-level structure: the major components, how they communicate, the constraints, and the decisions that are <b>expensive to change</b> later (say, grading on GitHub Actions vs. a custom server). “Architecture is about the important stuff. Whatever that is.”</p>
        <p><b>Design</b> is the inside of one component: which data structure, which classes.</p>`,
    },
    {
      id: "mvc",
      title: "Model–View–Controller",
      lec: [14],
      html: `
        <ul>
          <li><b>Model</b>: the actual functionality and the data. Knows nothing about the UI.</li>
          <li><b>View</b>: displays the model’s results to the user.</li>
          <li><b>Controller</b>: receives user input, then tells the model what to do and the view what to show.</li>
        </ul>
        <p>Every class belongs to exactly one of the three roles, which gives <b>high cohesion</b>. The model and view don’t talk to each other directly, which gives <b>low coupling</b>, so you can change the UI without touching the logic.</p>
        <p class="callout warn">Exam trap: a controller that does the computation itself (looping over ingredients and scaling each one). That logic belongs in the model; the controller should <b>delegate</b> (<code>model.scale(servings)</code>) and then refresh the view.</p>`,
    },
    {
      id: "hexagonal",
      title: "Hexagonal architecture (ports and adapters)",
      lec: [14],
      html: `
        <p>Proposed by Alistair Cockburn (2005) for programs with many front ends or external systems.</p>
        <ul>
          <li><b>Core</b>: business logic. No HTTP, no SQL, no JavaFX.</li>
          <li><b>Port</b>: an interface, written in domain terms, for something the core needs or offers: <code>EnergyPricePort</code>, <code>DeviceControlPort</code>.</li>
          <li><b>Adapter</b>: an implementation of a port for one technology: <code>GridPriceApiAdapter</code> calls a real pricing API; <code>ZigbeeDeviceAdapter</code> talks to real devices.</li>
        </ul>
        <p>The core receives ports through its constructor (dependency injection), so it never knows which adapter it got.</p>
        <p class="callout key">Main benefit: the core can be <b>tested and reused without depending on any specific external system</b>. Swap the price API? Write a new adapter; the core doesn’t change.</p>`,
    },
    {
      id: "hex-qualities",
      title: "Why it helps: coupling, cohesion, testing",
      lec: [14],
      html: `
        <ul>
          <li><b>Low coupling</b>: the core depends only on ports. Pass only the data the domain needs (a <code>double</code> price, not the API’s whole response object), use domain types, and avoid shared global state.</li>
          <li><b>Cohesion</b>: one job per port.</li>
          <li><b>Testability</b>: unit tests use stubs/spies for ports; integration tests use real adapters against test instances (an in-memory DB); end-to-end tests use production adapters.</li>
        </ul>
        <p>Let ports <b>emerge from domain needs</b>, not from whatever a vendor API offers, or the core ends up coupled to that vendor.</p>`,
    },
  ],

  code: [
    {
      title: "A port, an adapter, and the core",
      lec: [14],
      code: `// Port: what the core needs, in domain terms
public interface EnergyPricePort {
    double currentPricePerKwh();
}

// Adapter: one technology
public class GridApiPriceAdapter implements EnergyPricePort {
    public double currentPricePerKwh() {
        GridApiResponse r = httpClient.get("/price");  // vendor details stay here
        return r.cents() / 100.0;
    }
}

// Core: knows only the port
public class EnergyOptimizer {
    private final EnergyPricePort prices;
    public EnergyOptimizer(EnergyPricePort prices) { this.prices = prices; }
    public boolean shouldRunDishwasher() { return prices.currentPricePerKwh() < 0.15; }
}

// Unit test: stub the port
EnergyPricePort cheap = () -> 0.10;
assertTrue(new EnergyOptimizer(cheap).shouldRunDishwasher());`,
    },
    {
      title: "MVC: the controller delegates",
      lec: [14],
      code: `// Controller
void onScaleClicked(int servings) {
    model.scale(servings);              // logic lives in the Model
    view.showIngredients(model.ingredients());
}

// Not this: the controller doing the Model's job
void onScaleClicked(int servings) {
    for (Ingredient ing : model.ingredients()) {
        ing.scale(servings / (double) model.servings());
    }
    ...
}`,
    },
  ],

  flashcards: [
    { front: "Architecture vs design", back: "Architecture: major components, communication, expensive-to-change decisions. Design: inside one component." },
    { front: "MVC: Model", back: "The real functionality and data; knows nothing about the UI." },
    { front: "MVC: Controller", back: "Takes user input and tells the model and view what to do." },
    { front: "Where does recipe-scaling logic go in MVC?", back: "The Model. The controller just calls it and updates the view." },
    { front: "Port (hexagonal)", back: "A technology-agnostic interface for what the core needs." },
    { front: "Adapter (hexagonal)", back: "An implementation of a port for one specific technology." },
    { front: "Main benefit of ports and adapters", back: "The core can be tested and reused without depending on any specific external system." },
  ],

  quiz: [
    {
      type: "mc", lec: [14],
      q: "In hexagonal architecture, <code>WeatherPort</code> is an interface and <code>OpenMeteoAdapter</code> calls a real weather API. What’s the main benefit of separating them?",
      options: ["The core can be tested and reused without depending on a specific weather service", "The adapter can call the weather API directly, without the overhead of the core", "The port can cache API responses, so the core makes fewer network calls", "The adapter defines the core’s data types, so the core matches the API exactly"],
      answer: 0,
      whys: [null, "The core never bypasses the port; adapters sit behind it.", "Caching could live in an adapter, but it isn’t the main benefit.", "The core’s types come from the domain, not the API."],
      explain: "Swap in a stub for tests or a different adapter for a different service; the core doesn’t change.",
    },
    {
      type: "mc", lec: [14],
      q: "A “Sort by price” button handler loops over products and sorts them itself, then refreshes the list. Under MVC, what’s wrong?",
      options: ["Sorting is model logic; the controller should call the model and then update the view", "Nothing; controllers should do the computation", "The view should do the sorting", "Buttons should talk to the model directly without a controller"],
      answer: 0,
      whys: [null, "Controllers coordinate; they don’t hold business logic.", "Views display; they don’t compute.", "That skips the controller’s role."],
      explain: "Keep logic in the model so it’s testable and reusable without the UI.",
    },
    {
      type: "mc", lec: [14],
      q: "Which is an <b>architectural</b> decision rather than a design decision?",
      options: ["Running the grader on GitHub Actions vs. a custom server", "Using a HashMap vs. a TreeMap in one class", "Naming a local variable", "Choosing a for-each loop"],
      answer: 0,
      whys: [null, "That’s inside one component: design.", "That’s style.", "That’s implementation detail."],
      explain: "Architecture covers the expensive-to-change, system-wide choices.",
    },
    {
      type: "tf", lec: [14],
      q: "True or false: in MVC, the model should update the view’s widgets directly.",
      answer: false,
      explain: "Model and view don’t talk directly; that keeps coupling low.",
    },
  ],
});
