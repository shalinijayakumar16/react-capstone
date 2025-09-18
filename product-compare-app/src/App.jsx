import React, { useState } from "react";
import { products } from "./products";
import ProductCard from "./components/ProductCard";
import CompareTable from "./components/CompareTable";

export default function App() {
  const [selected, setSelected] = useState([]);

  const handleSelect = (product) => {
    if (selected.find((p) => p.id === product.id)) {
      setSelected(selected.filter((p) => p.id !== product.id));
    } else if (selected.length < 3) {
      setSelected([...selected, product]);
    } else {
      alert("You can compare up to 3 products only!");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">📱 Product Compare App</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onSelect={handleSelect}
            selected={!!selected.find((s) => s.id === p.id)}
          />
        ))}
      </div>
      <CompareTable products={selected} />
    </div>
  );
}
