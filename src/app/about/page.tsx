import { GraduationCap, Heart, Flower2, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      
      {/* --- SECTION 1: ABOUT SWASTHAM (UPDATED) --- */}
      <section className="relative py-20 bg-green-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Changed to a Grid Layout: Text Left, Logo Right */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Text Side */}
            <div className="text-left">
              <span className="text-green-600 font-bold tracking-wider text-sm uppercase mb-3 block">
                Our Philosophy
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                Holistic Healing with <br/> <span className="text-green-700 italic">Swastham</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                "Swastham" signifies a state of complete health—body, mind, and spirit. 
                We are a small business dedicated to manufacturing authentic Ayurvedic products 
                that blend traditional wisdom with modern quality standards. Our mission is to 
                bring the healing power of nature directly to your home.
              </p>
              
              <div className="flex justify-start gap-8">
                <div className="flex flex-col items-center">
                  <div className="bg-white p-3 rounded-full shadow-sm mb-2 text-green-600">
                    <Flower2 className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-gray-800">100% Natural</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="bg-white p-3 rounded-full shadow-sm mb-2 text-green-600">
                    <Heart className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-gray-800">Hand-Crafted</span>
                </div>
              </div>
            </div>

            {/* Logo Side (NEW) */}
            <div className="flex justify-center md:justify-end">
              {/* Container defines size and adds a gentle entrance animation */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center animate-[fade-in-up_1s_ease-out]">
                <img 
                  src="/images/logo.jpg" 
                  alt="Swastham Logo" 
                  // Added rounded corners and shadow directly to the image
                  // Removed the previous padding
                  className="w-full h-full object-contain rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

          </div>
        </div>
        
        {/* Decorative background leaf */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>
      </section>


      {/* --- SECTION 2: THE DOCTOR --- */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Doctor's Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                <img 
                  src="/images/doctor.jpg"   
                  alt="Dr. W.G. Shehani Tharushika" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-xs hidden md:block">
                <p className="font-serif text-lg font-bold text-gray-900">"My goal is to inspire wellness through mindful practice."</p>
              </div>
            </div>

            {/* Doctor's Bio */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                Dr. W.G. Shehani Tharushika
              </h2>
              <p className="text-green-600 font-medium mb-6">
                BAMS (Hons), University of Colombo | Founder of Swastham
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Dr. Shehani is a dedicated Ayurvedic practitioner with a passion for holistic medicine. 
                With a Bachelor of Ayurveda Medicine and Surgery (BAMS) from the University of Colombo, 
                she combines deep academic knowledge with hands-on clinical experience.
              </p>

              <div className="space-y-6">
                
                {/* Experience Item */}
                <div className="flex gap-4">
                  <div className="mt-1 bg-green-100 p-2 rounded-lg text-green-700 h-fit">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Clinical Excellence</h4>
                    <p className="text-sm text-gray-500">
                      Formerly at <span className="font-semibold text-green-700">Spa Ceylon Ayurveda Wellness</span>. 
                      Expertise in Panchakarma therapies, leech therapy, and personalized Dosha assessment.
                    </p>
                  </div>
                </div>

                {/* Experience Item */}
                <div className="flex gap-4">
                  <div className="mt-1 bg-green-100 p-2 rounded-lg text-green-700 h-fit">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Specialized Training</h4>
                    <p className="text-sm text-gray-500">
                      Certified in Acupuncture and holds a Diploma in Ayurvedic Beauty Culture (IICA). 
                      Continuously researching herbal cosmetic formulae.
                    </p>
                  </div>
                </div>

                {/* Experience Item */}
                <div className="flex gap-4">
                  <div className="mt-1 bg-green-100 p-2 rounded-lg text-green-700 h-fit">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Yoga & Mindfulness</h4>
                    <p className="text-sm text-gray-500">
                      Experienced Yoga Instructor (1 Year) and trained in Music Therapy. 
                      Dr. Shehani integrates these disciplines to promote mental well-being alongside physical health.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}