// Exam questions for Decorator & Strategy (lecture 10). See ../../../course/exam.js for the format.
registerExam("decorator-strategy", [
  {
    id: "trace-pizza", type: "trace", lec: [10], sec: "decorator",
    q: "What prints?",
    code: `interface Pizza { int cost(); }
record Plain() implements Pizza { public int cost() { return 10; } }
abstract class Topping implements Pizza {
    protected final Pizza inner;
    Topping(Pizza p) { inner = p; }
}
class Cheese extends Topping {
    Cheese(Pizza p) { super(p); }
    public int cost() { return 2 + inner.cost(); }
}
class Olives extends Topping {
    Olives(Pizza p) { super(p); }
    public int cost() { return inner.cost() * 2; }
}
System.out.println(new Olives(new Cheese(new Plain())).cost() + " "
                 + new Cheese(new Olives(new Plain())).cost());`,
    out: { kind: "output", text: "24 22" },
    explain: "Outer layers run last. Olives(Cheese(Plain)) = (2 + 10) × 2 = 24. Cheese(Olives(Plain)) = 2 + 10 × 2 = 22. Wrapping order matters.",
  },
  {
    id: "mc-identify-decorator", type: "mc", lec: [10], sec: "decorator",
    code: `Writer w = new UpperCaseWriter(new TimestampWriter(new FileWriter("log.txt")));`,
    q: "Which design pattern does this line show?",
    options: ["Decorator", "Strategy", "Command", "Factory method"],
    answer: 0,
    whys: [null, "Strategy swaps one algorithm; here writers wrap writers.", "No instruction objects.", "No factory."],
    explain: "Each writer is-a Writer and wraps another Writer, adding behavior.",
  },
  {
    id: "mc-identify-strategy", type: "mc", lec: [10], sec: "strategy",
    code: `Compressor c = new Compressor(new ZipAlgorithm());
c.setAlgorithm(new GzipAlgorithm());
c.compress(file);`,
    q: "Which design pattern is this?",
    options: ["Strategy", "Decorator", "Command", "Hexagonal architecture"],
    answer: 0,
    whys: [null, "Nothing is wrapped in its own type.", "No instruction objects.", "That’s an architecture, not this pattern."],
    explain: "The compression algorithm is injected and swappable.",
  },
  {
    id: "mc-explosion", type: "mc", lec: [10], sec: "explosion",
    q: "A game has characters that can have any combination of armor, wings and a shield. Using one subclass per combination is a problem because…",
    options: ["The number of classes multiplies with every new feature (class explosion)", "A class can extend only one parent, so a character can’t have both armor and wings", "Subclasses would have to override every method to add their feature’s behavior", "The combinations can’t be type-checked, so the wrong subclass could be used at run time"],
    answer: 0,
    whys: [null, "Single inheritance isn’t the problem the lecture names; the count of classes is.", "Overriding isn’t the problem; the number of combinations is.", "The compiler type-checks subclasses fine."],
    explain: "Decorator composes features at run time instead.",
  },
  {
    id: "mc-decorator-isa-hasa", type: "mc", lec: [10], sec: "decorator",
    q: "In Decorator, the abstract decorator class…",
    options: ["implements the component interface <b>and</b> holds a reference to a component", "holds a reference to a component but doesn’t implement the component interface", "extends the concrete component, so it inherits the behavior it decorates", "implements the component interface and re-implements each method from scratch"],
    answer: 0,
    whys: [null, "Without implementing it, it couldn’t be used or wrapped as a component.", "Extending a concrete class brings back the explosion.", "It delegates to the wrapped component instead of re-implementing."],
    explain: "Is-a for type compatibility, has-a for delegation.",
  },
  {
    id: "mc-jdk-decorator", type: "mc", lec: [10], sec: "streams",
    q: "Which JDK classes are a classic example of Decorator?",
    options: ["<code>BufferedOutputStream</code> and <code>PrintStream</code> wrapping an <code>OutputStream</code>", "<code>Comparator</code> implementations passed to <code>Collections.sort</code>", "<code>ArrayList</code> and <code>LinkedList</code> implementing <code>List</code>", "<code>AbstractList</code> extended by <code>ArrayList</code> to share code"],
    answer: 0,
    whys: [null, "A Comparator passed to sort is Strategy.", "Two implementations of List, not wrappers.", "That’s inheritance for code sharing (skeletal implementation)."],
    explain: "<code>FilterOutputStream</code> is the abstract decorator.",
  },
  {
    id: "mc-dec-vs-strat", type: "mc", lec: [10], sec: "strategy",
    q: "Which statement correctly contrasts Decorator and Strategy?",
    options: ["Decorator adds behavior around an object, keeping its interface; Strategy changes how an object does its work inside", "Decorator swaps the algorithm an object uses; Strategy wraps an object to add new responsibilities", "Decorator needs inheritance from the concrete class; Strategy needs only composition", "Decorator can be implemented with lambdas; Strategy always needs a named class"],
    answer: 0,
    whys: [null, "That’s reversed.", "Both rely on composition with interfaces.", "One-method strategies are often lambdas."],
    explain: "Gift-wrapping vs swapping the guts.",
  },
  {
    id: "fill-strategy", type: "fill", lec: [10], sec: "strategy",
    q: "Fill in the blanks so <code>Checkout</code> uses an injectable discount strategy.",
    code: `public interface DiscountRule { double apply(double total); }

public class Checkout {
    private [[1]] rule;
    public Checkout(DiscountRule rule) { this.rule = rule; }
    public double total(double raw) { return rule.[[2]](raw); }
}

Checkout c = new Checkout(t -> t * 0.9);   // a lambda works because DiscountRule has [[3]] abstract method`,
    blanks: [["DiscountRule"], ["apply"], ["one", "1", "a single", "exactly one"]],
    explain: "The client stores the strategy interface and calls it. A one-method interface is functional, so a lambda works.",
  },
]);
