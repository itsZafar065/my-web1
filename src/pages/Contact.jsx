import { useState } from "react";
import Navbar from "../components/Navbar.jsx";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      alert("Please fill all fields!");
      return;
    }
    alert("Message submitted successfully!");
    setName(""); setEmail(""); setPhone(""); setMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-8 grid md:grid-cols-2 gap-6">
        <div className="h-96 animate-fade-in">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.123456789!2d67.001234!3d24.86123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f123456789%3A0xabcdef123456!2sKarachi!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
            width="100%" height="100%" className="border-0 rounded shadow-lg" allowFullScreen="" loading="lazy"
          ></iframe>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl flex flex-col gap-4 animate-fade-in hover:scale-105 transform transition-all duration-500">
          <h2 className="text-2xl font-bold mb-2 text-indigo-600">Contact Us</h2>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-indigo-400" />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-indigo-400" />
          <input type="tel" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-indigo-400" />
          <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-indigo-400" />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition-all duration-300 font-bold">Submit</button>
        </form>
      </div>
    </div>
  );
}
