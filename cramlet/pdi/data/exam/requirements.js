// Exam questions for Requirements & Domain Modeling (lecture 15). See ../../../course/exam.js for the format.
registerExam("requirements", [
  {
    id: "mc-expert-lights", type: "mc", lec: [15], sec: "grasp",
    q: "A smart-home app needs <code>dimAllLights(int pct)</code>, which finds every light and lowers its brightness. <code>HomeServiceImpl</code> holds the registry of all devices. Which pattern best tells you where to put this method?",
    options: ["Information Expert: <code>HomeServiceImpl</code> has the data the operation needs", "Creator: whoever creates lights should dim them", "Controller: the button handler should do it", "Singleton: a new global class"],
    answer: 0,
    whys: [null, "Creator decides who instantiates objects, not who runs operations on them.", "The controller receives the request but shouldn’t hold the logic.", "Singleton isn’t a GRASP responsibility pattern, and a new class isn’t needed."],
    explain: "Put the behavior where the information is.",
  },
  {
    id: "mc-creator", type: "mc", lec: [15], sec: "grasp",
    q: "In a drawing app, a <code>Pen</code> records every <code>Stroke</code> it draws and has the start and end points for each. By the Creator pattern, who creates <code>Stroke</code>s?",
    options: ["<code>Pen</code>", "<code>Canvas</code>’s UI button", "A <code>StrokeFactory</code> singleton", "<code>Main</code>"],
    answer: 0,
    whys: [null, "UI code shouldn’t create domain objects.", "A new class isn’t needed when Pen already records strokes.", "Main has none of the data."],
    explain: "B creates A when B records A and has the data to initialize it.",
  },
  {
    id: "mc-controller-grasp", type: "mc", lec: [15], sec: "grasp",
    q: "Which GRASP pattern assigns handling of a user’s system-level request (e.g., “parse this typed command”) to a coordinating class?",
    options: ["Controller", "Information Expert", "Creator", "Decorator"],
    answer: 0,
    whys: [null, "Expert is about where data lives.", "Creator is about instantiation.", "Decorator is a design pattern, not GRASP."],
    explain: "The controller is the first object past the UI that coordinates the operation.",
  },
  {
    id: "mc-gap", type: "mc", lec: [15], sec: "gap",
    code: `// Version A
public class ClinicData {
    private Map<String, List<String[]>> visits = new HashMap<>();
    private Map<String, Object> misc = new HashMap<>();
}
// Version B
public class Visit {
    private final Patient patient;
    private final Doctor doctor;
    private final LocalDate date;
}`,
    q: "What is the main advantage of Version B?",
    options: ["A smaller representational gap: it mirrors how the clinic staff think about the domain", "Lower coupling: Visit depends on fewer classes than ClinicData’s maps do", "Better performance: named fields are looked up faster than map keys", "Better testability: records with final fields don’t need test doubles"],
    answer: 0,
    whys: [null, "Visit actually references more domain classes; coupling isn’t the gain.", "Speed isn’t the point of domain modeling.", "Testability can improve, but the main advantage is matching the domain."],
    explain: "Domain experts could read B; changes in the domain map to obvious places in the code.",
  },
  {
    id: "mc-cost", type: "mc", lec: [15], sec: "why",
    q: "Roughly how much more does a requirements mistake cost to fix after deployment than during requirements?",
    options: ["About 100×", "About 2×", "The same", "It’s cheaper later"],
    answer: 0,
    whys: [null, "Much more than that.", "Costs grow sharply over time.", "It’s far more expensive later."],
    explain: "1× requirements, 5× design, 10× implementation, 20× testing, 100× after deployment.",
  },
  {
    id: "mc-participatory", type: "mc", lec: [15], sec: "why",
    q: "Which is the <b>participatory</b> approach to requirements?",
    options: ["Watching a nurse do her shift handoff and asking what slows her down", "Emailing a list of 40 features and asking which to keep", "Building what the manager asked for without meeting users", "Copying a competitor’s feature list"],
    answer: 0,
    whys: [null, "That’s extractive.", "That skips users entirely.", "That ignores these users’ actual problems."],
    explain: "Users are partners; you focus on their problems and observe their current work.",
  },
  {
    id: "mc-risk-volatility", type: "mc", lec: [15], sec: "risks",
    q: "Stakeholders keep changing their minds about how “vacation mode” should behave. Which risk is this, and what helps?",
    options: ["Volatility: isolate it behind an interface and build the stable core first", "Scope: break vacation mode into smaller pieces and deliver them one at a time", "Understanding: build a prototype so stakeholders can see what they asked for", "Understanding: agree on a shared vocabulary for what “vacation mode” means"],
    answer: 0,
    whys: [null, "Scope is about size. The problem here is that the requirement keeps changing.", "Prototypes help ambiguity; this requirement is changing, not unclear.", "Shared vocabulary helps ambiguity; this requirement is changing, not unclear."],
    explain: "Volatile requirements should be easy to swap out later.",
  },
  {
    id: "mc-hidden-stakeholder", type: "mc", lec: [15], sec: "risks",
    q: "For a smart-thermostat app, which is a <b>hidden</b> stakeholder?",
    options: ["The power company running demand-response programs", "The homeowner using the app", "The support staff who maintain the servers", "The developer"],
    answer: 0,
    whys: [null, "That’s a primary stakeholder.", "That’s a secondary stakeholder.", "Developers build it; they aren’t the hidden stakeholder here."],
    explain: "Hidden stakeholders are affected or impose constraints without using the system directly.",
  },
  {
    id: "mc-nouns-verbs", type: "mc", lec: [15], sec: "domain-model",
    q: "“A <u>member</u> <u>borrows</u> a <u>book</u> and must <u>return</u> it by the <u>due date</u>.” Which is the best first-pass domain model?",
    options: ["Classes <code>Member</code>, <code>Book</code>, <code>Loan</code> (with a due date); methods <code>borrow</code>, <code>returnBook</code>", "One class <code>LibraryManager</code> with a <code>Map&lt;String, Object&gt;</code>", "Classes <code>Borrow</code> and <code>Return</code>", "A class per field: <code>DueDate</code>, <code>Title</code>, <code>Name</code>"],
    answer: 0,
    whys: [null, "That hides the domain (large representational gap).", "Verbs usually become methods, not classes.", "Many nouns are just attributes."],
    explain: "Nouns → classes or attributes; verbs → methods; look for hidden entities (a Loan).",
  },
]);
