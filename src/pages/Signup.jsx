import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirm) return alert("Passwords do not match!");

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Account created! Please login.");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400 animate-fade-in">
      <form
        className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col gap-5 w-96 transform transition-all duration-500 hover:scale-105"
        onSubmit={handleSignup}
      >
        <h1 className="text-4xl font-bold text-indigo-700 text-center animate-bounce">Create Account</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
          required
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-300"
        >
          Create Account
        </button>

        {/* NEW: Already have account link */}
        <p className="text-center text-gray-500 mt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
