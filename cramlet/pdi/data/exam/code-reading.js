// Exam 2 calibration, round 2 (2026-11-30): harder code-reading multiple choice in the professor's style —
// a snippet from a lecture-like example, then "what happens / what prints / which role". Every distractor is a
// believable misconception with a reason, about as long as the answer. Outputs were checked by running Java.

registerExam("solid", [
  {
    id: "cr-forwarding-count", type: "mc", lec: [9], sec: "composition",
    code: `public class CountingSet<E> implements Set<E> {
    private final Set<E> inner;
    private int adds = 0;
    public CountingSet(Set<E> inner) { this.inner = inner; }
    @Override public boolean add(E e) { adds++; return inner.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) {
        adds += c.size();
        return inner.addAll(c);
    }
    // ...other Set methods forward to inner
}

CountingSet<String> s = new CountingSet<>(new HashSet<>());
s.add("a");
s.addAll(List.of("a", "b", "c"));`,
    q: "What is <code>adds</code> afterward?",
    options: ["4, because <code>inner.addAll</code> calls the inner HashSet’s own add, not CountingSet’s", "7, because <code>inner.addAll</code> calls <code>add</code>, which dispatches back to CountingSet", "3, because the duplicate \"a\" isn’t added again, so it isn’t counted", "1, because <code>addAll</code> on a wrapper only forwards and doesn’t count"],
    answer: 0,
    whys: [null, "inner is a separate HashSet object; its internal add calls run on itself, never on the wrapper.", "The counter counts attempts (c.size()), not elements actually added.", "addAll adds c.size() before forwarding."],
    explain: "1 + 3 = 4. Composition avoids the InstrumentedHashSet double count: the wrapped set’s internal calls stay inside the wrapped object.",
  },
  {
    id: "cr-lsp-broken", type: "mc", lec: [9], sec: "lsp",
    code: `public class Light implements Switchable {
    protected boolean on;
    public void turnOn() { on = true; }
    public boolean isOn() { return on; }
}
public class NightLight extends Light {
    @Override public void turnOn() {
        if (LocalTime.now().getHour() < 18) return;   // only works at night
        super.turnOn();
    }
}

void allOn(List<Light> lights) {
    for (Light l : lights) l.turnOn();
    // callers assume every light isOn() now
}`,
    q: "Which principle does <code>NightLight</code> violate, and why?",
    options: ["Liskov Substitution: callers written for Light can’t rely on turnOn() turning it on", "Open/Closed: NightLight modifies Light’s code instead of extending it", "Interface Segregation: NightLight depends on a turnOn() method it doesn’t need", "Single Responsibility: turnOn() now both checks the time and switches the light"],
    answer: 0,
    whys: [null, "It extends Light without editing it, so OCP isn’t the problem.", "NightLight does use turnOn(); ISP is about unused methods.", "Checking a condition isn’t a second responsibility; the problem is the broken promise."],
    explain: "A subclass may do more, not less. NightLight silently weakens turnOn()’s postcondition, so it isn’t substitutable.",
  },
]);

