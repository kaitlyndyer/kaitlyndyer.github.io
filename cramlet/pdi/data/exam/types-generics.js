registerExam("types-generics", [
  {
    id: "trace-pass-by-value", type: "trace", lec: [3], sec: "pass-by-value",
    q: "What does this print?",
    code: `static void addOne(List<Integer> list) { list.add(1); }
static void replace(List<Integer> list) {
    list = new ArrayList<>();
    list.add(99);
}
static void bump(int n) { n = n + 1; }

List<Integer> nums = new ArrayList<>();
addOne(nums);
replace(nums);
int k = 5;
bump(k);
System.out.println(nums + " " + k);`,
    out: { kind: "output", text: "[1] 5" },
    explain: "Java passes <b>copies of values</b>. For an object, the value is a reference, so <code>addOne</code> mutates the same list. <code>replace</code> only points its own copy of the reference at a new list, which the caller never sees. <code>bump</code> changes its own copy of the int.",
  },
  {
    id: "fill-generics", type: "fill", lec: [3], sec: "generics",
    q: "Fill in the blanks so this compiles without warnings and <code>first</code> needs no cast.",
    code: `List<[[1]]> names = new ArrayList<[[2]]>();
names.add("Ada");
[[3]] first = names.get(0);`,
    blanks: [["String"], ["", "String"], ["String", "var"]],
    explain: "<code>List&lt;String&gt;</code> tells the compiler what the list holds, so <code>get</code> returns a <code>String</code>. On the right, the empty diamond <code>&lt;&gt;</code> lets Java infer the type.",
  },
  {
    id: "mc-raw", type: "multi", lec: [3], sec: "raw",
    q: "Which statements about raw types like <code>List list = new ArrayList();</code> are true?",
    options: ["The compiler can’t check what you put into the list", "Mistakes show up later, as a ClassCastException at runtime", "They make the program run faster", "You need casts when you take elements out"],
    answers: [0, 1, 3],
    whys: [null, null, "Raw types don’t change speed.", null],
    explain: "A raw type throws away the element type, so the compiler can’t catch wrong insertions; you cast on the way out, and a wrong cast fails at runtime. Generics move those errors to compile time. Speed isn’t affected.",
  },
]);

