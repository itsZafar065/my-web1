import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const userEmail = localStorage.getItem("userEmail");
    const userPassword = localStorage.getItem("userPassword");

    if (email === userEmail && password === userPassword) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else alert("Invalid credentials!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-300 via-blue-300 to-purple-400 animate-fade-in">
      <form className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col gap-5 w-96 transform transition-all duration-500 hover:scale-105" onSubmit={handleLogin}>
        <h1 className="text-4xl font-bold text-center text-green-700 animate-bounce">Login</h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 transition-all duration-300" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-3 rounded-lg focus:ring-2 focus:ring-green-400 transition-all duration-300" required />
        <button type="submit" className="bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300">Login</button>
      </form>
    </div>
  );
}
