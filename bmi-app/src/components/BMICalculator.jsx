import React, { useState } from "react";
import BMIModal from "./BMIModal";

export default function BMICalculator({ user }) {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const calculateBMI = () => {
    if (!height || !weight) return alert("Enter height & weight");
    const h = height / 100; // convert cm to meters
    const bmiValue = (weight / (h * h)).toFixed(1);
    setBmi(bmiValue);
    setShowModal(true);
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">Welcome, {user.name} 👋</h2>
      <div className="flex flex-col gap-3 max-w-sm mx-auto">
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="p-2 border rounded-lg"
        />
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="p-2 border rounded-lg"
        />
        <button
          onClick={calculateBMI}
          className="bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Calculate BMI
        </button>
      </div>

      {showModal && (
        <BMIModal bmi={bmi} gender={user.gender} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