registerExam("decorator-strategy", [
  {
    id: "cr-decorator-roles", type: "mc", lec: [10], sec: "decorator",
    code: `interface Report { String render(); }
class PlainReport implements Report { public String render() { return "data"; } }
abstract class ReportWrapper implements Report {
    protected final Report inner;
    ReportWrapper(Report r) { inner = r; }
}
class WithHeader extends ReportWrapper {
    WithHeader(Report r) { super(r); }
    public String render() { return "HEADER\\n" + inner.render(); }
}`,
    q: "In Decorator terms, which role does <code>ReportWrapper</code> play?",
    options: ["Abstract decorator: it is-a Report and has-a Report it delegates to", "Concrete component: it’s the base object the decorators wrap", "Component: it’s the interface every report and decorator shares", "Concrete decorator: it adds behavior to render() for every report"],
    answer: 0,
    whys: [null, "PlainReport is the concrete component.", "Report is the component interface.", "WithHeader is the concrete decorator; ReportWrapper adds nothing itself."],
    explain: "Component = Report, ConcreteComponent = PlainReport, AbstractDecorator = ReportWrapper, ConcreteDecorator = WithHeader.",
  },
  {
    id: "cr-strategy-swap", type: "mc", lec: [10], sec: "strategy",
    code: `interface Pricing { double price(double base); }

class Cart {
    private Pricing pricing;
    Cart(Pricing p) { pricing = p; }
    void setPricing(Pricing p) { pricing = p; }
    double total(double base) { return pricing.price(base); }
}

Cart c = new Cart(b -> b);
double t1 = c.total(100);
c.setPricing(b -> b * 0.8);
double t2 = c.total(100);
System.out.println(t1 + " " + t2);`,
    q: "What prints?",
    options: ["<code>100.0 80.0</code>", "<code>100.0 100.0</code>", "<code>80.0 80.0</code>", "Compilation error: a lambda can’t be stored in a field"],
    answer: 0,
    whys: [null, "setPricing swaps the strategy before the second call.", "t1 was computed before the swap.", "Pricing has one abstract method, so a lambda fits and can be stored anywhere."],
    explain: "Strategy: the algorithm is a swappable object. The same Cart prices differently after setPricing.",
  },
  {
    id: "cr-decorator-or-strategy", type: "mc", lec: [10], sec: "strategy",
    code: `List<Recipe> recipes = library.all();
recipes.sort(Comparator.comparing(Recipe::getTitle));
InputStream in = new BufferedInputStream(new FileInputStream("recipes.json"));`,
    q: "Which patterns appear on lines 2 and 3, in order?",
    options: ["Strategy, then Decorator", "Decorator, then Strategy", "Strategy, then Factory method", "Command, then Decorator"],
    answer: 0,
    whys: [null, "Swapped: the Comparator is a pluggable algorithm; the stream wraps a stream.", "BufferedInputStream wraps another InputStream: that’s Decorator.", "A Comparator isn’t an instruction object; it’s an interchangeable comparison algorithm."],
    explain: "A Comparator passed to sort is a strategy; BufferedInputStream wrapping a FileInputStream is a decorator.",
  },
]);

registerExam("command", [
  {
    id: "cr-parser-factory", type: "mc", lec: [17], sec: "factory",
    code: `public ThermostatCommand parse(String line) {
    String[] w = line.split(" ");
    return switch (w[0]) {
        case "set"  -> new SetTempCommand(w[1], Integer.parseInt(w[2]));
        case "get"  -> new GetTempCommand(w[1]);
        case "help" -> new ListCommandsCommand();
        default     -> new UnknownCommand(w[0]);
    };
}`,
    q: "Which best describes <code>parse</code>?",
    options: ["A factory method: it creates one of several command types, chosen at run time", "A command: it encapsulates the user’s instruction in an execute method", "A strategy: each case is an interchangeable algorithm for parsing", "A decorator: it wraps the input line in a command object"],
    answer: 0,
    whys: [null, "parse creates commands; it isn’t one (it has no execute).", "The cases build different products, not alternative algorithms for one job.", "Nothing wraps an object of the same type."],
    explain: "Mainly manufactures objects · of several kinds · chosen at run time.",
  },
  {
    id: "cr-macro-trace", type: "mc", lec: [17], sec: "macro",
    code: `record ChangeTempCommand(String id, int delta) implements ThermostatCommand {
    public void execute(SmarthouseServicePort s, PrintStream out) {
        s.setTemp(id, s.getTemp(id) + delta);
    }
}
record ChangeAllCommand(int delta) implements ThermostatCommand {
    public void execute(SmarthouseServicePort s, PrintStream out) {
        for (String id : s.allIds()) new ChangeTempCommand(id, delta).execute(s, out);
    }
}
// Thermostats: den = 68, hall = 70
new ChangeAllCommand(2).execute(service, System.out);
new ChangeTempCommand("den", -1).execute(service, System.out);`,
    q: "What are the temperatures afterward?",
    options: ["den = 69, hall = 72", "den = 70, hall = 72", "den = 67, hall = 70", "den = 69, hall = 70"],
    answer: 0,
    whys: [null, "The second command lowers den by 1 afterward.", "ChangeAll raises both by 2 first.", "ChangeAll changes every thermostat, including hall."],
    explain: "ChangeAll: den 70, hall 72. Then den −1 → 69. A macro command reuses existing commands without changing the service.",
  },
]);

