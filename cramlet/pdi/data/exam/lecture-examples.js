// Exam 2 calibration (2026-11-30): multiple-choice questions built on the lecture examples the real exams name
// (SceneItAll devices, ThermostatController, EnergyOptimizer, CookYourBooks), plus extra practice on the two
// ideas missed on Exam 1: a parent method calling an overridden method, and when a lambda can't be used.
// Written in our own words; never copied from a practice exam.

// ---------- Exam 1 misses: self-calls dispatch to the override (Lecture 2) ----------
registerExam("polymorphism", [
  {
    id: "x2-selfcall-logger", type: "mc", lec: [2], sec: "lookup",
    code: `public class Logger {
    public void log(String m) { /* writes one line */ }
    public void logAll(List<String> ms) {
        for (String m : ms) log(m);
    }
}
public class CountingLogger extends Logger {
    int lines = 0;
    @Override public void log(String m) { lines++; super.log(m); }
    @Override public void logAll(List<String> ms) {
        lines += ms.size();
        super.logAll(ms);
    }
}

Logger lg = new CountingLogger();
lg.logAll(List.of("a", "b", "c", "d"));`,
    q: "What is <code>lines</code> afterward?",
    options: ["8", "4", "0", "It depends on the declared type <code>Logger</code>"],
    answer: 0,
    whys: [null, "<code>super.logAll</code> calls <code>log(m)</code>, and dynamic dispatch runs CountingLogger’s <code>log</code>, which counts again.", "Both overrides add to lines.", "The runtime type (CountingLogger) decides which methods run."],
    explain: "4 from our <code>logAll</code>, then <code>Logger.logAll</code> calls <code>log</code> 4 times. The call <code>log(m)</code> inside the parent is really <code>this.log(m)</code>, and <code>this</code> is a CountingLogger, so the override runs: 4 + 4 = 8.",
  },
  {
    id: "x2-selfcall-only-one", type: "mc", lec: [2], sec: "lookup",
    code: `public class Alarm {
    public void ring() { /* one beep */ }
    public void ringTimes(int n) {
        for (int i = 0; i < n; i++) ring();
    }
}
public class CountingAlarm extends Alarm {
    int beeps = 0;
    @Override public void ring() { beeps++; super.ring(); }
}

Alarm a = new CountingAlarm();
a.ringTimes(3);`,
    q: "What is <code>beeps</code> afterward?",
    options: ["3", "0", "6", "Compilation error: <code>ringTimes</code> isn’t overridden"],
    answer: 0,
    whys: [null, "<code>ringTimes</code> calls <code>ring()</code>, which dispatches to the override.", "Only <code>ring</code> counts, and it runs 3 times.", "Inherited methods don’t need to be overridden."],
    explain: "The inherited <code>ringTimes</code> calls <code>this.ring()</code>; the object is a CountingAlarm, so each call counts once.",
  },
  {
    id: "x2-scene-cast", type: "mc", lec: [2], sec: "lookup",
    code: `// IoTDevice <<interface>>
// └── BaseIoTDevice <<abstract>>
//     ├── Fan
//     └── Light <<abstract>>
//         ├── SwitchedLight
//         └── DimmableLight
//             └── TunableWhiteLight   (overrides identify())

IoTDevice d = new TunableWhiteLight("hall", 3000, 80);
String s = ((Light) d).identify();`,
    q: "Whose <code>identify()</code> runs?",
    options: ["<code>TunableWhiteLight</code>’s, because dispatch uses the object’s runtime type", "<code>Light</code>’s, because of the cast", "<code>IoTDevice</code>’s, because that’s the declared type", "Compilation error: you can’t cast an IoTDevice to Light"],
    answer: 0,
    whys: [null, "A cast changes what the compiler lets you call, not the object’s runtime type.", "Interfaces only declare it; the runtime type picks the code.", "Downcasting to a subtype compiles; it would only fail at run time if the object weren’t a Light."],
    explain: "Casts never change which override runs.",
  },
]);

