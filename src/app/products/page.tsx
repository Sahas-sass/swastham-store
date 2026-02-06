"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Search, Loader2 } from "lucide-react";

interface Product {
  _id: string;
  title: string;
  category: string;
  price: number;
  imageUrl: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* HERO BANNER */}
      <div className="relative h-64 md:h-80 bg-green-900 overflow-hidden">
        <img
          src="/images/products.jpg"
          alt="Herbs and Spices"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">Our Collection</h1>
          <p className="text-green-100 max-w-lg">Hand-picked Ayurvedic essentials for your daily wellness.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
           {/* Search Input */}
           <div className="relative w-full md:w-96">
             <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
             <input 
               type="text" 
               placeholder="Search for herbs, oils..." 
               className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
           </div>

           {/* Category Buttons */}
           <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
             {["All", "Immunity", "Hair Care", "Skin Care", "Digestion"].map((cat) => (
               <button 
                 key={cat}
                 onClick={() => setCategory(cat)}
                 className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                   category === cat ? "bg-green-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                 }`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-green-600 w-8 h-8" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product._id}
                id={product._id}
                title={product.title}
                category={product.category}
                price={`LKR ${product.price}`}
                image={product.imageUrl}
              />
            ))}
            {filteredProducts.length === 0 && (
              <p className="text-center col-span-full text-gray-500 py-10">No products found.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}