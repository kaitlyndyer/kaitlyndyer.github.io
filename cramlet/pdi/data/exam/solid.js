// Exam questions for SOLID & Composition over Inheritance (lecture 9). See ../../../course/exam.js for the format.
registerExam("solid", [
  {
    id: "trace-counting-set", type: "trace", lec: [9], sec: "fragile",
    q: "What prints?",
    code: `class CountingSet extends HashSet<String> {
    int count = 0;
    @Override public boolean add(String s) { count++; return super.add(s); }
    @Override public boolean addAll(Collection<? extends String> c) {
        count += c.size();
        return super.addAll(c);
    }
}
CountingSet set = new CountingSet();
set.add("x");
set.addAll(List.of("a", "b"));
System.out.println(set.count);`,
    out: { kind: "output", text: "5" },
    explain: "1 for <code>add(\"x\")</code>, 2 from our <code>addAll</code>, then the parent’s <code>addAll</code> calls our overridden <code>add</code> twice more: 1 + 2 + 2 = 5. That hidden dependence on the parent’s implementation is why composition is safer here.",
  },
  {
    id: "mc-lsp-violate", type: "mc", lec: [9], sec: "lsp",
    q: "<code>Penguin extends Bird</code> overrides <code>fly()</code> to throw <code>UnsupportedOperationException</code>. A method that makes every <code>Bird</code> in a list fly crashes. Which principle is violated?",
    options: ["Liskov Substitution", "Open/Closed", "Single Responsibility", "Dependency Inversion"],
    answer: 0,
    whys: [null, "Nothing about modification vs extension.", "Penguin’s responsibilities aren’t the problem.", "The problem isn’t which abstractions are depended on."],
    explain: "A subclass that can’t do what the superclass promises can’t be substituted.",
  },
  {
    id: "mc-isp", type: "mc", lec: [9], sec: "isp-dip",
    q: "<code>Printer</code> has <code>print</code>, <code>scan</code>, <code>fax</code>. A cheap printer implements <code>scan</code> and <code>fax</code> by throwing. Which principle suggests splitting the interface?",
    options: ["Interface Segregation", "Liskov Substitution only", "Single Responsibility of the cheap printer", "Open/Closed"],
    answer: 0,
    whys: [null, "Throwing does break substitutability, but the root fix the question asks for (splitting the interface) is ISP.", "The cheap printer isn’t doing too much.", "Not the main issue."],
    explain: "Clients shouldn’t depend on methods they don’t use: split into Printer / Scanner / Fax.",
  },
  {
    id: "mc-ocp", type: "mc", lec: [9], sec: "srp-ocp",
    q: "Which change best follows the Open/Closed Principle?",
    options: ["Adding a new <code>Sorter</code> implementation and passing it in", "Adding a new case to an existing switch in a tested class", "Copying a class and editing the copy", "Making every field public so others can extend behavior"],
    answer: 0,
    whys: [null, "That modifies working code.", "Duplication isn’t extension.", "That breaks information hiding."],
    explain: "New behavior by adding code, not modifying it.",
  },
  {
    id: "mc-srp", type: "mc", lec: [9], sec: "srp-ocp",
    q: "<code>ReportCard</code> computes GPAs, formats a PDF, and emails parents. What does SRP say?",
    options: ["It has three reasons to change; split those responsibilities into separate classes", "It’s fine: SRP is about methods, and each method does one thing", "Move the three jobs into static methods so the class keeps no state", "Merge it into <code>Student</code>, since every responsibility is about a student"],
    answer: 0,
    whys: [null, "SRP is about classes having one reason to change.", "Static methods don’t change how many responsibilities the class has.", "That makes Student responsible for even more."],
    explain: "One reason to change per class.",
  },
  {
    id: "mc-comp-vs-inh", type: "mc", lec: [9], sec: "composition",
    q: "Which is an advantage of composition over inheritance?",
    options: ["Weaker coupling, and the wrapped object can be chosen at run time", "Less code, because the wrapper inherits every method without forwarding", "Type compatibility for free, because the wrapper is automatically a subtype", "Every parent method is exposed, so clients get the full API with no extra work"],
    answer: 0,
    whys: [null, "Composition needs forwarding methods: more code.", "Inheritance gives type compatibility for free; composition doesn’t.", "That’s inheritance, and it’s often a downside."],
    explain: "Composition couples to an interface and binds at run time.",
  },
  {
    id: "mc-dip", type: "mc", lec: [9], sec: "isp-dip",
    q: "A <code>Hub</code> calls methods on concrete <code>PhilipsBulb</code> objects. Which change applies Dependency Inversion?",
    options: ["Have <code>Hub</code> and the bulbs both depend on a <code>Light</code> interface", "Have <code>Hub</code> create its PhilipsBulb objects itself, so callers don’t depend on bulbs", "Move the bulb logic into <code>Hub</code>, so the high-level module owns the details", "Make <code>PhilipsBulb</code> extend <code>Hub</code>, so the detail depends on the high-level module"],
    answer: 0,
    whys: [null, "Creating concrete bulbs inside Hub couples it even more tightly.", "That kills cohesion and still depends on details.", "Inheritance between unrelated roles isn’t inversion; both should depend on an abstraction."],
    explain: "High- and low-level modules depend on an abstraction.",
  },
  {
    id: "design-stack", type: "design", lec: [9], sec: "composition",
    q: "You need a <code>Stack</code> that only allows push/pop/peek, reusing <code>ArrayList</code>’s storage. Which design?",
    options: ["A <code>Stack</code> class with a private <code>ArrayList</code> field, forwarding push/pop/peek to it", "<code>Stack extends ArrayList</code>", "<code>Stack extends ArrayList</code> and override every other method to throw", "Copy ArrayList’s source code"],
    answer: 0,
    whys: [null, "It would expose add(index), remove(index)… breaking the stack’s rules.", "Throwing breaks Liskov substitution.", "Duplication."],
    model: "Composition lets you <b>choose what to expose</b>. Inheriting from ArrayList would expose every list method (insert in the middle, etc.), and overriding them to throw would violate LSP. Wrapping a private list and forwarding only push/pop/peek reuses the code without the unwanted overlap.",
    explain: "Partial overlap → composition.",
  },
]);
