import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-white pt-10 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Text */}
          <div className="z-10">
            <span className="text-green-600 font-semibold tracking-wider text-sm uppercase mb-2 block">
              Natural Wellness
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 leading-tight mb-6">
              Bringing Out The <br/>
              <span className="text-green-700 italic">Natural Healer</span> In You
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
              Discover authentic Ayurvedic remedies and join our yoga sessions for a holistic approach to your wellness journey.
            </p>
            
            <div className="flex gap-4">
              <Link href="/products" className="group bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-green-200">
                View Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link href="/yoga" className="text-gray-600 px-8 py-4 rounded-full font-medium hover:text-green-700 hover:bg-green-50 transition-all flex items-center gap-2">
                Yoga Classes
              </Link>
            </div>
          </div>

          {/* Right Side: Image Composition */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Ayurveda Spa" 
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
              />
              
              {/* Floating Badge (Like the "97% Elasticity" in your reference) */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg max-w-xs border border-green-100 hidden md:block">
                <p className="font-serif text-xl text-gray-800 mb-1">100% Natural</p>
                <p className="text-sm text-gray-500">Hand-picked herbal ingredients for your safety.</p>
              </div>
            </div>

            {/* Decorative Background blob (The green leaf effect) */}
            <div className="absolute -z-10 top-[-10%] right-[-10%] w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-60"></div>
          </div>

        </div>
      </div>
    </section>
  );
}