// ---------- Exam 1 misses: when a lambda is impossible (Lecture 7) ----------
registerExam("lambdas", [
  {
    id: "x2-must-named", type: "mc", lec: [7], sec: "functional-interface",
    q: "You want to implement <code>Iterator&lt;Room&gt;</code> (which needs both <code>hasNext()</code> and <code>next()</code>). Why can’t you write it as a lambda?",
    options: ["A lambda can only implement an interface with exactly one abstract method", "A lambda can’t keep state between calls, and an iterator must remember its position", "Iterator is a generic interface, and lambdas can’t implement generic interfaces", "Lambdas can’t throw NoSuchElementException, which next() must do at the end"],
    answer: 0,
    whys: [null, "A lambda can capture an object that holds state; the real blocker is the two abstract methods.", "Lambdas implement generic interfaces all the time, like Comparator<T>.", "A lambda body can throw any unchecked exception."],
    explain: "Two abstract methods → not a functional interface → you need a named class (or an anonymous class).",
  },
  {
    id: "x2-should-vs-must", type: "mc", lec: [7], sec: "functional-interface",
    q: "Which situation <b>requires</b> a named class instead of a lambda (not just makes one nicer)?",
    options: ["The interface declares two abstract methods", "The logic is ten lines long", "You’d like a Javadoc comment on it", "The lambda body is a single expression"],
    answer: 0,
    whys: [null, "Long logic is a style reason to name it, but a lambda still compiles.", "Documentation is a readability preference, not a requirement.", "That’s the ideal case for a lambda."],
    explain: "“Have to” means it won’t compile otherwise. Lambdas only fit functional interfaces (one abstract method).",
  },
]);

// ---------- Lecture examples, Lectures 11, 14, 15, 17, 18 ----------
registerExam("testing", [
  {
    id: "x2-thermo-notifier", type: "mc", lec: [11], sec: "doubles",
    code: `TemperatureSensor sensor = mock(TemperatureSensor.class);
HVACService hvac = mock(HVACService.class);
NotificationService notifier = mock(NotificationService.class);
when(sensor.readTemperature("bedroom")).thenReturn(90.0);

ThermostatController c = new ThermostatController(sensor, hvac, notifier);
c.adjustToTargetTemperature(70.0, "bedroom");

verify(notifier).send(contains("too hot"));`,
    q: "Which double is acting as a <b>stub</b> in this test?",
    options: ["<code>sensor</code>", "<code>notifier</code>", "<code>hvac</code>", "<code>c</code>"],
    answer: 0,
    whys: [null, "It’s verified, so it’s acting as a mock.", "It’s neither stubbed nor verified here.", "That’s the real class under test."],
    explain: "Only <code>sensor</code> is configured with <code>when/thenReturn</code> to feed input.",
  },
]);

registerExam("testability", [
  {
    id: "x2-thermo-new", type: "mc", lec: [11], sec: "hidden",
    code: `public class ThermostatController {
    public void adjust(double target, String room) {
        TemperatureSensor s = new ZigbeeTemperatureSensor();
        HVACService h = new NestHVACService();
        if (s.readTemperature(room) < target) h.activate(room);
    }
}`,
    q: "What is the best first step to make this unit-testable?",
    options: ["Pass the sensor and HVAC service in through the constructor as interfaces", "Make adjust() static, so tests can call it without building a controller", "Make the sensor and HVAC service singletons, so tests can reach the same instances", "Mock ZigbeeTemperatureSensor and NestHVACService with Mockito as they are"],
    answer: 0,
    whys: [null, "Static makes substitution harder, not easier.", "Singletons are global hidden dependencies, the same problem.", "The class creates them with new, so a test can’t hand it the mocks."],
    explain: "Fix the design first: dependency injection lets tests pass stubs and mocks.",
  },
  {
    id: "x2-cyb-singleton", type: "mc", lec: [11], sec: "hidden",
    code: `public class ExportService {
    public void exportAll(Path dir) {
        for (Recipe r : RecipeRepository.getInstance().findAll()) {
            write(dir, r);
        }
    }
}`,
    q: "In CookYourBooks, what is the main problem with <code>RecipeRepository.getInstance()</code> here?",
    options: ["It’s a hidden, global dependency that tests can’t replace with a fake repository", "It creates a new repository on every call, so recipes saved earlier are lost", "It breaks information hiding, because getInstance exposes the repository’s fields", "It couples ExportService to the file system, which only an E2E test can check"],
    answer: 0,
    whys: [null, "A singleton returns the same instance every time.", "getInstance returns the object, not its fields.", "Injecting the repository would let a unit test use a fake."],
    explain: "Inject a <code>RecipeRepository</code> instead.",
  },
]);