registerExam("testing", [
  {
    id: "cr-unstubbed-default", type: "mc", lec: [11], sec: "mockito",
    code: `TemperatureSensor sensor = mock(TemperatureSensor.class);
HVACService hvac = mock(HVACService.class);
// no when(...) calls

ThermostatController c = new ThermostatController(sensor, hvac);
c.adjustToTargetTemperature(68.0, "den");
// adjust...: if (sensor.readTemperature(room) < target) hvac.activate(room);

verify(hvac).activate("den");`,
    q: "Does this test pass?",
    options: ["Yes: the unstubbed read returns 0.0, which is below 68, so activate(\"den\") is called once", "No: an unstubbed mock method throws, so adjust… fails before calling hvac", "No: verify fails because readTemperature was never verified first", "No: the unstubbed read returns null, so the comparison throws a NullPointerException"],
    answer: 0,
    whys: [null, "Mockito mocks don’t throw for unstubbed calls; they return defaults.", "Nothing requires verifying the stub; verify only checks hvac.activate.", "readTemperature returns a primitive double, whose default is 0.0, not null."],
    explain: "It passes, but only by accident: the test never set up a realistic temperature. Stubbing the sensor explicitly makes intent clear.",
  },
  {
    id: "cr-verify-times", type: "mc", lec: [11], sec: "mockito",
    code: `when(sensor.readTemperature("den")).thenReturn(60.0);
ThermostatController c = new ThermostatController(sensor, hvac);
c.adjustToTargetTemperature(68.0, "den");
c.adjustToTargetTemperature(68.0, "den");

verify(hvac).activate("den");`,
    q: "Each call to adjust… activates the HVAC when the room is below target. What happens on the <code>verify</code> line?",
    options: ["It fails: activate(\"den\") was called twice, but verify expects exactly once", "It passes: verify checks that activate(\"den\") was called at least once", "It passes: the second call is ignored because the sensor value didn’t change", "It fails: verify needs <code>times(1)</code> written explicitly to check anything"],
    answer: 0,
    whys: [null, "The default is times(1), exactly once; atLeastOnce() is a different check.", "Each call reads 60.0 again and activates again.", "Plain verify(mock) already means times(1)."],
    explain: "Use verify(hvac, times(2)) or atLeastOnce() if repeated calls are expected.",
  },
  {
    id: "cr-which-double", type: "mc", lec: [11], sec: "doubles",
    code: `class InMemoryRecipeRepository implements RecipeRepository {
    private final Map<String, Recipe> byId = new HashMap<>();
    public void save(Recipe r) { byId.put(r.id(), r); }
    public Optional<Recipe> find(String id) { return Optional.ofNullable(byId.get(id)); }
}`,
    q: "Used in a unit test of <code>ImportService</code>, what kind of test double is this?",
    options: ["A fake: a simplified but working implementation", "A stub: it returns canned answers fixed in advance", "A spy: it records calls so the test can verify them", "A mock: it is generated by Mockito at run time"],
    answer: 0,
    whys: [null, "Its answers depend on what was saved; nothing is canned.", "It doesn’t record which calls were made, just stores data.", "It’s hand-written, not generated."],
    explain: "Fakes have real, lightweight logic: an in-memory map instead of a database.",
  },
]);

