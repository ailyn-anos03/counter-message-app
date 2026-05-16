import React from "react";
import Counter from "./Counter";
import Message from "./Message";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>React Practice App</h1>

      <Counter />
      <Message />

    </div>
  );
}

export default App;