import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy login (no backend)
    if (email === "anurag@gmail.com" && password === "12345") {
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 font-roboto">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-lg w-[350px]"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login to Cloud Dashboard
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full mb-4 p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full mb-4 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
        >
          Login
        </button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Demo: admin@gmail.com / 1234
        </p>
      </form>
    </div>
  );
}