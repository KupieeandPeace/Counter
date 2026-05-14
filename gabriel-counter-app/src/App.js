// App.js
// This is the main component of our app.
// A "component" in React is just a function that returns some HTML-like code (called JSX).

// useState is a React "hook" that lets us save and update values on screen.
import { useState } from "react";
import "./App.css";

function App() {

  // ----- COUNTER STATE -----
  // "count" holds the current number. "setCount" is used to change it.
  // useState(0) means the starting value is 0.
  const [count, setCount] = useState(0);

  // ----- NOTE STATE -----
  // "note" holds whatever the user types in the text box.
  const [note, setNote] = useState("");

  // ----- FUNCTIONS -----

  // Add 1 to the counter
  function addOne() {
    setCount(count + 1);
  }

  // Subtract 1 from the counter
  function subtractOne() {
    setCount(count - 1);
  }

  // Set the counter back to 0
  function resetCounter() {
    setCount(0);
  }

  // Update the note as the user types
  function handleNoteChange(event) {
    // event.target.value = what the user typed
    setNote(event.target.value);
  }

  // ----- WHAT TO SHOW ON SCREEN -----
  // Everything inside "return" is what the user sees.
  return (
    <div className="page">

      {/* ===== HEADER ===== */}
      <header className="header">
        <h1 className="app-title">My Counter App</h1>
        <p className="app-author">Made by Gabriel Clinton Diaz</p>
      </header>

      {/* ===== COUNTER CARD ===== */}
      <div className="card">
        <h2 className="card-title">🔢 Counter</h2>

        {/* This shows the current number */}
        <p className="big-number">{count}</p>

        {/* Three buttons in a row */}
        <div className="button-group">
          <button className="btn btn-red" onClick={subtractOne}>
            − Subtract
          </button>

          <button className="btn btn-gray" onClick={resetCounter}>
            Reset
          </button>

          <button className="btn btn-blue" onClick={addOne}>
            + Add
          </button>
        </div>

        {/* This message only appears when count reaches 10 or more */}
        {count >= 10 && (
          <p className="milestone-msg">🎉 You hit 10! Great job!</p>
        )}
      </div>

      {/* ===== NOTE CARD ===== */}
      <div className="card">
        <h2 className="card-title">📝 Quick Note</h2>

        {/* Text input — value is linked to "note", and onChange updates it */}
        <input
          className="text-input"
          type="text"
          placeholder="Write something here..."
          value={note}
          onChange={handleNoteChange}
        />

        {/* Shows what the user typed, or a placeholder if empty */}
        <div className="note-preview">
          {note === "" ? "Your note will show up here." : note}
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        Made by Gabriel Clinton Diaz · React Beginner Project
      </footer>

    </div>
  );
}

// This line makes the App available to index.js
export default App;
