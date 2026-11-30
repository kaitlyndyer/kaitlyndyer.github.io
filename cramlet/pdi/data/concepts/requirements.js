registerConcept({
  id: "requirements",
  oneLiner:
    "Find out <b>what</b> to build with users as partners, then turn the domain’s nouns and verbs into classes and methods, assigning responsibilities with <b>Information Expert, Creator and Controller</b>, and keep the <b>representational gap</b> small.",

  related: ["architecture", "usability", "coupling-cohesion"],

  summary: {
    keyPoints: [
      { lec: [15], html: "Requirements errors get costlier the later they’re found: roughly <b>1×</b> in requirements, 5× in design, 10× in implementation, 20× in testing, <b>100×</b> after deployment." },
      { lec: [15], html: "Users often don’t know what they want until they see it, describe solutions instead of problems, disagree, and change their minds, but they are the experts on their domain. Prefer a <b>participatory</b> approach (users as design partners: “show me how you do it now”) over an <b>extractive</b> one (“what features do you need?”)." },
      { lec: [15], html: "Three risk dimensions: <b>understanding</b> (ambiguous → prototypes, shared vocabulary), <b>scope</b> (big → smallest units, prioritize, deliver incrementally), <b>volatility</b> (likely to change → isolate behind interfaces, build the stable core first)." },
      { lec: [15], html: "Stakeholders: <b>primary</b> (direct users), <b>secondary</b> (run or maintain it), <b>hidden</b> (standards bodies, utilities). Elicitation: interviews, observation, workshops, prototypes, document analysis, scenarios/use cases." },
      { lec: [15], kind: "key", html: "Domain model: <b>nouns → classes/attributes</b>, <b>verbs → methods</b>. Then GRASP: <b>Information Expert</b> (put the behavior with the class that has the data), <b>Creator</b> (B creates A if B contains, aggregates, records, or has the data to initialize A), <b>Controller</b> (a coordinating class handles system-level operations and user requests)." },
      { lec: [15], kind: "key", html: "<b>Representational gap</b>: the distance between how stakeholders think about the domain and how the code is structured. Small gap = classes like <code>Submission</code>, <code>Student</code>; big gap = <code>Map&lt;String, List&lt;byte[]&gt;&gt;</code>. A domain expert should be able to read the class names." },
    ],
    compare: {
      head: ["GRASP pattern", "Question it answers", "Rule of thumb"],
      rows: [
        ["Information Expert", "Who should do this operation?", "The class that already has the data it needs"],
        ["Creator", "Who should create objects of class A?", "B, if B contains/aggregates/records A, or has its initializing data"],
        ["Controller", "Who handles a system-level user request?", "A coordinating class (not the UI, not a domain entity)"],
      ],
    },
  },

  details: [
    {
      id: "why",
      title: "Why requirements are hard (and worth it)",
      lec: [15],
      html: `
        <p>Requirements analysis is discovering, documenting and validating what to build: the bridge between vague wishes and a plan. Mistakes are cheap to fix early (1×) and very expensive after release (~100×).</p>
        <p>Users don’t know what they want until they see it, describe <i>solutions</i> (“add a button”) rather than <i>problems</i>, conflict with each other, and change their minds. The <b>extractive</b> approach (“what features do you need?”) tends to end with “that’s not what I wanted.” The <b>participatory</b> approach treats users as design partners: ask about problems and goals, watch how they work now, and build a shared vocabulary (e.g., agreeing on the word “preset”).</p>`,
    },
    {
      id: "risks",
      title: "Risks, stakeholders, elicitation",
      lec: [15],
      html: `
        <ul>
          <li><b>Understanding risk</b> (ambiguous requirement like “time-based operation”): participatory sessions, a common language, prototypes.</li>
          <li><b>Scope risk</b> (huge requirement like “remote operation”): break into the smallest units, make dependencies explicit, prioritize ruthlessly, deliver incrementally.</li>
          <li><b>Volatility risk</b> (likely to change, like “vacation mode”): isolate it behind interfaces, build the stable core first, defer, document assumptions.</li>
        </ul>
        <p>Stakeholders: <b>primary</b> (the direct users), <b>secondary</b> (people who operate or maintain the system), <b>hidden</b> (standards bodies, power companies). Elicitation techniques: interviews, observation/ethnography, workshops and focus groups, prototyping, document analysis, scenarios and use cases.</p>`,
    },
    {
      id: "domain-model",
      title: "From description to domain model",
      lec: [15],
      html: `
        <p>A <b>domain model</b> is the part of the design that represents the problem domain.</p>
        <ul>
          <li><b>Nouns</b> become candidate entities (classes) or attributes. Remove synonyms and irrelevant words, decide which nouns are just attributes of others, and look for <b>hidden entities</b> the text implies (like a controller or a stack of saved states).</li>
          <li><b>Verbs</b> become actions (methods), plus hidden actions the description assumes (like <code>getPosition</code> or <code>parseInput</code>).</li>
        </ul>`,
    },
    {
      id: "grasp",
      title: "Assigning responsibilities: GRASP",
      lec: [15],
      html: `
        <ul>
          <li><b>Information Expert</b>: give a responsibility to the class that has the information to fulfill it. A <code>Turtle</code> knows its position, so it gets <code>move</code> and <code>turn</code>. A service that holds all the devices is the expert for “change all thermostats.”</li>
          <li><b>Creator</b>: class B should create instances of A if B <b>contains or aggregates</b> A, <b>records</b> A, closely <b>uses</b> A, or <b>has the initializing data</b> for A. (A drawing turtle that records lines creates the <code>Line</code>s.)</li>
          <li><b>Controller</b>: the first object beyond the UI that receives and coordinates a system operation (e.g., <code>TurtleController</code> handles <code>parseInput</code>).</li>
        </ul>
        <p class="callout tip">Exam pattern: “Where should operation X go?” If the answer is “the class that already holds the data X needs,” that’s Information Expert.</p>`,
    },
    {
      id: "gap",
      title: "The representational gap",
      lec: [15],
      html: `
        <p>The <b>representational gap</b> is the difference between the domain model (how stakeholders think) and the actual design. A class like <code>SubmissionManager</code> with <code>Map&lt;String, Map&lt;String, Object&gt;&gt;</code> fields has a <b>large</b> gap; <code>Submission</code> with <code>Student</code>, <code>Assignment</code> and <code>List&lt;SourceFile&gt;</code> fields mirrors the domain, so the gap is <b>small</b>.</p>
        <p>Gaps come from technical infrastructure (parsers, caches) and performance choices. Measure it qualitatively: could a domain expert read the class names? Is domain vocabulary used? Is business logic mixed with technical concerns? Shrink it with domain-driven design: rich domain classes, MVC or hexagonal architecture, repositories that speak domain language (“save recipe”).</p>
        <p>A small gap makes code easier to understand and change, because a change in the domain maps to an obvious place in the code. It isn’t about memory or speed.</p>`,
    },
  ],

  code: [
    {
      title: "Large vs. small representational gap",
      lec: [15],
      code: `// Large gap: technical structure, domain hidden in maps
public class BookingManager {
    private Map<String, List<Object[]>> rows = new HashMap<>();
    private Map<String, Integer> counters = new HashMap<>();
}

// Small gap: mirrors how the hotel staff talk
public class Booking {
    private final Guest guest;
    private final Room room;
    private final DateRange stay;
}`,
    },
    {
      title: "Information Expert and Creator",
      lec: [15],
      code: `class Order {
    private final List<LineItem> items = new ArrayList<>();

    // Creator: Order contains LineItems and has their data
    void add(Product p, int qty) { items.add(new LineItem(p, qty)); }

    // Information Expert: Order has the items, so it computes the total
    double total() {
        return items.stream().mapToDouble(LineItem::subtotal).sum();
    }
}`,
    },
  ],

  flashcards: [
    { front: "Cost of a requirements error found after deployment", back: "About 100× the cost of fixing it during requirements." },
    { front: "Participatory vs extractive requirements", back: "Users as design partners (problems, observation) vs asking “what features do you want?”" },
    { front: "Three requirement risks", back: "Understanding (ambiguity), scope (size), volatility (likely to change)." },
    { front: "Information Expert", back: "Assign a responsibility to the class that has the data needed to fulfill it." },
    { front: "Creator", back: "B creates A if B contains/aggregates/records/closely uses A, or has A’s initializing data." },
    { front: "Controller (GRASP)", back: "A coordinating class that receives and handles system-level operations from the UI." },
    { front: "Representational gap", back: "The distance between the domain as stakeholders see it and the code’s structure. Keep it small." },
    { front: "Nouns / verbs in a domain description", back: "Nouns → classes/attributes. Verbs → methods." },
  ],

  quiz: [
    {
      type: "mc", lec: [15],
      q: "A library system needs <code>overdueCount()</code>, which counts the overdue loans a member currently has. <code>Member</code> keeps the member’s list of loans. Which GRASP pattern says to put the method on <code>Member</code>?",
      options: ["Information Expert: Member holds the loans the count needs", "Creator: Member creates the Loan objects it counts", "Controller: Member receives the request from the UI", "Low coupling: Member already depends on Loan"],
      answer: 0,
      whys: [null, "Creator is about who instantiates objects, not who computes over them.", "Controller is a coordinating class past the UI, not a domain entity.", "Low coupling is a goal, but the pattern that places behavior with its data is Information Expert."],
      explain: "Member has the data the operation needs.",
    },
    {
      type: "mc", lec: [15],
      q: "Which class should create <code>Seat</code> objects in a concert app, by the Creator pattern?",
      options: ["<code>Venue</code>, because it contains the seats and knows their rows and numbers", "<code>TicketOffice</code>, because it’s the controller that handles seat requests", "<code>Ticket</code>, because every ticket refers to exactly one seat", "<code>SeatFactory</code>, a new class whose only job is creating seats"],
      answer: 0,
      whys: [null, "A controller coordinates requests; it doesn’t contain or record seats.", "A ticket uses a seat but doesn’t contain or aggregate the seats.", "A new class isn’t needed when Venue already contains the seats and their data."],
      explain: "B creates A if B contains/aggregates A or has its initializing data.",
    },
    {
      type: "mc", lec: [15],
      q: "Version A stores a gradebook as <code>Map&lt;String, Map&lt;String, Object&gt;&gt;</code>; Version B has <code>Student</code>, <code>Course</code>, <code>Grade</code> classes. What is B’s main advantage?",
      options: ["A smaller representational gap: its structure mirrors how stakeholders think", "Lower coupling: each class depends on fewer other classes than the map does", "Better information hiding: the nested map exposes its keys to every caller", "Higher cohesion: each map entry has a single purpose in Version A"],
      answer: 0,
      whys: [null, "Coupling isn’t the main difference; B’s classes reference each other.", "Hiding can be good or bad in either version; the key gain is that B matches the domain.", "That describes A, and it isn’t the advantage asked about."],
      explain: "Domain-aligned classes are easier to read and change.",
    },
    {
      type: "tf", lec: [15],
      q: "True or false: asking users “what features do you need?” is the participatory approach.",
      answer: false,
      explain: "That’s extractive. Participatory means working with users on their problems, often by watching how they work now.",
    },
  ],
});
