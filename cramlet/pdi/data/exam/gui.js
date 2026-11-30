// Exam questions for GUIs, JavaFX & MVVM (lecture 18). See ../../../course/exam.js for the format.
registerExam("gui", [
  {
    id: "mc-order-click", type: "mc", lec: [18], sec: "events",
    code: `deleteButton.setOnAction(event -> {
    System.out.println("Deleted!");
});
System.out.println("Handler set.");`,
    q: "In what order do the two messages appear?",
    options: ["“Handler set.” first; “Deleted!” later, when the user clicks and the event loop calls it", "“Deleted!” first, because the lambda runs once when it’s registered", "Both at once, on two threads, since JavaFX dispatches handlers in the background", "“Handler set.” then “Deleted!” immediately after, on the same call stack"],
    answer: 0,
    whys: [null, "Registering a handler doesn’t run it.", "JavaFX runs handlers on its single application thread.", "Without a click event, the handler doesn’t run."],
    explain: "Registration returns immediately; the event loop dispatches the click later.",
  },
  {
    id: "trace-click-twice", type: "trace", lec: [18], sec: "callbacks",
    q: "The user clicks the button <b>twice</b>. What does the console show in total?",
    code: `int[] count = {0};
btn.setOnAction(e -> System.out.println("A" + (++count[0])));
btn.setOnAction(e -> System.out.println("B" + (++count[0])));
System.out.println("start");`,
    out: { kind: "output", text: "start\nB1\nB2" },
    explain: "The second <code>setOnAction</code> replaced the first handler. “start” prints immediately; each click runs the B handler.",
  },
  {
    id: "mc-callback-def", type: "mc", lec: [18], sec: "events",
    q: "Which best describes a <b>callback</b> in a GUI?",
    options: ["A normal function you register, which the framework calls later when an event happens", "A function the framework runs on a timer to check whether anything changed", "A method you call after an event to ask the framework what happened", "A special method that the compiler links to a widget by its name"],
    answer: 0,
    whys: [null, "Timers can trigger callbacks, but a callback isn’t defined by polling.", "That’s the reverse: the framework calls you.", "There’s no compiler magic; you register the function."],
    explain: "You don’t know when it’ll be called when you write it.",
  },
  {
    id: "mc-fxml-handler", type: "mc", lec: [18], sec: "fxml",
    q: "FXML contains <code>&lt;Button text=\"Save\" onAction=\"#handleSave\"/&gt;</code>. What happens on click?",
    options: ["JavaFX calls the controller’s <code>@FXML handleSave(ActionEvent)</code> method", "JavaFX injects the button into a field named <code>handleSave</code> in the controller", "JavaFX calls handleSave only if the button also has a matching fx:id", "JavaFX looks for a static handleSave method in the Model class"],
    answer: 0,
    whys: [null, "onAction names a method; fx:id names a field.", "onAction works without an fx:id.", "Handlers live in the controller named by fx:controller."],
    explain: "<code>onAction=\"#name\"</code> wires the button to that controller method.",
  },
  {
    id: "mc-mvvm-vs-mvc", type: "mc", lec: [18], sec: "mvvm",
    q: "What is the key difference between MVC and MVVM in JavaFX?",
    options: ["In MVVM the View binds to ViewModel properties; the ViewModel never references the View", "In MVVM the ViewModel holds references to widgets and updates them as data changes", "In MVVM the View holds the business logic, and the ViewModel only stores data", "MVVM merges Model and ViewModel into one class, removing the separate Model"],
    answer: 0,
    whys: [null, "That’s the MVC-controller style that MVVM avoids.", "Logic stays out of the View in both patterns.", "MVVM keeps a separate Model."],
    explain: "MVC: the controller copies data into widgets by hand. MVVM: bindings do it.",
  },
  {
    id: "mc-vm-testing", type: "mc", lec: [18], sec: "mvvm",
    q: "Why is a ViewModel easier to unit test than an MVC controller that sets Labels directly?",
    options: ["It has no reference to widgets; a test can call its methods and read its properties with no UI", "Its properties are static, so a test can read them without creating any objects", "JavaFX starts a hidden window for ViewModels, so tests can click without a screen", "It contains no logic, so there is nothing that could fail in a unit test"],
    answer: 0,
    whys: [null, "ViewModel properties are instance fields.", "No window is needed at all.", "It does contain presentation logic; that’s why we test it."],
    explain: "No window, no widgets: just objects and properties.",
  },
  {
    id: "mc-locate", type: "mc", lec: [18], sec: "gui-tests",
    q: "In a TestFX end-to-end test, which way of finding the “Import” button is least brittle?",
    options: ["By its accessible text, which describes its purpose", "By its x/y position on screen", "By its CSS class", "By the order of buttons in the toolbar"],
    answer: 0,
    whys: [null, "Breaks when the layout changes.", "Breaks when styles change.", "Breaks when buttons are added."],
    explain: "Accessible text survives renames, restyles and layout changes, and it helps screen-reader users too.",
  },
  {
    id: "mc-bind", type: "mc", lec: [18], sec: "mvvm",
    q: "<code>statusLabel.textProperty().bind(vm.statusProperty());</code> What does this do?",
    options: ["Whenever the ViewModel’s status property changes, the label’s text updates automatically", "The label’s current text is copied into the ViewModel once, when bind is called", "Whenever the user edits the label, the ViewModel’s status property updates too", "The ViewModel’s status is copied into the label once, the moment bind is called"],
    answer: 0,
    whys: [null, "That’s the wrong direction, and binding keeps them in sync rather than copying once.", "That’s the other direction, or bidirectional binding.", "A one-time copy would be setText; bind keeps them in sync."],
    explain: "One-way binding: the property drives the label.",
  },
  {
    id: "mc-toolkits", type: "mc", lec: [18], sec: "events",
    q: "Which Java GUI toolkit introduced FXML, CSS styling, and property binding?",
    options: ["JavaFX", "AWT", "Swing", "JUnit"],
    answer: 0,
    whys: [null, "AWT used native widgets.", "Swing draws its own widgets but has none of these.", "JUnit is for testing."],
    explain: "AWT → Swing → JavaFX.",
  },
]);
