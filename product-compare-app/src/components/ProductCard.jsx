import React from "react";

export default function ProductCard({ product, onSelect, selected }) {
  return (
    <div className={`p-4 border rounded-xl shadow-md ${selected ? "border-blue-500" : ""}`}>
      <img src={product.image} alt={product.name} className="h-40 mx-auto object-contain" />
      <h2 className="text-lg font-bold text-center mt-2">{product.name}</h2>
      <p className="text-center text-gray-600">${product.price}</p>
      <button
        onClick={() => onSelect(product)}
        className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
      >
        {selected ? "Remove" : "Compare"}
      </button>
    </div>
  );
}
