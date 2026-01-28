import React, { useState } from "react";
import Chart from "./chart";
import "./App.css";

export default function App() {
  const [range, setRange] = useState("1d");

  return (
    <div className="app-container">
      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => setRange("1h")}>1H</button>
        <button onClick={() => setRange("1d")}>1D</button>
        <button onClick={() => setRange("1w")}>1W</button>
      </div>

      <Chart range={range} />
    </div>
  );
}
