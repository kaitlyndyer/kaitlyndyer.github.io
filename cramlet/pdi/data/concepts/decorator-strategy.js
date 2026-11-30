registerConcept({
  id: "decorator-strategy",
  oneLiner:
    "<b>Decorator</b> wraps an object in another object of the <b>same type</b> to add behavior around it (coffee + milk + sugar). <b>Strategy</b> pulls an <b>algorithm</b> out into an interface so it can be swapped in (an <code>Arranger</code> with a pluggable <code>Sorter</code>).",

  related: ["solid", "command", "lambdas"],

  summary: {
    keyPoints: [
      { lec: [10], html: "Problem: beverages with any combination of ingredients. One subclass per combination (<code>CoffeeWithMilkAndSugar</code>…) causes a <b>class explosion</b>." },
      { lec: [10], kind: "key", html: "<b>Decorator</b>: an abstract <code>BeverageWithIngredient</code> both <b>is-a</b> <code>Beverage</code> (implements it) and <b>has-a</b> <code>Beverage</code> (the <code>delegate</code> it wraps). <code>BeverageWithMilk.getCost()</code> = milk price + <code>delegate.getCost()</code>." },
      { lec: [10], html: "You compose decorators at run time: <code>new BeverageWithSugar(new BeverageWithMilk(new RegularCoffee(Size.Large)))</code>. Callers still just call <code>getCost()</code>. Roles: Component, ConcreteComponent, AbstractDecorator, ConcreteDecorator." },
      { lec: [10], html: "The JDK uses Decorator for streams: <code>FilterOutputStream</code> is the abstract decorator; <code>BufferedOutputStream</code>, <code>PrintStream</code> and custom filters (e.g., a lower-casing stream) can be stacked in any order." },
      { lec: [10], kind: "key", html: "<b>Strategy</b>: carve the varying algorithm out into an interface (<code>Sorter</code>) and inject it: <code>new Arranger(new MergeSorter())</code>. Add a setter to swap it later. Roles: Client, Strategy, ConcreteStrategy (and possibly a composite strategy like a hybrid sorter)." },
      { lec: [10], html: "A single-method strategy can be a <b>lambda</b>. A <code>Comparator</code> passed to <code>sort</code> is a strategy." },
      { lec: [10], kind: "warn", html: "Telling them apart: <b>Decorator</b> keeps the same interface and <b>adds to</b> what an existing object does (wrapping). <b>Strategy</b> changes <b>how</b> an object does its job internally (swapping its “guts”)." },
    ],
    compare: {
      head: ["", "Decorator", "Strategy"],
      rows: [
        ["Purpose", "Add responsibilities around an object", "Swap the algorithm an object uses"],
        ["Structure", "Wrapper is-a and has-a Component", "Client has-a Strategy interface"],
        ["Analogy", "Gift-wrapping (order matters)", "Replacing a pumpkin’s guts"],
        ["Java example", "<code>new BufferedOutputStream(new FileOutputStream(..))</code>", "<code>list.sort(Comparator.comparing(..))</code>"],
      ],
    },
  },

  details: [
    {
      id: "explosion",
      title: "The problem: combinations explode",
      lec: [10],
      html: `
        <p>A coffee shop sells beverages with any mix of ingredients. Subclassing every combination (<code>CoffeeWithMilk</code>, <code>DecafWithSugar</code>, <code>CoffeeWithMilkAndSugar</code>…) multiplies classes with every new ingredient. A single class with a list of ingredients puts every cost rule in one place, so it changes for every new ingredient.</p>`,
    },
    {
      id: "decorator",
      title: "Decorator",
      lec: [10],
      html: `
        <ul>
          <li><b>Component</b>: the interface (<code>Beverage</code> with <code>getCost()</code>, <code>getSize()</code>).</li>
          <li><b>ConcreteComponent</b>: the thing being decorated (<code>RegularCoffee</code>).</li>
          <li><b>AbstractDecorator</b>: <code>BeverageWithIngredient implements Beverage</code> and holds a <code>Beverage delegate</code>; it forwards by default.</li>
          <li><b>ConcreteDecorator</b>: <code>BeverageWithMilk</code> adds its cost to <code>delegate.getCost()</code>.</li>
        </ul>
        <p>Because each decorator <b>is a</b> Beverage, it can wrap another decorator. Coupling is between <b>objects</b> at run time, not between concrete classes. You enhance <code>getCost</code> without changing any existing class (Open/Closed).</p>
        <p class="callout tip">Think gift-wrapping: each layer wraps the previous one, and the order can matter (e.g., a filter that lower-cases then encrypts ≠ encrypts then lower-cases).</p>`,
    },
    {
      id: "streams",
      title: "Decorators in the JDK: I/O streams",
      lec: [10],
      html: `
        <p><code>OutputStream</code> is the component. <code>FilterOutputStream</code> is the general decorator that wraps another <code>OutputStream</code>. <code>BufferedOutputStream</code> (adds buffering) and <code>PrintStream</code> (adds printing) are concrete decorators, and you can write your own (a stream that lower-cases bytes, a shift cipher). The same idea exists for input streams (<code>FilterInputStream</code>) and character streams (<code>FilterReader</code>/<code>FilterWriter</code>).</p>`,
    },
    {
      id: "strategy",
      title: "Strategy",
      lec: [10],
      html: `
        <p>An <code>Arranger</code> stores readings and sometimes returns them sorted, but which sorting algorithm is best depends on the data. Subclassing (<code>MergeArranger</code>, <code>QuickArranger</code>) creates near-duplicate classes, and you can’t switch algorithms for an existing object without copying its data.</p>
        <p>Strategy pulls the algorithm out into a <code>Sorter</code> interface. <code>Arranger</code> holds a <code>Sorter</code> field set through the constructor (and maybe a setter). New algorithm? New class; <code>Arranger</code> doesn’t change. A <b>composite strategy</b> can combine others (a hybrid merge sort that switches to insertion sort for small ranges).</p>
        <p>One-method strategies are often lambdas: a <code>Comparator</code> is the most common strategy in Java.</p>`,
    },
  ],

  code: [
    {
      title: "Decorator",
      lec: [10],
      code: `interface Beverage { double getCost(); Size getSize(); }

abstract class BeverageWithIngredient implements Beverage {   // is-a Beverage
    protected final Beverage delegate;                          // has-a Beverage
    protected BeverageWithIngredient(Beverage d) { delegate = d; }
    public Size getSize() { return delegate.getSize(); }
}

class BeverageWithMilk extends BeverageWithIngredient {
    BeverageWithMilk(Beverage b) { super(b); }
    public double getCost() { return 0.50 + delegate.getCost(); }
}

Beverage bev = new RegularCoffee(Size.MEDIUM);   // say 2.00
bev = new BeverageWithMilk(bev);                 // 2.50
bev = new BeverageWithMilk(bev);                 // double milk: 3.00
System.out.println(bev.getCost());`,
    },
    {
      title: "Strategy",
      lec: [10],
      code: `public interface Sorter {
    <T extends Comparable<T>> void sort(List<T> data, int left, int right);
}

public class Arranger<T extends Comparable<T>> {
    private final List<T> data = new ArrayList<>();
    private Sorter sorter;                               // the strategy
    public Arranger(Sorter sorter) { this.sorter = sorter; }
    public void setSorter(Sorter s) { this.sorter = s; } // swap at run time
    public List<T> arrange() {
        sorter.sort(data, 0, data.size() - 1);
        return new ArrayList<>(data);
    }
}

new Arranger<Double>(new MergeSorter());`,
    },
  ],

  flashcards: [
    { front: "Decorator in one line", back: "A wrapper that is-a and has-a Component, adding behavior around the wrapped object." },
    { front: "Strategy in one line", back: "An algorithm pulled out behind an interface and injected, so it can be swapped." },
    { front: "Decorator roles", back: "Component, ConcreteComponent, AbstractDecorator, ConcreteDecorator." },
    { front: "Strategy roles", back: "Client (context), Strategy interface, ConcreteStrategy." },
    { front: "Decorator in the JDK", back: "I/O streams: <code>FilterOutputStream</code>, <code>BufferedOutputStream</code>, <code>PrintStream</code>." },
    { front: "Strategy in the JDK", back: "<code>Comparator</code> passed to <code>sort</code>." },
    { front: "What problem does Decorator avoid?", back: "A class explosion from subclassing every combination of features." },
    { front: "Decorator vs Strategy", back: "Decorator adds around (same interface, wraps). Strategy swaps the inside (how it works)." },
  ],

  quiz: [
    {
      type: "mc", lec: [10],
      q: "A <code>Notifier</code> can send by email; you want to add SMS and Slack in any combination at run time, without a class for each combination. Which pattern fits?",
      options: ["Decorator: wrap the notifier in SMS and Slack notifiers that each also forward", "Strategy: inject one SendStrategy chosen at run time from email, SMS or Slack", "Command: make each channel a SendCommand that the notifier executes", "Factory method: a method that builds the right notifier subclass for each combination"],
      answer: 0,
      whys: [null, "Strategy picks one way to send; here channels stack.", "Commands wrap instructions; they don’t combine channels around one notifier.", "A subclass per combination is the class explosion we’re avoiding."],
      explain: "Each decorator adds its channel, then calls the wrapped notifier.",
    },
    {
      type: "mc", lec: [10],
      q: "A map app computes routes by driving, walking or cycling, and the user can switch modes. Which pattern fits best?",
      options: ["Strategy: a <code>RouteAlgorithm</code> interface injected into the planner", "Decorator: wrap the driving route with walking and cycling adjustments", "Command: one command object per travel mode that the planner executes", "Factory method: build a new planner subclass whenever the mode changes"],
      answer: 0,
      whys: [null, "Nothing is layered; one algorithm replaces another.", "The point is the routing algorithm, not user instructions.", "Subclassing the planner per mode is what Strategy avoids."],
      explain: "Interchangeable algorithms behind one interface = Strategy.",
    },
    {
      type: "mc", lec: [10],
      q: "In Decorator, why must the abstract decorator <b>implement</b> the component interface?",
      options: ["So a decorated object can be used (and wrapped again) anywhere the component is expected", "So it can inherit the concrete component’s code instead of delegating to a wrapped object", "So the component interface can call the decorator’s extra methods directly", "So each concrete decorator is forced to override every method of the component"],
      answer: 0,
      whys: [null, "Decorators delegate to a wrapped object; they don’t inherit concrete code.", "Callers see only the component interface.", "Implementing the interface is about substitutability, not forcing overrides."],
      explain: "is-a gives type compatibility; has-a gives delegation.",
    },
    {
      type: "tf", lec: [10],
      q: "True or false: a <code>Comparator</code> passed to <code>list.sort(...)</code> is an example of the Strategy pattern.",
      answer: true,
      explain: "It’s an interchangeable comparison algorithm injected into the sort.",
    },
  ],
});