registerExam("testability", [
  {
    id: "cr-hidden-clock", type: "mc", lec: [11], sec: "hidden",
    code: `public class QuietHours {
    private final Notifier notifier;
    public QuietHours(Notifier notifier) { this.notifier = notifier; }

    public void alert(String msg) {
        int hour = LocalTime.now().getHour();
        if (hour >= 22 || hour < 7) return;
        notifier.send(msg);
    }
}`,
    q: "A test wants to check that alerts are suppressed at 11pm. What blocks it?",
    options: ["The current time is a hidden dependency; inject a Clock or TimeProvider", "The notifier is created inside alert(), so it can’t be mocked", "alert() returns void, so nothing about it can be verified", "The class has two responsibilities, so it must be split before testing"],
    answer: 0,
    whys: [null, "The notifier is injected through the constructor; that part is fine.", "A mock notifier can be verified with never(); the problem is choosing the hour.", "Splitting isn’t needed; controlling the time is."],
    explain: "Controllability: tests must be able to pick the hour. Inject time as a dependency.",
  },
  {
    id: "cr-di-or-not", type: "mc", lec: [11], sec: "di",
    code: `// Version A
public class ImportService {
    private final LibraryService library = new LibraryService();
    public void importRecipe(Path p) { library.add(parse(p)); }
}
// Version B
public class ImportService {
    private final LibraryService library;
    public ImportService(LibraryService library) { this.library = library; }
    public void importRecipe(Path p) { library.add(parse(p)); }
}`,
    q: "Why is Version B easier to unit test than Version A?",
    options: ["A test can pass in a fake or mock LibraryService through the constructor", "B’s field is final, so the library can’t change during the test", "B avoids creating any objects, so the test runs faster", "B makes importRecipe static-free, so Mockito can intercept it"],
    answer: 0,
    whys: [null, "Both fields are final; the difference is who creates the object.", "Something still creates a LibraryService; the test just chooses which.", "Neither version is static; the difference is injection."],
    explain: "That’s dependency injection: the collaborator comes from outside, so tests control it.",
  },
]);

registerExam("debugging", [
  {
    id: "cr-shared-static", type: "mc", lec: [11], sec: "suites",
    code: `class CartTest {
    static Cart cart = new Cart();

    @Test void addsItem() {
        cart.add("tea");
        assertEquals(1, cart.size());
    }
    @Test void startsEmpty() {
        assertEquals(0, cart.size());
    }
}`,
    q: "These tests pass on some runs and fail on others. Why?",
    options: ["They share a static Cart, so the result depends on which test runs first", "assertEquals compares Integer objects with ==, which is unreliable", "JUnit runs each test twice, so add(\"tea\") happens twice", "cart.size() is computed lazily, so it isn’t ready on the first call"],
    answer: 0,
    whys: [null, "assertEquals(long, long) compares values; that isn’t it.", "JUnit runs each test once.", "Nothing here is lazy."],
    explain: "Independent tests: create a fresh Cart in @BeforeEach. JUnit doesn’t promise test order.",
  },
]);

registerExam("architecture", [
  {
    id: "cr-port-leak", type: "mc", lec: [14], sec: "hex-qualities",
    code: `// in the core
public interface EnergyPricePort {
    GridApiResponse fetchCurrent();       // GridApiResponse comes from the vendor's SDK
}
public class EnergyOptimizer {
    private final EnergyPricePort prices;
    ...
    boolean cheapNow() { return prices.fetchCurrent().getCentsPerKwh() < 15; }
}`,
    q: "What is wrong with this port?",
    options: ["It leaks the vendor’s type into the core, so switching price providers changes the core", "Ports must be abstract classes, not interfaces, in hexagonal architecture", "EnergyOptimizer should create its own adapter instead of receiving a port", "The method name should start with get to follow JavaBean naming"],
    answer: 0,
    whys: [null, "Ports are usually interfaces.", "Creating the adapter inside the core would couple it to the technology.", "Naming isn’t the issue; the vendor type is."],
    explain: "Ports speak domain language and pass only what the core needs, such as a double price.",
  },
  {
    id: "cr-mvc-where", type: "mc", lec: [14], sec: "mvc",
    code: `@FXML
private void handleScale(ActionEvent e) {
    int servings = Integer.parseInt(servingsField.getText());
    model.scaleTo(servings);
    ingredientList.setItems(model.ingredientNames());
}`,
    q: "In MVC terms, what is this handler doing?",
    options: ["Controller work: reading input, delegating to the model, then updating the view", "Model work: it changes the recipe’s quantities itself", "View work: it decides how ingredients are drawn on screen", "It violates MVC, because a handler must not call the model"],
    answer: 0,
    whys: [null, "The quantities change inside model.scaleTo, not here.", "Drawing is done by the ListView; the handler just supplies the items.", "Calling the model is exactly the controller’s job."],
    explain: "Input → model → view. The scaling logic stays in the model.",
  },
]);

