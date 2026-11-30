registerConcept({
  id: "command",
  oneLiner:
    "<b>Command</b> turns each user instruction into its own object with an <code>execute</code> method. A <b>factory method</b> (the parser) decides at run time which command object to build.",

  related: ["decorator-strategy", "architecture", "testability"],

  summary: {
    keyPoints: [
      { lec: [17], html: "Starting point: a CLI whose <code>process()</code> is a long <b>if-else-if ladder</b>, one branch per instruction, each calling the service. Adding instructions makes it grow without bound, branches get uneven, bugs are hard to find (“which of 33 cases?”), and unrelated jobs (like printing a help menu) creep into the parser: poor cohesion." },
      { lec: [17], kind: "key", html: "<b>Command pattern</b>: <code>interface ThermostatCommand { void execute(SmarthouseServicePort service, PrintStream view); }</code>, with one class or record per instruction (<code>CreateThermostatCommand(id, temp)</code>, <code>GetTemperatureCommand(id)</code>). Data the command needs is passed to its constructor." },
      { lec: [17], html: "The parser <b>creates and returns</b> commands; the controller just calls <code>execute</code>. The CLI streams (<code>InputStream</code>/<code>PrintStream</code>) are injected, so the whole thing is unit-testable." },
      { lec: [17], kind: "key", html: "Benefits: <b>cohesion</b> (the parser only builds commands; each command holds one instruction’s logic), <b>changeability</b> (a new instruction is mostly a new class, though the parser still needs a branch), and commands match how users use the program." },
      { lec: [17], html: "A <b>macro command</b> composes existing operations without changing the service: <code>ChangeAllThermostatsCommand</code> gets all ids and runs a <code>ChangeTemperatureCommand</code> for each." },
      { lec: [17], kind: "key", html: "<b>Factory method</b>: a method whose main job is to <b>manufacture objects</b>, of <b>several possible kinds</b>, <b>chosen at run time</b>. The parser’s <code>parse(line)</code> is one. Factories gather creation logic in one place." },
      { lec: [17], html: "JLine adds a real terminal: prompts, line editing, history, colors, and tab-completion (e.g., a completer built from all command names)." },
    ],
  },

  details: [
    {
      id: "ladder",
      title: "The problem: a growing if-else ladder",
      lec: [17],
      html: `
        <p>A text CLI reads lines like <code>create den 68</code> and runs them. The first version has one <code>process()</code> method with an <code>if / else if</code> per instruction, each parsing arguments and calling the service.</p>
        <ul>
          <li>Each new instruction makes the method longer (non-linear growth in complexity).</li>
          <li>Branches are uneven: some are one line, others twenty.</li>
          <li>Debugging case 10 of 33 is painful.</li>
          <li>Poor cohesion: menu printing and help text end up in the parser.</li>
          <li>Some new features (like removing all monitors) even forced domain and service changes, bending Open/Closed.</li>
        </ul>`,
    },
    {
      id: "pattern",
      title: "The Command pattern",
      lec: [17],
      html: `
        <p>Make every instruction an object that knows how to run itself:</p>
        <ul>
          <li>A common interface with <code>execute(service, view)</code>.</li>
          <li>One class or <b>record</b> per instruction, holding its arguments as fields (e.g., <code>record GetTemperatureCommand(String id)</code>).</li>
          <li>The parser turns text into the right command object; the controller loop just executes whatever it gets back.</li>
        </ul>
        <p>Benefits: the parser has one job (cohesion); each instruction’s details live in its own class (changeability); and the set of commands mirrors how the program is used from the CLI or GUI, while the service mirrors how domain objects are manipulated.</p>
        <p class="callout tip">A help/“list commands” instruction becomes just another command class, instead of special code in the parser.</p>`,
    },
    {
      id: "macro",
      title: "Macro commands",
      lec: [17],
      html: `
        <p>A command can be built out of other operations. <code>ChangeAllThermostatsCommand(int increment)</code> asks the service for all thermostat ids, then executes a <code>ChangeTemperatureCommand</code> for each. The service didn’t have to change at all.</p>`,
    },
    {
      id: "factory",
      title: "Factory methods",
      lec: [17],
      html: `
        <p>A <b>factory method</b> (1) mainly manufactures objects, (2) of several kinds, (3) chosen at run time. The parser’s <code>parse(String line)</code> returns a <code>ThermostatCommand</code>, but which class depends on the text the user typed.</p>
        <p>Keeping creation in one place promotes changeability: a new command needs one new branch in one method.</p>`,
    },
  ],

  code: [
    {
      title: "Commands as records",
      lec: [17],
      code: `public interface ThermostatCommand {
    void execute(SmarthouseServicePort service, PrintStream view);
}

public record CreateThermostatCommand(String id, int temp) implements ThermostatCommand {
    public void execute(SmarthouseServicePort s, PrintStream view) {
        s.createThermostat(id, temp);
        view.println("Created " + id);
    }
}

public record GetTemperatureCommand(String id) implements ThermostatCommand {
    public void execute(SmarthouseServicePort s, PrintStream view) {
        view.println(id + ": " + s.getTemperature(id));
    }
}`,
    },
    {
      title: "The parser is a factory method",
      lec: [17],
      code: `public ThermostatCommand parse(String line) {
    String[] w = line.trim().split("\\\\s+");
    return switch (w[0]) {
        case "create" -> new CreateThermostatCommand(w[1], Integer.parseInt(w[2]));
        case "get"    -> new GetTemperatureCommand(w[1]);
        case "help"   -> new ListCommandsCommand();
        default       -> new UnknownCommand(w[0]);
    };
}

// Controller loop: no per-instruction logic here
while ((line = in.readLine()) != null) {
    parse(line).execute(service, out);
}`,
    },
  ],

  flashcards: [
    { front: "Command pattern", back: "Each instruction becomes an object with a common <code>execute</code> method." },
    { front: "Where do a command’s arguments go?", back: "Into its constructor/fields (records work well)." },
    { front: "What does the parser do with the Command pattern?", back: "Creates and returns the right command object; the controller executes it." },
    { front: "Macro command", back: "A command composed from other operations/commands, with no service change." },
    { front: "Factory method (3 parts)", back: "Mainly manufactures objects · of several kinds · chosen at run time." },
    { front: "Problems with an if-else command ladder", back: "Grows without bound, uneven branches, hard to debug, poor cohesion." },
    { front: "Command vs Strategy", back: "Command = one object per user instruction. Strategy = interchangeable algorithms for one job." },
  ],

  quiz: [
    {
      type: "mc", lec: [17],
      q: "A drawing app’s <code>handleInput</code> is a 40-branch if-else ladder over typed instructions. Which refactoring does the lecture recommend?",
      options: ["Command: one class per instruction with <code>execute</code>, built by the parser", "Decorator: wrap the ladder in another ladder", "Make every branch a static method in a utility class", "Singleton"],
      answer: 0,
      whys: [null, "Decorator adds behavior around an object; it doesn’t split instructions.", "That’s a low-cohesion grab-bag.", "Not related."],
      explain: "Each instruction’s logic gets its own cohesive class.",
    },
    {
      type: "mc", lec: [17],
      q: "<code>parse(String line)</code> returns a different <code>Command</code> subclass depending on the first word. What is <code>parse</code>?",
      options: ["A factory method", "A decorator", "A strategy", "A port"],
      answer: 0,
      whys: [null, "It doesn’t wrap anything.", "It isn’t an interchangeable algorithm.", "That’s hexagonal vocabulary."],
      explain: "It manufactures objects of several kinds, chosen at run time.",
    },
    {
      type: "mc", lec: [17],
      q: "How does a <b>macro command</b> like “raise all thermostats by 2” avoid changing the service?",
      options: ["It reuses existing operations: get all ids, then run a change-temperature command for each", "It adds a changeAll method to the service port, which the macro then calls once", "It subclasses the service and overrides changeTemperature to loop over every id", "It edits each thermostat directly, bypassing the service for bulk operations"],
      answer: 0,
      whys: [null, "Adding to the port changes the service, which the macro avoids.", "No inheritance is needed.", "Commands go through the service, not around it."],
      explain: "Commands can be composed from other commands.",
    },
    {
      type: "tf", lec: [17],
      q: "True or false: with the Command pattern, adding a new instruction needs no change to the parser at all.",
      answer: false,
      explain: "You still add a branch to create the new command, but the instruction’s logic lives in its own class.",
    },
  ],
});
