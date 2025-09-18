// src/components/Calculator.jsx
import React, { useState } from "react";
import "./Calculator.css";

const buttons = [
  "C", "±", "%", "÷",
  "7", "8", "9", "×",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "="
];

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
    } else if (value === "±") {
      if (input) {
        setInput((prev) => (prev.startsWith("-") ? prev.slice(1) : "-" + prev));
      }
    } else if (value === "%") {
      if (input) setInput((prev) => String(parseFloat(prev) / 100));
    } else if (value === "=") {
      try {
        const formattedInput = input.replace(/÷/g, "/").replace(/×/g, "*");
        setResult(eval(formattedInput));
      } catch {
        setResult("Error");
      }
    } else {
      setInput((prev) => prev + value);
      setResult("");
    }
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="result">{result || input || "0"}</div>
      </div>
      <div className="buttons">
        {buttons.map((btn, idx) => (
          <button
            key={idx}
            className={["÷", "×", "-", "+", "="].includes(btn) ? "operator" : ""}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
