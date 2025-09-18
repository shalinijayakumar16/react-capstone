import React, { useState } from "react";

export default function SignIn({ onSignIn }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("male");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return alert("Enter your name");
    onSignIn({ name, gender });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-400 to-purple-500">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-xl font-bold text-center mb-4">Sign In</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border rounded-lg"
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-2 border rounded-lg"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <button className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
