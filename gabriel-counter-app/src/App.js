
import { useState } from "react";
import "./App.css";

function App() {

  /
  const [count, setCount] = useState(0);
  const [note, setNote] = useState("");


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
    
    setNote(event.target.value);
  }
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

        
        <p className="big-number">{count}</p>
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

        
        {count >= 10 && (
          <p className="milestone-msg">🎉 You hit 10! Great job!</p>
        )}
      </div>

      {/* ===== NOTE CARD ===== */}
      <div className="card">
        <h2 className="card-title">📝 Quick Note</h2>

        
        <input
          className="text-input"
          type="text"
          placeholder="Write something here..."
          value={note}
          onChange={handleNoteChange}
        />

        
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

// 
export default App;
