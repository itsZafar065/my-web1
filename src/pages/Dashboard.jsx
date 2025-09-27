import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";

export default function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=50")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <h1 className="text-4xl font-bold text-center py-8 text-indigo-600 animate-bounce">Products</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {products.map(product => (
          <div key={product.id} className="bg-white p-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300">
            <img src={product.image} alt={product.title} className="h-48 w-full object-contain mb-4" />
            <h2 className="font-semibold text-lg">{product.title}</h2>
            <p className="text-indigo-600 font-bold">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
