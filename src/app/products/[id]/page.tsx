"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, ShoppingBag, Leaf, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Define the shape of a product
interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  ingredients?: string[]; 
}

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${resolvedParams.id}`);
        if (!res.ok) return setProduct(null);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [resolvedParams.id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-green-700">Loading...</div>;
  if (!product) return notFound();

  const message = `Hi, I would like to order: ${product.title}`;
  const whatsappUrl = `https://wa.me/94702059128?text=${encodeURIComponent(message)}`;

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <Link href="/products" className="inline-flex items-center text-gray-600 hover:text-green-700 mb-8 font-medium transition">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Shop
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 grid md:grid-cols-2">
          
          {/* Image Side */}
          <div className="bg-gray-100 p-8 flex items-center justify-center min-h-[400px] relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/50 to-transparent"></div>
            <img 
              src={product.imageUrl} 
              alt={product.title} 
              className="relative z-10 w-full h-full object-contain max-h-[500px] hover:scale-105 transition duration-700 ease-in-out" 
            />
          </div>

          {/* Info Side */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-4">
              <span className="bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight">
              {product.title}
            </h1>
            
            <p className="text-3xl font-bold text-green-700 mb-6">
              LKR {product.price}
            </p>

            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            {/* --- INGREDIENTS SECTION --- */}
            {/* This will only show if you added ingredients in Admin! */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="mb-10">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <Leaf className="w-4 h-4 text-green-600" /> Key Ingredients
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ing, index) => (
                    <div key={index} className="flex items-center gap-2 bg-green-50 text-green-900 px-4 py-2 rounded-xl border border-green-100 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="font-medium text-sm">{ing}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-6 mt-auto">
              <a 
                href={whatsappUrl} 
                target="_blank"
                className="w-full bg-green-700 text-white font-bold py-4 rounded-xl hover:bg-green-800 transition flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <ShoppingBag className="w-5 h-5" /> Buy on WhatsApp
              </a>
              
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 py-3 rounded-lg border border-gray-100">
                 <ShieldCheck className="w-4 h-4 text-green-600" /> 
                 <span>100% Authentic Ayurvedic Product</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}