// ---------- Batch 2 (lecture 3) ----------
registerExam("types-generics", [
  {
    id: "trace-array-param", type: "trace", lec: [3], sec: "pass-by-value",
    q: "What does this print?",
    code: `static void bump(int[] a, int b) {
    a[0]++;
    b++;
}

int[] arr = {1, 2};
int x = 1;
bump(arr, x);
System.out.println(arr[0] + " " + x);`,
    out: { kind: "output", text: "2 1" },
    explain: "Both arguments are copied. <code>a</code> gets a copy of the <b>address</b>, so <code>a[0]++</code> changes the caller’s array. <code>b</code> gets a copy of the <b>value</b> 1, so <code>b++</code> never reaches <code>x</code>.",
  },
  {
    id: "trace-reassign-param", type: "trace", lec: [3], sec: "pass-by-value",
    q: "What does this print?",
    code: `static void change(List<String> list) {
    list.add("b");
    list = new ArrayList<>();
    list.add("c");
}

List<String> items = new ArrayList<>();
items.add("a");
change(items);
System.out.println(items);`,
    out: { kind: "output", text: "[a, b]" },
    explain: "<code>list.add(\"b\")</code> mutates the caller’s list (same object). Then <code>list</code> is pointed at a brand-new list, which the caller never sees, so <code>\"c\"</code> goes nowhere.",
  },
  {
    id: "trace-alias", type: "trace", lec: [3], sec: "two-types",
    q: "What does this print?",
    code: `List<Integer> a = new ArrayList<>();
List<Integer> b = a;
b.add(5);
System.out.println(a.size() + " " + (a == b));`,
    out: { kind: "output", text: "1 true" },
    explain: "<code>b = a</code> copies the reference, not the list. Both variables point to the same object, so adding through <code>b</code> shows up in <code>a</code>, and <code>==</code> is true.",
  },
  {
    id: "trace-string-eq", type: "trace", lec: [3, 6], sec: "two-types",
    q: "What does this print?",
    code: `String a = new String("lamp");
String b = new String("lamp");
System.out.println((a == b) + " " + a.equals(b));`,
    out: { kind: "output", text: "false true" },
    explain: "Two <code>new</code> calls make two different objects, so <code>==</code> (same object?) is false. <code>equals</code> compares the text, so it’s true.",
  },
  {
    id: "trace-unbox-null", type: "trace", lec: [3], sec: "wrappers",
    q: "What happens?",
    code: `Map<String, Integer> temps = new HashMap<>();
temps.put("kitchen", 21);
int t = temps.get("garage");
System.out.println(t);`,
    out: { kind: "exception" },
    explain: "<code>get</code> returns <code>null</code> for a missing key. Auto-unboxing <code>null</code> into an <code>int</code> throws a <code>NullPointerException</code>. (Using <code>Integer t</code> would just store null.)",
  },
  {
    id: "bug-string-eq", type: "bug", lec: [3], sec: "two-types",
    q: "This sometimes returns <code>false</code> even when the room is in the list. Which line is the bug, and how do you fix it?",
    lines: [
      "public static boolean hasRoom(List<String> rooms, String target) {",
      "    for (String r : rooms) {",
      "        if (r == target) {",
      "            return true;",
      "        }",
      "    }",
      "    return false;",
      "}",
    ],
    answer: 2,
    fixes: ["Use <code>r.equals(target)</code>", "Use <code>r = target</code>", "Change <code>String</code> to <code>char[]</code>", "Return <code>true</code> after the loop"],
    fix: 0,
    explain: "<code>==</code> checks whether two references point to the <b>same object</b>. Two strings with the same text can be different objects, so compare values with <code>equals</code>.",
  },
  {
    id: "bug-raw-list", type: "bug", lec: [3], sec: "raw",
    q: "The last line throws a <code>ClassCastException</code>. Which line should you change so the <b>compiler</b> catches the mistake instead, and how?",
    lines: [
      "List lights = new ArrayList();",
      "lights.add(new Light(\"desk\", 50));",
      "lights.add(\"kitchen\");",
      "Light l = (Light) lights.get(1);",
    ],
    answer: 0,
    fixes: ["Declare it as <code>List&lt;Light&gt; lights = new ArrayList&lt;&gt;();</code>", "Wrap the cast in try/catch", "Use a <code>LinkedList</code> instead", "Cast to <code>Object</code> instead"],
    fix: 0,
    explain: "A raw <code>List</code> accepts anything, so the mistake only shows up at runtime. With <code>List&lt;Light&gt;</code>, line 3 becomes a compile error and the cast disappears.",
  },
  {
    id: "bug-reset", type: "bug", lec: [3], sec: "pass-by-value",
    q: "The author expected this to print <code>0 0</code>, but it prints <code>5 0</code>. Which line doesn’t do what they expected, and how do you fix it?",
    lines: [
      "static void resetAll(int count, List<Light> lights) {",
      "    count = 0;",
      "    lights.clear();",
      "}",
      "",
      "int alerts = 5;",
      "List<Light> on = new ArrayList<>(List.of(desk, lamp));",
      "resetAll(alerts, on);",
      "System.out.println(alerts + \" \" + on.size());",
    ],
    answer: 1,
    fixes: ["Don’t change the parameter; set <code>alerts = 0</code> at the call site (or return the new value and assign it)", "Change <code>int</code> to <code>Integer</code>", "Make <code>count</code> <code>final</code>", "Call <code>lights.clear()</code> first"],
    fix: 0,
    explain: "<code>count</code> is a copy of <code>alerts</code>, so setting it to 0 changes only the copy. <code>lights.clear()</code> works because it mutates the shared list. (<code>Integer</code> wouldn’t help: reassigning a parameter is never visible to the caller.)",
  },
  {
    id: "fill-box", type: "fill", lec: [3], sec: "generics",
    q: "Fill in the blanks to make a generic <code>Box</code> class, then create one that holds whole numbers.",
    code: `public class Box[[1]] {
    private T item;
    public void put([[2]] item) { this.item = item; }
    public T get() { return item; }
}

Box<[[3]]> b = new Box<>();`,
    blanks: [["<T>"], ["T"], ["Integer"]],
    explain: "The class declares its type parameter as <code>&lt;T&gt;</code>, then uses <code>T</code> like any type. Type arguments must be reference types, so whole numbers use the wrapper <code>Integer</code>, not <code>int</code>.",
  },
  {
    id: "write-pair", type: "write", lec: [3], sec: "generics",
    q: "Write a generic class <code>Pair&lt;A, B&gt;</code> with two <code>private final</code> fields, a constructor that takes both values, and getters <code>first()</code> and <code>second()</code>.",
    rubric: [
      { text: "<code>class Pair&lt;A, B&gt;</code>", re: "class\\s+Pair\\s*<\\s*A\\s*,\\s*B\\s*>" },
      { text: "<code>private final</code> fields of type <code>A</code> and <code>B</code>", re: "^(?=[\\s\\S]*private\\s+final\\s+A\\s+\\w+\\s*;)(?=[\\s\\S]*private\\s+final\\s+B\\s+\\w+\\s*;)", flags: "" },
      { text: "Constructor <code>Pair(A …, B …)</code> that sets both fields", re: "Pair\\s*\\(\\s*A\\s+\\w+\\s*,\\s*B\\s+\\w+\\s*\\)\\s*\\{[^}]*=[^}]*=" },
      { text: "<code>public A first()</code>", re: "public\\s+A\\s+first\\s*\\(\\s*\\)" },
      { text: "<code>public B second()</code>", re: "public\\s+B\\s+second\\s*\\(\\s*\\)" },
    ],
    model: `public class Pair<A, B> {
    private final A first;
    private final B second;

    public Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    public A first() { return first; }
    public B second() { return second; }
}`,
    explain: "A class can have several type parameters. Inside, <code>A</code> and <code>B</code> work like ordinary types. Callers pick them, as in <code>new Pair&lt;String, Integer&gt;(\"desk\", 80)</code>.",
  },
  {
    id: "mc-primitive", type: "mc", lec: [3], sec: "two-types",
    q: "Which of these is <b>not</b> a primitive type?",
    options: ["<code>char</code>", "<code>long</code>", "<code>String</code>", "<code>boolean</code>"],
    answer: 2,
    whys: ["char is a primitive.", "long is a primitive.", null, "boolean is a primitive."],
    explain: "<code>String</code> is a class, so it’s a reference type. The 8 primitives are boolean, byte, short, int, long, float, double, and char.",
  },
  {
    id: "multi-legal-generic", type: "multi", lec: [3], sec: "wrappers",
    q: "Which declarations compile?",
    options: ["<code>List&lt;Integer&gt; a = new ArrayList&lt;&gt;();</code>", "<code>List&lt;int&gt; b = new ArrayList&lt;&gt;();</code>", "<code>Map&lt;String, Double&gt; c = new HashMap&lt;&gt;();</code>", "<code>Set&lt;char&gt; d = new HashSet&lt;&gt;();</code>"],
    answers: [0, 2],
    whys: [null, "Type arguments can’t be primitives; use Integer.", null, "Type arguments can’t be primitives; use Character."],
    explain: "Type arguments must be <b>reference</b> types. Use the wrappers <code>Integer</code> and <code>Character</code> instead of <code>int</code> and <code>char</code>.",
  },
  {
    id: "design-int-array", type: "design", lec: [3], sec: "wrappers",
    q: "You’ll store exactly 10 million temperature readings (whole numbers) and do a lot of math on them. Which is the better choice?",
    options: ["<code>List&lt;Integer&gt;</code>", "<code>int[]</code>", "<code>List&lt;Object&gt;</code>", "<code>Map&lt;Integer, Integer&gt;</code>"],
    answer: 1,
    whys: ["Boxing 10 million Integers wastes memory and time.", null, "Object loses the type and adds boxing.", "A map adds overhead you don’t need."],
    model: "The size is fixed and known, and primitives are <b>faster and smaller</b> than wrappers. Every <code>Integer</code> is a separate object reached through a reference, and the math would box and unbox constantly. A plain <code>int[]</code> stores the values contiguously.",
    explain: "Prefer primitives when you can. Use wrappers when a generic type requires them.",
  },
]);

