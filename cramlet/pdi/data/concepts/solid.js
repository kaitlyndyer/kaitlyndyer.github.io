registerConcept({
  id: "solid",
  oneLiner:
    "Five principles for changeable OO code (<b>S·O·L·I·D</b>), and why <b>composition</b> (wrapping an object and forwarding to it) is often safer than <b>inheritance</b> for reuse.",

  related: ["inheritance", "coupling-cohesion", "decorator-strategy"],

  summary: {
    keyPoints: [
      { lec: [9], html: "<b>S</b>ingle Responsibility: a class should have only one reason to change (that’s cohesion). Write down its purpose, check every member against it." },
      { lec: [9], kind: "key", html: "<b>O</b>pen/Closed: open for extension, closed for modification: add behavior by adding code (new classes), not by editing working code. Probably the most useful of the five." },
      { lec: [9], kind: "key", html: "<b>L</b>iskov Substitution: a subclass object must work anywhere its superclass is expected. Overrides should keep the base’s promises; a <code>BrokenLight</code> whose <code>turnOn()</code> throws is a violation." },
      { lec: [9], html: "<b>I</b>nterface Segregation: clients shouldn’t depend on methods they don’t use (split <code>Switchable</code> out of <code>IoTDevice</code>, since a thermostat is always on)." },
      { lec: [9], html: "<b>D</b>ependency Inversion: high-level and low-level modules both depend on <b>abstractions</b> (interfaces), not on each other’s concrete classes." },
      { lec: [9], kind: "warn", html: "Inheritance couples you to the superclass’s <b>implementation</b>. <code>InstrumentedHashSet</code> counts adds by overriding <code>add</code> and <code>addAll</code>; <code>addAll</code> of 3 items reports <b>6</b>, because <code>HashSet.addAll</code> internally calls the overridden <code>add</code>." },
      { lec: [9], kind: "key", html: "<b>Composition</b>: hold a reference to an object and forward calls to it (<code>InstrumentedSet implements Set</code>, wrapping any <code>Set</code>). More code (forwarding methods), but weaker coupling, you choose what to expose, and the wrapped object can be chosen <b>at run time</b>, which is what enables Decorator and Strategy." },
    ],
    compare: {
      head: ["", "Inheritance", "Composition"],
      rows: [
        ["Code length", "Shorter", "Forwarding methods needed"],
        ["Type compatibility", "Automatic (is-a)", "None unless you implement the interface"],
        ["Coupling", "Strong: to the superclass’s implementation", "Weaker: to the interface"],
        ["What you expose", "Everything the parent has", "Only what you choose"],
        ["Binding", "Fixed at compile time", "Chosen at run time"],
      ],
    },
  },

  details: [
    {
      id: "srp-ocp",
      title: "Single Responsibility and Open/Closed",
      lec: [9],
      html: `
        <p><b>SRP</b>: “A class should have only one reason to change.” It’s cohesion stated as a rule. Write the class’s purpose first, check every field and method against it, and make sure the purpose is fulfilled completely.</p>
        <p><b>OCP</b>: software entities should be <b>open for extension</b> but <b>closed for modification</b>. New features come from new code that plugs in (a new <code>Sorter</code>, a new decorator, a new command class), not from editing existing, tested code. “Extension” means reuse as-is; it doesn’t have to mean inheritance.</p>`,
    },
    {
      id: "lsp",
      title: "Liskov Substitution",
      lec: [9],
      html: `
        <p>Objects of a superclass should be replaceable with objects of a subclass <b>without breaking the program</b>. A subclass may do more, but not less: it shouldn’t strengthen preconditions, weaken postconditions, or throw where the base promised to work.</p>
        <p>A <code>BrokenLight extends Light</code> whose <code>turnOn()</code> throws <code>UnsupportedOperationException</code> violates LSP: code written for <code>Light</code> breaks when handed one.</p>
        <p class="callout tip">When overriding, a safe habit is to call the base version (<code>super.add(e)</code>) and not undo what it did.</p>`,
    },
    {
      id: "isp-dip",
      title: "Interface Segregation and Dependency Inversion",
      lec: [9],
      html: `
        <p><b>ISP</b>: don’t force classes to depend on methods they don’t use. A thermostat can’t be turned off, so <code>turnOn/turnOff</code> moved into a separate <code>Switchable</code> interface.</p>
        <p><b>DIP</b>: high-level modules (a hub, a controller) shouldn’t depend on low-level details (a specific light class); both should depend on abstractions (<code>IoTDevice</code>). Details depend on abstractions, not the other way around.</p>`,
    },
    {
      id: "fragile",
      title: "The fragile base class: InstrumentedHashSet",
      lec: [9],
      html: `
        <p>Goal: count how many elements were ever added to a set. With inheritance, <code>InstrumentedHashSet extends HashSet</code> overrides <code>add</code> (count +1) and <code>addAll</code> (count + size).</p>
        <p>Calling <code>addAll</code> with 3 elements prints <b>6</b>: our <code>addAll</code> adds 3, then calls <code>HashSet.addAll</code>, which internally calls <code>add</code> for each element, and dynamic dispatch runs <b>our</b> <code>add</code>, adding 3 more.</p>
        <p class="callout warn">The subclass silently depends on how the superclass is implemented, which almost nobody reads. That’s strong coupling.</p>`,
    },
    {
      id: "composition",
      title: "Composition: wrap and forward",
      lec: [9],
      html: `
        <p><code>InstrumentedSet implements Set</code> holds a private <code>Set</code> field and forwards each method to it, counting along the way. Now <code>addAll</code> calls <code>s.addAll(...)</code> on the wrapped set, whose internal calls never reach our <code>add</code>, so the count is correct (3).</p>
        <ul>
          <li>It works with <b>any</b> Set (HashSet, TreeSet…), chosen at run time.</li>
          <li>You pick which methods to expose (a stack built from a list can hide <code>add(int, E)</code>).</li>
          <li>Cost: writing forwarding methods.</li>
        </ul>
        <p>Rule of thumb: use inheritance for genuine, sustainable is-a hierarchies; use composition for code reuse.</p>`,
    },
  ],

  code: [
    {
      title: "Inheritance double-counts",
      lec: [9],
      code: `public class InstrumentedHashSet<E> extends HashSet<E> {
    private int addCount = 0;
    @Override public boolean add(E e) { addCount++; return super.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) {
        addCount += c.size();
        return super.addAll(c);     // HashSet.addAll calls add(...) for each → counted again
    }
    public int getAddCount() { return addCount; }
}

InstrumentedHashSet<String> s = new InstrumentedHashSet<>();
s.addAll(List.of("A", "B", "C"));
System.out.println(s.getAddCount());   // 6`,
    },
    {
      title: "Composition counts correctly",
      lec: [9],
      code: `public class InstrumentedSet<E> implements Set<E> {
    private final Set<E> s;          // wrapped, chosen at run time
    private int addCount = 0;
    public InstrumentedSet(Set<E> s) { this.s = s; }

    @Override public boolean add(E e) { addCount++; return s.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) {
        addCount += c.size();
        return s.addAll(c);          // the wrapped set's add, not ours
    }
    // ...forward size(), contains(), etc. to s
}`,
    },
  ],

  flashcards: [
    { front: "SRP", back: "A class should have only one reason to change." },
    { front: "OCP", back: "Open for extension, closed for modification: add new code rather than editing working code." },
    { front: "LSP", back: "Subclass objects must work anywhere the superclass is expected." },
    { front: "ISP", back: "Clients shouldn’t depend on methods they don’t use; split fat interfaces." },
    { front: "DIP", back: "High- and low-level modules both depend on abstractions." },
    { front: "<code>InstrumentedHashSet.addAll</code> of 3 items counts…", back: "6, because HashSet.addAll calls the overridden add." },
    { front: "Composition", back: "Hold an object and forward calls to it. Weaker coupling, run-time choice, but needs forwarding code." },
    { front: "Inheritance binds at…; composition at…", back: "Compile time; run time." },
  ],

  quiz: [
    {
      type: "mc", lec: [9],
      q: "<code>ReadOnlyList extends ArrayList</code> and overrides <code>add</code> to throw. Code that expects any <code>List</code> to accept adds now crashes. Which principle is violated?",
      options: ["Liskov Substitution", "Single Responsibility", "Interface Segregation", "Open/Closed"],
      answer: 0,
      whys: [null, "Responsibility count isn’t the issue.", "Close, but the problem is a subclass breaking its parent’s promise.", "Not about modification vs extension."],
      explain: "A subtype can’t be safely substituted for its supertype.",
    },
    {
      type: "mc", lec: [9],
      q: "Adding a new export format requires editing a 300-line <code>switch</code> in <code>Exporter</code> every time. Which principle does the design fail?",
      options: ["Open/Closed", "Liskov Substitution", "Dependency Inversion only", "None"],
      answer: 0,
      whys: [null, "No subclass is misbehaving.", "DIP isn’t the main issue.", "It should be possible to add formats without editing working code."],
      explain: "With an <code>ExportFormat</code> interface, each format is a new class, and nothing old changes.",
    },
    {
      type: "mc", lec: [9],
      q: "Why does <code>InstrumentedHashSet</code>’s count come out double after <code>addAll</code>?",
      options: ["<code>HashSet.addAll</code> internally calls <code>add</code>, which dispatches to the overridden, counting <code>add</code>", "<code>super.addAll</code> runs both HashSet’s and the subclass’s addAll, so the size is added twice", "HashSet keeps duplicates during addAll and removes them afterward, so each element is added twice", "The count is incremented once by addAll and once more when the set resizes its internal table"],
      answer: 0,
      whys: [null, "super.addAll runs only HashSet’s version, which then calls add.", "Sets never hold duplicates, even temporarily.", "Resizing doesn’t touch the count; the extra calls come from add being overridden."],
      explain: "Inheritance couples the subclass to the parent’s internal implementation.",
    },
    {
      type: "tf", lec: [9],
      q: "True or false: composition lets you choose the wrapped implementation at run time.",
      answer: true,
      explain: "That run-time flexibility is what Decorator and Strategy rely on.",
    },
  ],
});
