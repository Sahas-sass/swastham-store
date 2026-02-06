import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Heart, Calendar, Clock, User, Stethoscope } from "lucide-react";
import ProductCard from "@/components/ProductCard";

// --- Types ---
interface Product {
  _id: string;
  title: string;
  category: string;
  price: number;
  imageUrl: string;
}

interface YogaClass {
  _id: string;
  title: string;
  schedule: string;
  instructor: string;
}

// --- Fetch Functions ---
async function getRecentProducts() {
  try {
    const res = await fetch(`${process.env.URL || "http://localhost:3000"}/api/products`, { cache: "no-store" });
    if (!res.ok) return [];
    const products: Product[] = await res.json();
    return products.slice(-3).reverse();
  } catch (error) {
    return [];
  }
}

async function getRecentClasses() {
  try {
    const res = await fetch(`${process.env.URL || "http://localhost:3000"}/api/yoga`, { cache: "no-store" });
    if (!res.ok) return [];
    const classes: YogaClass[] = await res.json();
    return classes.slice(0, 3);
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const recentProducts = await getRecentProducts();
  const recentClasses = await getRecentClasses();

  return (
    // CHANGED <main> TO <div> TO FIX HYDRATION ERROR
    <div>
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-br from-green-50 to-white py-20 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          
          {/* Text Side */}
          <div className="flex-1 space-y-6 z-10">
            <span className="inline-block bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-sm">
              🌿 100% NATURAL & AYURVEDIC
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-[1.1]">
              Healing for a <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500">Better You.</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              Discover the ancient secrets of Ayurveda with Dr. Shehani. 
              Pure, organic remedies and yoga sessions designed to restore your natural balance.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/products" className="bg-green-700 text-white px-8 py-4 rounded-full font-bold hover:bg-green-800 transition shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center">
                Shop Remedies <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/yoga" className="bg-white text-green-700 border-2 border-green-100 px-8 py-4 rounded-full font-bold hover:border-green-700 transition flex items-center">
                Join Yoga
              </Link>
            </div>
          </div>
          
          {/* Image Side */}
          <div className="flex-1 relative w-full flex justify-center md:justify-end">
             <div className="absolute top-0 right-0 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
             <div className="absolute bottom-0 left-10 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>

             <div className="relative z-10 w-[80%] md:w-[90%] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-700 ease-out">
               <img 
                 src="/images/my-hero.jpg" 
                 alt="Ayurvedic Treatment" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/50 shadow-lg">
                  <p className="text-green-800 font-bold text-sm">✨ Dr. Shehani Approved</p>
                  <p className="text-gray-500 text-xs">Certified Organic Ingredients</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES STRIP */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-700"><Leaf className="w-6 h-6" /></div>
            <h3 className="font-bold text-lg mb-2">100% Organic</h3>
            <p className="text-gray-500 text-sm">Sourced directly from nature.</p>
          </div>
          <div className="p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-700"><ShieldCheck className="w-6 h-6" /></div>
            <h3 className="font-bold text-lg mb-2">Doctor Certified</h3>
            <p className="text-gray-500 text-sm">Approved by Dr. Shehani.</p>
          </div>
          <div className="p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-700"><Heart className="w-6 h-6" /></div>
            <h3 className="font-bold text-lg mb-2">Holistic Wellness</h3>
            <p className="text-gray-500 text-sm">Healing for mind & body.</p>
          </div>
        </div>
      </section>

      {/* 3. CONSULTATION BANNER */}
      <section className="bg-green-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-4 bg-white text-green-700 rounded-full shadow-md mb-6 animate-bounce">
                <Stethoscope className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                Not sure what you need?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Every body is unique. Dr. Shehani offers <strong>one-on-one consultations</strong> to understand your specific symptoms and recommend the perfect Ayurvedic treatment for you.
            </p>
            <Link 
                href="/consultation" 
                className="inline-flex items-center bg-green-700 text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
                Book a Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
        </div>
      </section>

      {/* 4. LATEST PRODUCTS */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-green-600 font-bold tracking-wider text-sm uppercase">Fresh Arrivals</span>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mt-2">Latest from the Store</h2>
          </div>
          <Link href="/products" className="hidden md:flex items-center text-green-700 font-bold hover:underline">
            View All Products <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        {recentProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentProducts.map((product) => (
              <ProductCard key={product._id} id={product._id} title={product.title} category={product.category} price={`LKR ${product.price}`} image={product.imageUrl} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-xl"><p className="text-gray-500">No products yet.</p></div>
        )}
      </section>

      {/* 5. UPCOMING YOGA CLASSES (REDESIGNED) */}
      <section className="bg-green-900 py-24 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* LEFT SIDE: Content & List */}
            <div>
               <span className="text-green-300 font-bold tracking-wider text-sm uppercase">Find Balance</span>
               <h2 className="text-4xl font-serif font-bold mt-3 mb-6">Upcoming Yoga Sessions</h2>
               <p className="text-green-100 text-lg mb-8 leading-relaxed">
                 Reconnect with your inner self. Our classes blend traditional Hatha yoga with mindfulness techniques suitable for all levels.
               </p>

               {/* The List of Classes */}
               {recentClasses.length > 0 ? (
                 <div className="space-y-4">
                   {recentClasses.map((cls) => (
                     <div key={cls._id} className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-xl hover:bg-white/20 transition duration-300 flex items-center justify-between group">
                       <div>
                         <h3 className="text-xl font-bold mb-1">{cls.title}</h3>
                         <div className="text-green-200 text-sm flex gap-3">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {cls.schedule}</span>
                         </div>
                       </div>
                       <Link href="/yoga" className="bg-white text-green-900 p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                          <ArrowRight className="w-5 h-5" />
                       </Link>
                     </div>
                   ))}
                   <div className="pt-4">
                     <Link href="/yoga" className="inline-flex items-center text-green-300 font-bold hover:text-white transition">
                       View Full Schedule <ArrowRight className="ml-2 w-4 h-4" />
                     </Link>
                   </div>
                 </div>
               ) : (
                 <div className="p-6 border border-white/20 rounded-xl bg-white/5">
                   <p className="text-green-200">No classes scheduled right now.</p>
                 </div>
               )}
            </div>

            {/* RIGHT SIDE: Animated Image */}
            <div className="relative h-[500px] hidden lg:block">
               {/* Decorative Circle */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
               
               {/* The Image */}
               <div className="relative h-full w-full rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl transform hover:rotate-2 transition duration-700">
                  <img 
                    src="/images/yoga2.jpg" 
                    alt="Yoga Pose" 
                    className="w-full h-full object-cover object-[0%_80%]"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur text-green-900 p-4 rounded-xl shadow-lg max-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-5 h-5 text-green-600" />
                      <span className="font-bold text-sm">Expert Guidance</span>
                    </div>
                    <p className="text-xs text-gray-600 leading-tight">Classes led by Dr. Shehani personally.</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}