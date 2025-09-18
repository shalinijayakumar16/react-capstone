import React, { useState } from "react";
import SignIn from "./components/SignIn";
import BMICalculator from "./components/BMICalculator";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="bg-gray-100 min-h-screen">
      {!user ? <SignIn onSignIn={setUser} /> : <BMICalculator user={user} />}
    </div>
  );
}
