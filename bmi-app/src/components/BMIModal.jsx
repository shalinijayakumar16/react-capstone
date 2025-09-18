import React from "react";

export default function BMIModal({ bmi, gender, onClose }) {
  const getCategory = (bmi) => {
    if (bmi < 18.5) return { status: "Underweight", color: "text-blue-500", diet: "Increase carbs & proteins" };
    if (bmi < 24.9) return { status: "Normal", color: "text-green-500", diet: "Balanced diet, maintain" };
    if (bmi < 29.9) return { status: "Overweight", color: "text-yellow-500", diet: "Control carbs, more veggies" };
    return { status: "Obese", color: "text-red-500", diet: "Low fat diet, regular exercise" };
  };

  const category = getCategory(bmi);

  const images = {
    male: "https://cdn-icons-png.flaticon.com/512/921/921094.png",
    female: "https://cdn-icons-png.flaticon.com/512/921/921087.png"
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-80 text-center relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black"
        >
          ✖
        </button>
        <img src={images[gender]} alt="Healthy human" className="h-24 mx-auto mb-3" />
        <h2 className="text-xl font-bold mb-2">Your BMI: {bmi}</h2>
        <p className={`text-lg font-semibold ${category.color}`}>{category.status}</p>
        <p className="mt-2 text-gray-600">{category.diet}</p>
      </div>
    </div>
  );
}
