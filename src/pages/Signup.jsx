import { useState } from "react";
import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../services/firebase";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account Created");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex justify-center mt-20">

      <form
        onSubmit={handleSignup}
        className="shadow-lg p-8 rounded-xl w-96"
      >
        <h2 className="text-3xl font-bold mb-6">
          Signup
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="bg-black text-white w-full py-3 rounded-lg"
        >
          Signup
        </button>
      </form>

    </div>
  );
}

export default Signup;