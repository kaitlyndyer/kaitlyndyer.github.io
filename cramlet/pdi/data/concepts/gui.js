registerConcept({
  id: "gui",
  oneLiner:
    "GUIs are <b>event-driven</b>: you register <b>callbacks</b>, and the framework’s <b>event loop</b> calls them later when events happen. JavaFX splits UI into FXML + controller; <b>MVVM</b> binds the view to a ViewModel’s properties.",

  related: ["architecture", "lambdas", "accessibility"],

  summary: {
    keyPoints: [
      { lec: [18], kind: "key", html: "<b>Event loop</b>: wait for an event → find its handler → call it → wait again. It lives inside the framework. A <b>callback</b> is an ordinary function you hand over now, which the framework calls <b>later</b>, when the event happens." },
      { lec: [18], kind: "warn", html: "<code>button.setOnAction(e -&gt; …)</code> only <b>registers</b> the handler; nothing in the lambda runs yet. Code after it runs immediately; the lambda body runs when the user clicks (from the event loop). A second <code>setOnAction</code> <b>replaces</b> the first." },
      { lec: [18], html: "Vocabulary: <b>Event</b> (ActionEvent, KeyEvent, MouseEvent), <b>Listener/handler</b>, <b>Container</b> (holds widgets), <b>Component</b> (interactive widget). Steps: build the GUI → identify events → write handlers → connect them." },
      { lec: [18], html: "History: <b>AWT</b> (native widgets, inconsistent across platforms) → <b>Swing</b> (draws its own widgets) → <b>JavaFX</b> (scene graph, FXML, CSS styling, property binding)." },
      { lec: [18], kind: "key", html: "JavaFX MVC: the <b>View</b> is FXML + CSS. <code>fx:controller</code> names the controller class; <code>fx:id=\"scaleButton\"</code> links to <code>@FXML private Button scaleButton</code>; <code>onAction=\"#handleScale\"</code> calls <code>@FXML void handleScale(ActionEvent e)</code>, which delegates to the model." },
      { lec: [18], kind: "key", html: "<b>MVVM</b>: the <b>ViewModel</b> exposes observable properties and has <b>no reference to the View</b>. The View <b>binds</b> to them (<code>label.textProperty().bind(vm.messageProperty())</code>), so updates are automatic. The ViewModel can be unit tested with no UI at all." },
      { lec: [18], html: "End-to-end GUI tests (TestFX): locate → act → assert. Locate widgets by <b>accessible text</b> (it describes purpose and survives restyles); IDs, CSS classes and positions are brittle." },
    ],
    compare: {
      head: ["", "MVC (JavaFX controller)", "MVVM"],
      rows: [
        ["Who updates the view?", "Controller sets widget values by hand", "Bindings update it automatically"],
        ["Knows the View?", "Controller references the widgets", "ViewModel has no reference to the View"],
        ["View is…", "Passive", "Active (bound to properties)"],
        ["Testing", "Needs widgets", "ViewModel testable without any UI"],
      ],
    },
  },

  details: [
    {
      id: "events",
      title: "Event-driven programming and the event loop",
      lec: [18],
      html: `
        <p>A GUI program spends most of its time <b>waiting</b>. The framework runs an <b>event loop</b>: wait for an event (a click, a key, a timer) → look up the handler registered for it → call the handler → go back to waiting.</p>
        <p>A <b>callback</b> is just a normal function whose call time you don’t know when you write it. Registering it (<code>setOnAction</code>) returns immediately; the function runs later, when the event loop dispatches the event.</p>
        <p class="callout warn">So in <code>btn.setOnAction(e -&gt; print("A")); print("B");</code>, “B” prints first. “A” prints only when (and every time) the user clicks.</p>
        <p>Events can come from users, timers, or other programs.</p>`,
    },
    {
      id: "callbacks",
      title: "Writing handlers",
      lec: [18],
      html: `
        <ul>
          <li>A <b>lambda</b>: <code>button.setOnAction(e -&gt; model.save());</code></li>
          <li>A <b>method reference</b>: <code>button.setOnAction(this::handleSave);</code></li>
          <li>An <b>anonymous class</b> implementing <code>EventHandler&lt;ActionEvent&gt;</code>, when you need more than one method or some state.</li>
        </ul>
        <p><code>setOnAction</code> holds <b>one</b> handler; calling it again replaces the old one.</p>`,
    },
    {
      id: "fxml",
      title: "JavaFX: FXML, fx:id, @FXML",
      lec: [18],
      html: `
        <p>In JavaFX’s MVC, the <b>View</b> is an FXML file (structure) plus CSS (style). The FXML’s root says which Java class controls it with <code>fx:controller</code>.</p>
        <ul>
          <li><code>&lt;Button fx:id="scaleButton" onAction="#handleScale"/&gt;</code></li>
          <li><code>@FXML private Button scaleButton;</code>: same name as the <code>fx:id</code>, so JavaFX injects the widget.</li>
          <li><code>@FXML private void handleScale(ActionEvent e) { model.scale(..); }</code>: called on click; it <b>delegates</b> to the model.</li>
        </ul>
        <p>The model knows nothing about the UI. Scene Builder is a drag-and-drop FXML editor. Give every interactive widget accessible text.</p>`,
    },
    {
      id: "mvvm",
      title: "MVVM and property binding",
      lec: [18],
      html: `
        <p>In MVC, the controller must remember to copy every change into the widgets, which is easy to forget and ties the controller to <code>Label</code>s and <code>TextField</code>s.</p>
        <p><b>MVVM</b> (Model–View–ViewModel, from Microsoft’s WPF, 2005) fixes that: the <b>ViewModel</b> holds the screen’s state as observable <b>properties</b> (<code>StringProperty</code>) and has no reference to the View. The View <b>binds</b> its widgets to those properties:</p>
        <p><code>displayLabel.textProperty().bind(vm.echoStringProperty());</code></p>
        <p>Properties fire change events, and bindings can be one-way (<code>bind</code>) or two-way (<code>bindBidirectional</code>). (Confusingly, JavaFX still calls the View’s Java class a “controller.”)</p>
        <p>Because the ViewModel never touches widgets, you can unit test it directly: mock the model, read the properties, assert.</p>`,
    },
    {
      id: "gui-tests",
      title: "Testing GUIs",
      lec: [18],
      html: `
        <p>Mapped to hexagonal architecture: the Model and ViewModel are domain code; the View is infrastructure; bindings and callbacks are like ports; JavaFX controls and FXML loaders are adapters.</p>
        <p>End-to-end GUI tests with <b>TestFX</b>: <b>locate</b> a widget → <b>act</b> (click, type) → <b>assert</b>. Locate by <b>accessible text</b>, which describes the widget’s purpose and survives renames and layout changes. Locating by ID, CSS class or screen position is brittle.</p>`,
    },
  ],

  code: [
    {
      title: "Registration vs. execution",
      lec: [18],
      code: `saveButton.setOnAction(event -> {
    System.out.println("Saved!");     // runs later, on each click
});
System.out.println("Ready.");         // runs now

// Console: "Ready."  ...user clicks...  "Saved!"`,
    },
    {
      title: "FXML + controller",
      lec: [18],
      code: `<!-- RecipePanel.fxml (View) -->
<VBox fx:controller="app.RecipePanelController">
    <Button fx:id="scaleButton" text="Scale" onAction="#handleScale"/>
</VBox>

// RecipePanelController.java
public class RecipePanelController {
    @FXML private Button scaleButton;          // matches fx:id
    private RecipeModel model;

    @FXML
    private void handleScale(ActionEvent e) {  // matches onAction
        model.scale(4);                        // delegate to the Model
    }
}`,
    },
    {
      title: "MVVM binding",
      lec: [18],
      code: `public class EchoViewModel {
    private final StringProperty echo = new SimpleStringProperty("");
    public StringProperty echoProperty() { return echo; }
    public void submit(String text) { echo.set(text.toUpperCase()); }
}

// In the View's setup:
displayLabel.textProperty().bind(vm.echoProperty());

// Test, no UI needed:
EchoViewModel vm = new EchoViewModel();
vm.submit("hi");
assertEquals("HI", vm.echoProperty().get());`,
    },
  ],

  flashcards: [
    { front: "Event loop", back: "Wait for event → find handler → call handler → repeat. Inside the framework." },
    { front: "Callback", back: "A normal function registered now and called later by the framework when the event happens." },
    { front: "<code>setOnAction(e -&gt; X); Y;</code> order?", back: "Y runs immediately; X runs later, when the user clicks." },
    { front: "<code>fx:id</code>", back: "Links an FXML widget to an <code>@FXML</code> field with the same name in the controller." },
    { front: "<code>onAction=\"#handleScale\"</code>", back: "Calls the controller’s <code>@FXML handleScale(ActionEvent)</code> on click." },
    { front: "MVVM ViewModel", back: "Exposes observable properties; has no reference to the View; the View binds to it." },
    { front: "MVC vs MVVM: syncing the view", back: "MVC: controller updates widgets manually. MVVM: binding updates them automatically." },
    { front: "Best way for TestFX to find a button", back: "By its accessible text (describes purpose; not brittle)." },
    { front: "AWT → Swing → JavaFX", back: "Native widgets → self-drawn widgets → scene graph + FXML + CSS + binding." },
  ],

  quiz: [
    {
      type: "mc", lec: [18],
      code: `loginButton.setOnAction(e -> System.out.println("Logging in"));
System.out.println("Listener added");`,
      q: "What appears in the console, and when?",
      options: ["“Listener added” right away; “Logging in” later, each time the user clicks", "“Logging in” first, because the lambda runs when it’s registered", "Both at once on separate threads", "“Listener added” then immediately “Logging in”, with no click"],
      answer: 0,
      whys: [null, "Registering a handler doesn’t run it.", "Handlers run on the single UI thread, from the event loop.", "The handler needs an event."],
      explain: "The event loop calls the callback when the click event arrives.",
    },
    {
      type: "mc", lec: [18],
      q: "In MVVM, which statement is true?",
      options: ["The ViewModel exposes properties and has no reference to the View", "The ViewModel directly sets each Label’s text", "The View holds all the business logic", "The Model binds to the View’s widgets"],
      answer: 0,
      whys: [null, "That’s the MVC controller style MVVM avoids.", "Logic lives in the Model/ViewModel.", "The View binds to the ViewModel, not the other way round."],
      explain: "That’s why the ViewModel can be tested without a UI.",
    },
    {
      type: "mc", lec: [18],
      q: "The FXML has <code>&lt;TextField fx:id=\"nameField\"/&gt;</code>. What must the controller declare to use it?",
      options: ["<code>@FXML private TextField nameField;</code>", "<code>private TextField field = new TextField();</code>", "<code>@FXML void nameField()</code>", "Nothing; widgets are global"],
      answer: 0,
      whys: [null, "That creates a new, separate widget not shown on screen.", "fx:id links to a field, not a method.", "Widgets aren’t global."],
      explain: "The field name must match the fx:id, with <code>@FXML</code>.",
    },
    {
      type: "tf", lec: [18],
      q: "True or false: calling <code>setOnAction</code> twice on the same button keeps both handlers.",
      answer: false,
      explain: "The second call replaces the first handler.",
    },
  ],
});
