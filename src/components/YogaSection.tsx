import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const CLASSES = [
  {
    id: 1,
    title: "Morning Hatha Yoga",
    time: "Mon & Wed • 6:30 AM",
    duration: "60 min",
    level: "Beginner Friendly",
    image: "https://images.unsplash.com/photo-1544367563-12123d896889?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Therapeutic Yoga for Back Pain",
    time: "Sat • 9:00 AM",
    duration: "45 min",
    level: "All Levels (Doctor Led)",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Pranayama & Meditation",
    time: "Fri • 5:30 PM",
    duration: "30 min",
    level: "Relaxation",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
  }
];

export default function YogaSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: The "Vibe" Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1599447421405-0c325e4a5deb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Yoga Instructor" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-serif text-2xl mb-2">"Yoga is the journey of the self, through the self, to the self."</p>
                  <p className="text-green-100 font-medium">— The Bhagavad Gita</p>
                </div>
              </div>
            </div>
            {/* Decorative circle behind */}
            <div className="absolute -z-10 top-10 -left-10 w-full h-full border-2 border-green-100 rounded-3xl"></div>
          </div>

          {/* Right Side: Class List */}
          <div>
            <span className="text-green-600 font-bold tracking-wider text-sm uppercase mb-2 block">
              Holistic Wellness
            </span>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
              Heal Your Body With Yoga
            </h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Our sessions are designed by ayurvedic principles to complement your treatments. Whether you need stress relief or physical therapy, we have a space for you.
            </p>

            <div className="space-y-6">
              {CLASSES.map((item) => (
                <div key={item.id} className="group flex items-center bg-gray-50 p-4 rounded-xl hover:bg-green-50 transition-colors border border-transparent hover:border-green-100 cursor-pointer">
                  {/* Thumbnail */}
                  <div className="h-20 w-20 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  
                  {/* Info */}
                  <div className="ml-5 flex-grow">
                    <h3 className="font-serif font-semibold text-gray-900 group-hover:text-green-800">{item.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {item.time}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {item.duration}</span>
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <div className="pr-4 text-gray-300 group-hover:text-green-600 transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link href="/yoga" className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                View Full Schedule
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}