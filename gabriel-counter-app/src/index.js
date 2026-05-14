// index.js
// This is the starting point of every React app.
// It finds the <div id="root"> in index.html and renders our App inside it.

import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
