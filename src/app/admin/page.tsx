"use client";

import { useState, useEffect } from "react";
import { Trash2, Plus, Loader2, Leaf, Calendar, Upload } from "lucide-react";

// --- Types ---
interface Product {
  _id: string;
  title: string;
  category: string;
  price: number;
  ingredients: string[]; // New!
}

interface YogaClass {
  _id: string;
  title: string;
  schedule: string;
  instructor: string;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"products" | "yoga">("products");
  const [loading, setLoading] = useState(true);

  // Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [yogaClasses, setYogaClasses] = useState<YogaClass[]>([]);

  // Forms
  const [productForm, setProductForm] = useState({
    title: "", 
    description: "", 
    price: "", 
    category: "Immunity", 
    imageUrl: "",
    ingredients: "" // We keep this as a string for typing (e.g. "A, B, C")
  });
  
  const [yogaForm, setYogaForm] = useState({
    title: "", schedule: "", instructor: "Dr. Shehani", description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- 1. Fetch Data ---
  useEffect(() => {
    fetchData();
  }, [activeTab]);

  async function fetchData() {
    setLoading(true);
    try {
      if (activeTab === "products") {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } else {
        const res = await fetch("/api/yoga");
        const data = await res.json();
        setYogaClasses(data);
      }
    } catch (error) {
      console.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  // --- 2. Helper: Convert File to Base64 ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File is too big! Please use an image under 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (activeTab === "products") {
            setProductForm({ ...productForm, imageUrl: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- 3. Handle Add ---
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const isProduct = activeTab === "products";
    const endpoint = isProduct ? "/api/products" : "/api/yoga";
    
    // Prepare Body
    let body: any = yogaForm;
    if (isProduct) {
      body = {
        ...productForm,
        // Convert "Ginger, Honey" -> ["Ginger", "Honey"]
        ingredients: productForm.ingredients.split(",").map(i => i.trim()).filter(i => i !== "")
      };
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert(`${isProduct ? "Product" : "Class"} Added!`);
        // Reset Forms
        setProductForm({ title: "", description: "", price: "", category: "Immunity", imageUrl: "", ingredients: "" });
        setYogaForm({ title: "", schedule: "", instructor: "Dr. Shehani", description: "" });
        fetchData();
      } else {
        alert("Failed to add.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  // --- 4. Handle Delete ---
  async function handleDelete(id: string) {
    if (!confirm("Are you sure?")) return;
    const isProduct = activeTab === "products";
    const endpoint = isProduct ? `/api/products/${id}` : `/api/yoga/${id}`;

    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      if (res.ok) {
        if (isProduct) {
          setProducts(products.filter((p) => p._id !== id));
        } else {
          setYogaClasses(yogaClasses.filter((y) => y._id !== id));
        }
      } else {
        alert("Failed to delete");
      }
    } catch (error) {
      alert("Error deleting");
    }
  }

  return (
    <main className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-serif font-bold text-gray-900">Admin Dashboard</h1>
          
          <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
            <button onClick={() => setActiveTab("products")} className={`px-6 py-2 rounded-md text-sm font-medium transition ${activeTab === "products" ? "bg-green-100 text-green-800 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}>
              <span className="flex items-center gap-2"><Leaf className="w-4 h-4" /> Products</span>
            </button>
            <button onClick={() => setActiveTab("yoga")} className={`px-6 py-2 rounded-md text-sm font-medium transition ${activeTab === "yoga" ? "bg-green-100 text-green-800 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Yoga Classes</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT SIDE: FORM */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 h-fit">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-600" /> 
              {activeTab === "products" ? "Add New Product" : "Add New Yoga Class"}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* --- PRODUCT FORM FIELDS --- */}
              {activeTab === "products" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input type="text" required className="w-full px-4 py-2 border rounded-lg" value={productForm.title} onChange={(e) => setProductForm({...productForm, title: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select className="w-full px-4 py-2 border rounded-lg" value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})}>
                        {["Immunity", "Hair Care", "Skin Care", "Digestion", "Wellness", "Spices"].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                      <input type="number" required className="w-full px-4 py-2 border rounded-lg" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} />
                    </div>
                  </div>
                  
                  {/* NEW INGREDIENTS FIELD */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Key Ingredients (Comma separated)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Ashwagandha, Honey, Ginger"
                      className="w-full px-4 py-2 border rounded-lg" 
                      value={productForm.ingredients} 
                      onChange={(e) => setProductForm({...productForm, ingredients: e.target.value})} 
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                    <div className="flex items-center gap-4">
                        <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg border border-gray-300 flex items-center gap-2 transition">
                            <Upload className="w-4 h-4" /> <span>Choose File</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                        </label>
                        {productForm.imageUrl ? <img src={productForm.imageUrl} alt="Preview" className="w-12 h-12 object-cover rounded-md border" /> : <span className="text-xs text-gray-400">No file chosen</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea required rows={3} className="w-full px-4 py-2 border rounded-lg" value={productForm.description} onChange={(e) => setProductForm({...productForm, description: e.target.value})} />
                  </div>
                </>
              )}

              {/* --- YOGA FORM FIELDS (UNCHANGED) --- */}
              {activeTab === "yoga" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
                    <input type="text" required placeholder="e.g. Morning Hatha Yoga" className="w-full px-4 py-2 border rounded-lg" value={yogaForm.title} onChange={(e) => setYogaForm({...yogaForm, title: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Schedule</label>
                    <input type="text" required placeholder="e.g. Every Monday @ 8:00 AM" className="w-full px-4 py-2 border rounded-lg" value={yogaForm.schedule} onChange={(e) => setYogaForm({...yogaForm, schedule: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
                    <input type="text" required className="w-full px-4 py-2 border rounded-lg" value={yogaForm.instructor} onChange={(e) => setYogaForm({...yogaForm, instructor: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea required rows={3} placeholder="What will students learn?" className="w-full px-4 py-2 border rounded-lg" value={yogaForm.description} onChange={(e) => setYogaForm({...yogaForm, description: e.target.value})} />
                  </div>
                </>
              )}

              <button type="submit" disabled={isSubmitting} className="w-full bg-green-700 text-white font-bold py-3 rounded-lg hover:bg-green-800 transition disabled:opacity-50">
                {isSubmitting ? "Saving..." : activeTab === "products" ? "Save Product" : "Save Class"}
              </button>
            </form>
          </div>

          {/* RIGHT SIDE: LIST */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{activeTab === "products" ? "Inventory" : "Scheduled Classes"}</h2>
            {loading ? <div className="flex justify-center py-10"><Loader2 className="animate-spin text-green-600" /></div> : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {activeTab === "products" && products.map((product) => (
                  <div key={product._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 group hover:border-green-200 transition">
                    <div>
                      <h3 className="font-bold text-gray-900">{product.title}</h3>
                      <p className="text-sm text-gray-500">{product.category} • LKR {product.price}</p>
                      {/* Show ingredients count */}
                      {product.ingredients && product.ingredients.length > 0 && <p className="text-xs text-green-600 mt-1">{product.ingredients.length} Ingredients</p>}
                    </div>
                    <button onClick={() => handleDelete(product._id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"><Trash2 className="w-5 h-5" /></button>
                  </div>
                ))}
                {activeTab === "yoga" && yogaClasses.map((yoga) => (
                  <div key={yoga._id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100 group hover:border-green-300 transition">
                    <div>
                      <h3 className="font-bold text-green-900">{yoga.title}</h3>
                      <p className="text-sm text-green-700">{yoga.schedule}</p>
                    </div>
                    <button onClick={() => handleDelete(yoga._id)} className="p-2 text-green-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"><Trash2 className="w-5 h-5" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}