// ---------- Batch 6 (exam-style multiple choice) ----------
registerExam("types-generics", [
  {
    id: "mc6-static-typing", type: "mc", lec: [3], sec: "generics",
    q: "<code>Light l = new Fan(\"attic\", 2);</code> is rejected before the program ever runs, because a Fan isn’t a Light. Which property of Java is at work?",
    options: ["Types are checked by the compiler, before the program runs", "Types are only checked when that line executes", "Any object with the right method names is accepted", "The JVM guesses the intended type"],
    answer: 0,
    whys: [null, "That’s dynamic typing, like Python.", "That’s duck typing; Java checks declared types.", "The JVM never guesses types."],
    explain: "Java is statically typed: assignments are checked at compile time against the declared types. In a dynamically typed language like Python, the mistake would only surface when the code runs.",
  },

  {
    id: "mc6-raw-why", type: "mc", lec: [3], sec: "raw",
    q: "Why does Java still allow raw types like <code>List list = new ArrayList();</code>?",
    options: ["Raw types skip type checks at runtime, so they’re faster than generic types", "For backward compatibility with code written before generics (Java 5)", "Raw types are type-safe because the compiler infers the element type", "Raw types let a list hold primitives like int without autoboxing"],
    answer: 1,
    whys: ["Raw types aren’t faster; generics are erased at run time anyway.", null, "Raw types aren’t type-safe; that’s the whole problem with them.", "No list can hold primitives directly, raw or generic."],
    explain: "Raw types exist only for old code. They skip type checking, which is why this course treats their warnings as errors.",
  },
  {
    id: "mc6-pass-by-value", type: "mc", lec: [3], sec: "pass-by-value",
    q: "Which statement about Java method arguments is true?",
    options: ["Objects are passed by reference, primitives by value", "Everything is passed by value; for objects, the value copied is the reference", "Everything is passed by reference", "Only final variables can be passed"],
    answer: 1,
    whys: ["That’s a common myth: Java copies the reference, so it’s still pass by value.", null, "Java never passes by reference.", "Any variable can be passed."],
    explain: "That’s why mutating an object through a parameter is visible to the caller, but reassigning the parameter isn’t.",
  },
  {
    id: "mc6-generics-benefit", type: "mc", lec: [3], sec: "problem",
    q: "What problem do generics solve compared with a list that stores <code>Object</code>?",
    options: ["A list of Object can’t be iterated with for-each, but a generic list can", "The compiler can reject wrong element types instead of a ClassCastException at runtime", "Generic lists store their type at runtime, so they use less memory per element", "Generics let a List hold primitives like int directly, avoiding wrapper objects"],
    answer: 1,
    whys: ["Object lists can be iterated with for-each.", null, "Generics are erased at run time; they don’t save memory.", "Generics need wrappers like Integer for primitives."],
    explain: "With <code>List&lt;Light&gt;</code>, adding a Fan is a compile error. With a list of Object, the mistake shows up later as a bad cast.",
  },
  {
    id: "mc6-eq-ref", type: "mc", lec: [3], sec: "two-types",
    q: "For two reference variables <code>a</code> and <code>b</code>, what does <code>a == b</code> check?",
    options: ["Whether they hold equal values", "Whether they point to the same object", "Whether they have the same type", "Whether their hash codes match"],
    answer: 1,
    whys: ["That’s equals.", null, "Same type isn’t same object.", "Equal hash codes don’t mean the same object."],
    explain: "Use <code>equals</code> for value equality.",
  },

  // Calibration batch (2026-10-11)
  {
    id: "cal-raw-cast", type: "mc", lec: [3], sec: "raw",
    code: `List items = new ArrayList();
items.add(new ExactQuantity(2.5, Unit.CUP));
items.add("2 cups");
Quantity q = (Quantity) items.get(1);`,
    q: "What happens with this code?",
    options: ["A compile error on the second <code>add</code>, because the list was created holding Quantity", "It compiles, then throws a <code>ClassCastException</code> at the cast", "It runs fine: the String is converted to a <code>Quantity</code> by toString", "A compile error on <code>new ArrayList()</code>, because a type argument is required"],
    answer: 1,
    whys: ["A raw List accepts anything, so the add compiles.", null, "Java never converts a String into a Quantity.", "Raw types compile, with only a warning."],
    explain: "A raw <code>List</code> accepts anything, so the mistake only shows up at runtime. Generics move the check to compile time.",
  },
  {
    id: "cal-static-type-method", type: "mc", lec: [3], sec: "two-types",
    code: `Quantity q = new FractionalQuantity(1, 2, Unit.CUP);
q.getNumerator();   // only FractionalQuantity has this method`,
    q: "What happens on the second line?",
    options: ["It works, because the object really is a <code>FractionalQuantity</code>", "A compile error: the compiler only allows methods of the <b>static</b> type <code>Quantity</code>", "A runtime exception, because Java looks the method up while running", "It returns 0, the default for missing methods"],
    answer: 1,
    whys: ["The compiler checks the declared type, not the object.", null, "It never runs; the compiler stops it.", "Java has no default for missing methods."],
    explain: "Java is statically typed: the compiler checks calls against the declared type. The object’s dynamic type only decides <i>which</i> override runs.",
  },
]);
