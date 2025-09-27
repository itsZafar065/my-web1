import React from "react";
import Navbar from "../components/Navbar";
import Team1 from "../assets/team1.jpg";
import Team2 from "../assets/team2.jpg";
import Team3 from "../assets/team3.jpg";

export default function About() {
  const team = [
    { name: "Alice Johnson", role: "CEO", img: Team1 },
    { name: "Bob Smith", role: "Developer", img: Team2 },
    { name: "Clara Lee", role: "Designer", img: Team3 },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200">
      <Navbar currentPage="about" handleLogout={handleLogout} />

      <h1 className="text-5xl font-bold text-center text-indigo-700 mt-10 animate-bounce">About Us</h1>
      <p className="text-center text-gray-700 text-lg max-w-3xl mx-auto mt-5 mb-16 animate-fade-in">
        Welcome to our company! We are committed to delivering the best services with a passionate team.
        Our experts are here to make your experience amazing.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-10 pb-20">
        {team.map((member, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-3xl shadow-2xl flex flex-col items-center hover:scale-105 transition-transform duration-500"
          >
            <img src={member.img} alt={member.name} className="w-40 h-40 rounded-full object-cover mb-5" />
            <h2 className="text-2xl font-semibold text-indigo-600">{member.name}</h2>
            <p className="text-gray-500">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
