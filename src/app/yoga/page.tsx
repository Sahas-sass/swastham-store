"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, User, Loader2 } from "lucide-react";

interface YogaClass {
  _id: string;
  title: string;
  schedule: string;
  instructor: string;
  description: string;
}

export default function YogaPage() {
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchClasses() {
      try {
        const res = await fetch("/api/yoga");
        const data = await res.json();
        setClasses(data);
      } catch (error) {
        console.error("Failed to load classes");
      } finally {
        setLoading(false);
      }
    }
    fetchClasses();
  }, []);

  return (
    <main className="bg-white min-h-screen">
      
      {/* HERO BANNER */}
      <div className="relative h-72 md:h-96 bg-green-900 overflow-hidden">
      <img
        src="/images/yoga.jpg"
        alt="Yoga Class"
        className="w-full h-full object-cover object-[0%_80%] opacity-70"
      />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4">
            Wellness Center
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Find Your Inner Peace</h1>
          <p className="text-green-50 text-lg max-w-2xl">
            Join Dr. Shehani for holistic healing sessions designed to restore balance to your mind and body.
          </p>
        </div>
      </div>

      {/* Class List */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Upcoming Schedule</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        {loading ? (
          <div className="flex justify-center"><Loader2 className="w-8 h-8 text-green-600 animate-spin" /></div>
        ) : classes.length === 0 ? (
          <div className="text-center text-gray-500 py-10 bg-gray-50 rounded-xl">
            <p>No classes scheduled at the moment. Please check back later!</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {classes.map((cls) => (
              <div key={cls._id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col md:flex-row group">
                
                {/* Left: Decorative Green Bar */}
                <div className="bg-green-700 w-full md:w-4 h-4 md:h-auto group-hover:bg-green-600 transition-colors"></div>

                {/* Content */}
                <div className="p-8 flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <h3 className="text-2xl font-serif font-bold text-gray-900">{cls.title}</h3>
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-bold">
                      <Calendar className="w-4 h-4 mr-2" />
                      {cls.schedule}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {cls.description}
                  </p>

                  <div className="flex items-center gap-6 text-sm text-gray-500 border-t pt-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-green-600" />
                      Instructor: <span className="font-medium text-gray-900">{cls.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-600" />
                      Duration: 1 Hour
                    </div>
                  </div>
                </div>

                {/* Right: Join Button */}
                <div className="bg-gray-50 p-8 flex items-center justify-center border-t md:border-t-0 md:border-l border-gray-100">
                  <a 
                    href={`https://wa.me/94702059128?text=Hi, I would like to join the ${cls.title} class.`}
                    target="_blank"
                    className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-800 transition whitespace-nowrap shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Join Class
                  </a>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}