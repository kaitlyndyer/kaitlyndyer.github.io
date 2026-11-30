// Exam questions for Command & Factory Method (lecture 17). See ../../../course/exam.js for the format.
registerExam("command", [
  {
    id: "mc-identify-command", type: "mc", lec: [17], sec: "pattern",
    code: `interface EditorAction { void execute(Document doc); }
record InsertText(int pos, String text) implements EditorAction { ... }
record DeleteRange(int from, int to) implements EditorAction { ... }`,
    q: "Which design pattern does this show?",
    options: ["Command", "Decorator", "Strategy", "Singleton"],
    answer: 0,
    whys: [null, "Nothing wraps an object of its own type.", "These aren’t interchangeable algorithms for one job; each is a distinct user action.", "No."],
    explain: "Each user instruction is an object with a common <code>execute</code>.",
  },
  {
    id: "mc-ladder-problem", type: "mc", lec: [17], sec: "ladder",
    q: "Which is <b>not</b> a problem the lecture lists for a big if-else-if command ladder?",
    options: ["It runs much slower than the Command pattern", "It grows harder to manage with each new instruction", "Debugging one case among dozens is hard", "Unrelated code (like help menus) ends up in the parser"],
    answer: 0,
    whys: [null, "This is one of the listed problems.", "This is one of the listed problems.", "This is one of the listed problems."],
    explain: "The problems are changeability, debuggability and cohesion, not speed.",
  },
  {
    id: "mc-command-benefit", type: "mc", lec: [17], sec: "pattern",
    q: "What is a main benefit of the Command pattern for a CLI?",
    options: ["Each instruction’s logic is in its own cohesive class, and the parser only creates commands", "The parser is no longer needed, because each command reads its own input line", "The service class is no longer needed, because commands hold the domain logic", "New instructions never require any change to existing code, including the parser"],
    answer: 0,
    whys: [null, "Something still turns text into commands.", "Commands still call the service for domain operations.", "You still add a branch in the parser to create a new command."],
    explain: "Cohesion and changeability.",
  },
  {
    id: "mc-factory-def", type: "mc", lec: [17], sec: "factory",
    q: "Which describes a <b>factory method</b>?",
    options: ["A method that mainly creates objects of one of several kinds, chosen at run time", "A method that wraps an object in another of the same type to add behavior", "A static method that always returns the same single instance of a class", "A method that executes a list of commands one after another"],
    answer: 0,
    whys: [null, "That’s Decorator.", "That’s Singleton.", "That’s a macro command or a loop."],
    explain: "Manufactures objects · several kinds · chosen at run time.",
  },
  {
    id: "mc-args", type: "mc", lec: [17], sec: "pattern",
    q: "A <code>SetModeCommand</code> needs a device id and a mode. Where do they go?",
    options: ["Constructor parameters / record components of the command", "Static fields shared by all commands", "Extra parameters on the <code>execute</code> interface method", "Global variables read by the service"],
    answer: 0,
    whys: [null, "Shared static state is a testability nightmare.", "Then every command would need those parameters.", "Hidden global state."],
    explain: "The command object carries its own data; <code>execute</code> keeps one common signature.",
  },
  {
    id: "mc-macro", type: "mc", lec: [17], sec: "macro",
    q: "“Turn off every light” is added by writing <code>AllLightsOffCommand</code>, which gets all light ids and runs <code>TurnOffCommand</code> on each. This is…",
    options: ["A macro command composed of existing commands", "A decorator that wraps TurnOffCommand", "A factory method that creates TurnOffCommands", "A strategy for turning lights off"],
    answer: 0,
    whys: [null, "It doesn’t wrap a single command of its own type.", "It runs commands; it doesn’t create objects of several kinds.", "There’s no family of interchangeable algorithms."],
    explain: "No service change was needed.",
  },
  {
    id: "mc-testable-cli", type: "mc", lec: [17], sec: "pattern",
    q: "Why does the thermostat CLI controller take an <code>InputStream</code> and a <code>PrintStream</code> in its constructor instead of using <code>System.in</code>/<code>System.out</code> directly?",
    options: ["So tests can feed it scripted input and capture its output (dependency injection)", "So the controller can read from several sources at once, merging them into one stream", "Because System.in can be read only once per program, so tests would interfere", "So that each command can print without needing a reference to the controller"],
    answer: 0,
    whys: [null, "One input source per controller; the point is replacing it in tests.", "System.in can be read many times; the point is controllability.", "Commands receive a PrintStream from execute, but that’s not why the controller takes streams."],
    explain: "Injecting streams gives controllability and observability.",
  },
]);
