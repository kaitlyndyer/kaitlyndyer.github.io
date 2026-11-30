// The night-before review's "cast of characters": the lecture and course examples that exam questions
// name with only a short description. One or two lines each, in our own words. Never assignment solutions.
window.STUDY.cast = [
  {
    title: "The smart-home devices",
    intro: "The course’s running example, from Lecture 1 onward. The design gets better as the lectures go on.",
    ref: "devices-improved",
    items: [
      { name: "IoTDevice", kind: "interface", c: "interfaces", html: "What every device can do. In the improved design that’s only <code>identify()</code> and <code>isOn()</code>. On/off moved out into Switchable." },
      { name: "Switchable", kind: "interface", c: "interfaces", html: "Devices you can <code>turnOn()</code> / <code>turnOff()</code>. Split out of IoTDevice because a Thermostat is always on (Interface Segregation)." },
      { name: "Light → DimmableLight, TunableLight", kind: "interfaces", c: "interfaces", html: "Light adds <code>getBrightness()</code>; DimmableLight adds <code>setBrightness</code>; TunableLight adds color temperature. In the improved design, every public method comes from some interface." },
      { name: "BaseIoTDevice", kind: "abstract class", c: "inheritance", html: "Holds the code every device shares (the name, the on/off state, <code>isOn()</code>) but leaves <code>identify()</code> abstract. So it must be abstract, and you can’t <code>new</code> one." },
      { name: "BaseSwitchableDevice", kind: "abstract class", c: "inheritance", html: "Shares the <code>turnOn</code>/<code>turnOff</code> code. Together with the interfaces, this is the skeletal-implementation pattern (like <code>List</code> + <code>AbstractList</code>)." },
      { name: "Fan, Thermostat", kind: "classes", c: "polymorphism", html: "Concrete devices that each supply their own <code>identify()</code>. Dynamic dispatch picks the right one, even through an <code>IoTDevice</code> variable." },
      { name: "DimmableLight, TunableWhiteLight", kind: "classes / interface", c: "inheritance", html: "In Lecture 2 these are subclasses of a Light class with a <code>protected</code> brightness field. TunableWhiteLight adds color temperature (in Kelvin). Light’s extra public <code>getBrightness()</code> came “out of thin air,” which the improved design fixes." },
    ],
  },
  {
    title: "Scenes and the hub",
    intro: "Used for program understanding (Lecture 5) and coupling (Lecture 8).",
    items: [
      { name: "Scene", kind: "class", c: "program-understanding", html: "A saved setting for some devices, like “night.” <code>activate()</code> sets each of its devices." },
      { name: "AreaScene", kind: "class", c: "program-understanding", html: "Activates an area’s scene, then <b>calls itself</b> for each child area (the recursion in the call graph). Its two bugs: a missing scene (null) and an area loop, which recurses forever until a StackOverflowError." },
      { name: "DeviceHub", kind: "class", c: "coupling-cohesion", html: "Manages many devices. The Lecture 8 bad versions: <code>addLights(Light[])</code> + <code>addFans(Fan[])</code>, a public device list, and an <code>instanceof</code> chain in <code>ecoMode()</code>. The fix: depend on <code>List&lt;IoTDevice&gt;</code>." },
    ],
  },
  {
    title: "CookYourBooks",
    intro: "The recipe app from the assignments. The exam uses its class names in concept questions, with a short description.",
    items: [
      { name: "Recipe", kind: "class", c: "coupling-cohesion", html: "A recipe with a list of ingredients. Reaching through it (<code>recipe.getIngredients().get(i).getQuantity()…</code>) is a coupling smell: ask for what you actually use." },
      { name: "MeasuredIngredient", kind: "class", c: "contracts", html: "An ingredient with a name and a Quantity. A classic place for <code>equals</code> + <code>hashCode</code> questions (override both!) and for <code>Comparator.comparing(MeasuredIngredient::getName)</code>." },
      { name: "Quantity", kind: "abstract class", c: "inheritance", html: "How much of something, with a unit. Abstract, with methods like <code>toDecimal()</code> that each kind implements, so <code>new Quantity()</code> doesn’t compile." },
      { name: "ExactQuantity, FractionalQuantity, RangeQuantity", kind: "subclasses", c: "inheritance", html: "The kinds of Quantity: an exact amount (2.5 cups), a fraction (1/2 cup), and a range (2–3 cups). Each must keep Quantity’s promises (Liskov), and only FractionalQuantity has fraction methods like <code>getNumerator()</code>, so calling it through a <code>Quantity</code> variable doesn’t compile." },
    ],
  },
  {
    title: "Testing the thermostat (Lecture 11)",
    intro: "The running example for test doubles, Mockito and testability.",
    items: [
      { name: "ThermostatController", kind: "class", c: "testability", html: "Reads a <code>TemperatureSensor</code>, then tells the <code>HVACService</code> to heat or cool, and may alert a <code>NotificationService</code>. The first version created its own collaborators with <code>new</code>, so it was untestable; the fix takes all three through the constructor." },
      { name: "TemperatureSensor", kind: "interface", c: "testing", html: "In tests it’s usually a <b>stub</b>: <code>when(sensor.readTemperature(\"livingRoom\")).thenReturn(65.0)</code> feeds the controller input." },
      { name: "HVACService", kind: "interface", c: "testing", html: "In tests it’s usually the <b>mock</b> that gets checked: <code>verify(hvac).activate(\"livingRoom\")</code>." },
      { name: "TimeProvider", kind: "interface", c: "testability", html: "Wraps “what time is it?” so tests control it: <code>SystemTimeProvider</code> in production, <code>FixedTimeProvider</code> in tests." },
      { name: "DeviceHealthAssessor", kind: "class", c: "testability", html: "What you get when a private method that needs testing is extracted into its own class." },
    ],
  },
  {
    title: "Patterns from lecture (Lectures 9, 10, 17)",
    intro: "The classes each pattern was taught with.",
    items: [
      { name: "InstrumentedHashSet", kind: "class", c: "solid", html: "<code>extends HashSet</code> to count adds. <code>addAll</code> of 3 counts 6, because HashSet’s <code>addAll</code> calls the overridden <code>add</code>. The composition version, <code>InstrumentedSet implements Set</code>, wraps a Set and counts correctly." },
      { name: "BrokenLight", kind: "class", c: "solid", html: "A Light subclass whose operations throw: the Liskov Substitution violation." },
      { name: "Beverage, BeverageWithIngredient, BeverageWithMilk", kind: "decorator", c: "decorator-strategy", html: "Decorator: <code>BeverageWithIngredient</code> is-a Beverage and has-a <code>delegate</code> Beverage. <code>BeverageWithMilk.getCost()</code> = milk + <code>delegate.getCost()</code>." },
      { name: "Arranger, Sorter, MergeSorter, HybridMergeSorter", kind: "strategy", c: "decorator-strategy", html: "Strategy: <code>Arranger</code> holds a <code>Sorter</code> passed in the constructor. HybridMergeSorter switches to insertion sort for small ranges (a composite strategy)." },
      { name: "ThermostatTextScriptProcessor", kind: "class", c: "command", html: "The CLI. First a giant if-else ladder; after refactoring, its parser is a <b>factory method</b> that returns <code>ThermostatCommand</code>s." },
      { name: "ThermostatCommand, CreateThermostatCommand, ChangeAllThermostatsCommand", kind: "command", c: "command", html: "<code>execute(service, view)</code>. Records carry each command’s arguments. ChangeAll is a <b>macro command</b> built from ChangeTemperature commands." },
    ],
  },
  {
    title: "Architecture, domain and GUI (Lectures 14, 15, 18)",
    items: [
      { name: "EnergyOptimizer", kind: "core class", c: "architecture", html: "Hexagonal core. Takes <code>EnergyPricePort</code>, <code>DeviceControlPort</code>, <code>UserPreferencesPort</code> in its constructor, so it’s testable with stubs and works with any adapter." },
      { name: "GridPriceApiAdapter, ZigbeeDeviceAdapter, PostgresPreferencesAdapter", kind: "adapters", c: "architecture", html: "Each implements a port for one technology. Swap one without touching the core." },
      { name: "Turtle, TracingTurtle, TurtleController", kind: "domain model", c: "requirements", html: "Turtle has the position, so it gets <code>move</code>/<code>turn</code> (Information Expert). TracingTurtle records Lines, so it creates them (Creator). TurtleController handles <code>parseInput</code> (Controller)." },
      { name: "RecipePanelController", kind: "JavaFX controller", c: "gui", html: "Named by <code>fx:controller</code>; <code>@FXML Button scaleButton</code> matches <code>fx:id</code>; <code>handleScale</code> calls <code>model.scale(...)</code>." },
      { name: "EchoViewModel", kind: "ViewModel", c: "gui", html: "MVVM: exposes <code>echoStringProperty()</code>; the View binds a Label to it. No reference to the View, so it’s testable without UI." },
      { name: "Marcus and Dorothy", kind: "personas", c: "usability", html: "Marcus (45, 50+ devices) values productivity and flexibility; Dorothy (75) wants light-switch simplicity, so learnability and retainability." },
    ],
  },
];