registerExam("architecture", [
  {
    id: "x2-energy-test", type: "mc", lec: [14], sec: "hex-qualities",
    code: `public class EnergyOptimizer {
    public EnergyOptimizer(EnergyPricePort prices,
                           DeviceControlPort devices,
                           UserPreferencesPort prefs) { ... }
}`,
    q: "How would you <b>unit test</b> <code>EnergyOptimizer</code>’s scheduling logic?",
    options: ["Pass stub/spy implementations of the three ports", "Use <code>GridPriceApiAdapter</code> against the live pricing API", "Edit EnergyOptimizer to skip external calls during tests", "It can only be tested end-to-end"],
    answer: 0,
    whys: [null, "That’s an end-to-end setup: slow and non-deterministic.", "The core shouldn’t change for tests.", "Ports make unit testing easy."],
    explain: "Unit tests: doubles for ports. Integration: real adapters with test instances. E2E: production adapters.",
  },
  {
    id: "x2-cyb-mvc", type: "mc", lec: [14], sec: "mvc",
    q: "In the CookYourBooks GUI, where should the code that converts a recipe’s units to metric live?",
    options: ["In the Model (e.g., <code>recipe.toMetric()</code>), called by the controller", "In the FXML file", "In the button’s CSS", "Inside the controller’s click handler, looping over each ingredient"],
    answer: 0,
    whys: [null, "FXML describes structure, not logic.", "CSS is styling.", "That puts model logic in the controller."],
    explain: "The controller delegates; the model owns the functionality.",
  },
]);

registerExam("requirements", [
  {
    id: "x2-turtle-expert", type: "mc", lec: [15], sec: "grasp",
    q: "In the turtle-graphics domain model, the <code>Turtle</code> knows its position and heading. Which class should get <code>move(distance)</code>, and by which pattern?",
    options: ["<code>Turtle</code>, by Information Expert", "<code>TurtleController</code>, by Creator", "A new <code>MoveUtils</code> class, by Controller", "<code>Point</code>, by Creator"],
    answer: 0,
    whys: [null, "Creator decides who instantiates; the controller coordinates input.", "A utility class has low cohesion, and Controller isn’t about this.", "Point doesn’t know the heading."],
    explain: "The class that has the data does the work.",
  },
]);

registerExam("command", [
  {
    id: "x2-remove-monitors", type: "mc", lec: [17], sec: "ladder",
    q: "Adding <code>removemonitors &lt;id&gt;</code> to the thermostat CLI required adding methods to the <code>Thermostat</code> interface and the service port. Which principle does editing those existing types strain?",
    options: ["Open/Closed: existing code was modified rather than extended", "Liskov Substitution: ThermostatImpl no longer behaves like a Thermostat", "Interface Segregation: clients now depend on removeMonitors they don’t use", "Single Responsibility: the parser now handles monitoring as well as parsing"],
    answer: 0,
    whys: [null, "No subclass breaks its parent’s promises.", "Nobody is forced to depend on unused methods here.", "The parser’s job didn’t change; the domain interfaces did."],
    explain: "The lecture notes the cleaner alternative would be extended interfaces and classes.",
  },
]);

registerExam("gui", [
  {
    id: "x2-echo-vm", type: "mc", lec: [18], sec: "mvvm",
    code: `public class EchoViewModel {
    private final StringProperty echoString = new SimpleStringProperty();
    public StringProperty echoStringProperty() { return echoString; }
    public void echo(String text) { echoString.set(text); }
}
// View setup:
displayLabel.textProperty().bind(vm.echoStringProperty());`,
    q: "The user types “hi” and the View calls <code>vm.echo(\"hi\")</code>. How does <code>displayLabel</code> update?",
    options: ["Automatically, because the label’s text is bound to the property", "The ViewModel calls <code>displayLabel.setText</code>", "It doesn’t, until the window is redrawn manually", "The Model pushes the text to the label"],
    answer: 0,
    whys: [null, "The ViewModel has no reference to the View.", "Bindings update on change.", "The Model isn’t involved in this binding."],
    explain: "That’s MVVM: property change → binding → widget update.",
  },
]);
