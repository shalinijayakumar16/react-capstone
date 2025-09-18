import React from "react";

export default function CompareTable({ products }) {
  if (products.length < 2) return <p className="text-center mt-4">Select at least 2 products to compare</p>;

  return (
    <div className="overflow-x-auto mt-6">
      <table className="table-auto border-collapse border w-full text-center">
        <thead>
          <tr>
            <th className="border p-2">Feature</th>
            {products.map((p) => (
              <th key={p.id} className="border p-2">{p.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">Price</td>
            {products.map((p) => <td key={p.id} className="border p-2">${p.price}</td>)}
          </tr>
          <tr>
            <td className="border p-2">Display</td>
            {products.map((p) => <td key={p.id} className="border p-2">{p.display}</td>)}
          </tr>
          <tr>
            <td className="border p-2">Battery</td>
            {products.map((p) => <td key={p.id} className="border p-2">{p.battery}</td>)}
          </tr>
          <tr>
            <td className="border p-2">Camera</td>
            {products.map((p) => <td key={p.id} className="border p-2">{p.camera}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
