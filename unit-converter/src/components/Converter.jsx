import React, { useState } from "react";

const units = {
  Length: {
    meter: 1,
    kilometer: 1000,
    mile: 1609.34,
    feet: 0.3048,
  },
  Weight: {
    gram: 1,
    kilogram: 1000,
    pound: 453.592,
    ounce: 28.3495,
  },
  Temperature: {
    Celsius: "C",
    Fahrenheit: "F",
    Kelvin: "K",
  },
};

export default function Converter() {
  const [unitType, setUnitType] = useState("Length");
  const [fromUnit, setFromUnit] = useState("meter");
  const [toUnit, setToUnit] = useState("kilometer");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  const handleConvert = () => {
    if (inputValue === "" || isNaN(inputValue)) return;

    let output;

    if (unitType === "Temperature") {
      const val = parseFloat(inputValue);
      if (fromUnit === "Celsius") {
        output =
          toUnit === "Fahrenheit"
            ? val * (9 / 5) + 32
            : toUnit === "Kelvin"
            ? val + 273.15
            : val;
      } else if (fromUnit === "Fahrenheit") {
        const c = (val - 32) * (5 / 9);
        output =
          toUnit === "Celsius" ? c : toUnit === "Kelvin" ? c + 273.15 : val;
      } else if (fromUnit === "Kelvin") {
        const c = val - 273.15;
        output =
          toUnit === "Celsius" ? c : toUnit === "Fahrenheit" ? c * (9 / 5) + 32 : val;
      }
    } else {
      const valueInBase = inputValue * units[unitType][fromUnit];
      output = valueInBase / units[unitType][toUnit];
    }

    setResult(output);
  };

  const unitOptions = Object.keys(units[unitType]);

  return (
    <div className="converter">
      <h2>Unit Converter</h2>

      <select
        value={unitType}
        onChange={(e) => {
          setUnitType(e.target.value);
          setFromUnit(Object.keys(units[e.target.value])[0]);
          setToUnit(Object.keys(units[e.target.value])[1]);
          setResult(null);
        }}
      >
        {Object.keys(units).map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <div>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter value"
        />
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
          {unitOptions.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
        <span>➡</span>
        <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
          {unitOptions.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleConvert}>Convert</button>

      {result !== null && (
        <p>
          {inputValue} {fromUnit} = {result.toFixed(4)} {toUnit}
        </p>
      )}
    </div>
  );
}