registerExam("requirements", [
  {
    id: "cr-creator-code", type: "mc", lec: [15], sec: "grasp",
    code: `class Playlist {
    private final List<Track> tracks = new ArrayList<>();
    private final String owner;
    ...
}
class Track {
    Track(String title, int seconds, Playlist addedTo) { ... }
}`,
    q: "Who should create <code>Track</code> objects, by the Creator pattern?",
    options: ["Playlist, because it contains Tracks and has data for initializing them", "Track, through a static factory, because it knows its own fields best", "The UI controller, because the user is the one adding the song", "A new TrackManager, so Playlist keeps a single responsibility"],
    answer: 0,
    whys: [null, "Information about itself doesn’t make Track its own creator.", "UI controllers coordinate; domain objects create domain objects.", "A new class isn’t needed when Playlist already contains the tracks."],
    explain: "B creates A when B contains/aggregates A and has its initializing data.",
  },
]);

registerExam("gui", [
  {
    id: "cr-two-handlers", type: "mc", lec: [18], sec: "callbacks",
    code: `saveButton.setOnAction(e -> System.out.println("A"));
saveButton.setOnAction(e -> System.out.println("B"));
System.out.println("C");
// The user then clicks Save twice.`,
    q: "What does the console show in total?",
    options: ["<code>C B B</code>", "<code>C A B A B</code>", "<code>A B C B B</code>", "<code>C A A</code>"],
    answer: 0,
    whys: [null, "setOnAction holds one handler; the second call replaced the first.", "Registering doesn’t run the handlers.", "The later registration wins, not the first."],
    explain: "C prints immediately; each click runs the current handler, B.",
  },
  {
    id: "cr-bind-direction", type: "mc", lec: [18], sec: "mvvm",
    code: `StringProperty name = new SimpleStringProperty("Pancakes");
Label title = new Label();
title.textProperty().bind(name);

name.set("Waffles");
System.out.println(title.getText());`,
    q: "What prints?",
    options: ["<code>Waffles</code>", "<code>Pancakes</code>", "An empty line, because the label was empty when bound", "An exception, because a bound label can’t be read"],
    answer: 0,
    whys: [null, "bind keeps the label in sync with later changes, not just the first value.", "Binding copies the current value immediately and then tracks changes.", "Reading a bound property is fine; only set() on it throws."],
    explain: "One-way binding: the label always shows the property’s current value.",
  },
]);

registerExam("accessibility", [
  {
    id: "cr-icon-button", type: "mc", lec: [19], sec: "pour",
    code: `Button delete = new Button();
delete.setGraphic(new ImageView(trashIcon));   // icon only, no text
delete.setOnAction(e -> model.deleteSelected());`,
    q: "What will a screen-reader user hear on this button, and what’s the fix?",
    options: ["Little or nothing useful; set accessible text like “Delete recipe”", "“Trash icon”, read from the image file name; no fix needed", "The model’s method name; rename it to something friendlier", "Nothing, but that’s fine because keyboard users can still press it"],
    answer: 0,
    whys: [null, "Screen readers don’t read image file names.", "Method names are never announced.", "Screen-reader users need to know what the button does."],
    explain: "Perceivable and robust: icon-only controls need a text alternative (and TestFX can then locate it by that text too).",
  },
]);

// ---------- Cumulative, Exam 1 style ----------
registerExam("polymorphism", [
  {
    id: "cr-overload-vs-override", type: "mc", lec: [2, 3], sec: "lookup",
    code: `class Device {
    String describe(Device d) { return "Device/Device"; }
}
class Fan extends Device {
    @Override String describe(Device d) { return "Fan/Device"; }
    String describe(Fan f) { return "Fan/Fan"; }
}

Device x = new Fan();
Fan f = new Fan();
System.out.println(x.describe(f));`,
    q: "What prints?",
    options: ["<code>Fan/Device</code>", "<code>Fan/Fan</code>", "<code>Device/Device</code>", "Compilation error: the call is ambiguous"],
    answer: 0,
    whys: [null, "The overload is chosen at compile time from x’s declared type, Device, which only has describe(Device).", "Dynamic dispatch picks Fan’s override of describe(Device).", "Only one describe(Device) exists in Device, so nothing is ambiguous."],
    explain: "Overloads are picked at compile time (declared types); overrides at run time (the object’s class).",
  },
]);
