"use client";

import { useState } from "react";
import { Send, Calendar, User, FileText, Phone } from "lucide-react";

export default function ConsultationPage() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    symptoms: "",
    history: "", // Medical history
    preferredTime: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Format the WhatsApp Message
    const message = `
*🩺 New Consultation Request*
-----------------------------
*Name:* ${formData.name} (Age: ${formData.age})
*Phone:* ${formData.phone}

*Symptoms:* ${formData.symptoms}

*Medical History:* ${formData.history || "None mentioned"}

*Preferred Time:* ${formData.preferredTime}
-----------------------------
Hi Dr. Shehani, I would like to schedule a Zoom consultation.
    `.trim();

    // 2. Encode for URL
    const encodedMessage = encodeURIComponent(message);
    
    // 3. Open WhatsApp (Replace with your actual number)
    const whatsappUrl = `https://wa.me/94702059128?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="bg-green-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
            Online Clinic
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mt-4 mb-4">
            Consult with Dr. Shehani
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Get professional Ayurvedic advice from the comfort of your home. 
            Fill out the form below, and we will schedule a <strong>Zoom Video Call</strong> to discuss your treatment plan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* LEFT: Info Card */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">How it works</h3>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex gap-3">
                  <div className="bg-green-100 p-2 rounded-full text-green-700 h-fit"><FileText className="w-4 h-4" /></div>
                  <span><strong>1. Submit Details:</strong> Tell us about your symptoms and health history.</span>
                </li>
                <li className="flex gap-3">
                  <div className="bg-green-100 p-2 rounded-full text-green-700 h-fit"><Calendar className="w-4 h-4" /></div>
                  <span><strong>2. Schedule:</strong> We will reply via WhatsApp to confirm a time for your Zoom call.</span>
                </li>
                <li className="flex gap-3">
                  <div className="bg-green-100 p-2 rounded-full text-green-700 h-fit"><User className="w-4 h-4" /></div>
                  <span><strong>3. Consultation:</strong> Speak directly with the doctor and get your prescription.</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-green-800 text-white p-6 rounded-2xl shadow-lg">
              <p className="font-serif italic text-lg opacity-90 mb-2">"Healing begins with understanding."</p>
              <p className="text-sm text-green-200">– Dr. Shehani</p>
            </div>
          </div>

          {/* RIGHT: The Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Patient Intake Form</h2>
              
              <div className="space-y-6">
                
                {/* Row 1: Name & Age */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                    <input 
                      required 
                      type="number" 
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                      placeholder="25"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                </div>

                {/* Row 2: Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                    <input 
                      required 
                      type="tel" 
                      className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                      placeholder="+94 7X XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                {/* Row 3: Symptoms */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Symptoms</label>
                  <textarea 
                    required 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                    placeholder="Describe what you are feeling (e.g., headaches, joint pain, digestion issues...)"
                    value={formData.symptoms}
                    onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                  />
                </div>

                 {/* Row 4: History */}
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medical History (Optional)</label>
                  <textarea 
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                    placeholder="Any past surgeries, allergies, or ongoing medications?"
                    value={formData.history}
                    onChange={(e) => setFormData({...formData, history: e.target.value})}
                  />
                </div>

                {/* Row 5: Preferred Time */}
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time for Call</label>
                   <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                      placeholder="e.g. Weekday evenings after 6 PM"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                    />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-green-700 text-white font-bold py-4 rounded-xl hover:bg-green-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Request Consultation
                </button>

                <p className="text-xs text-center text-gray-400 mt-4">
                  *By clicking Request, you will be redirected to WhatsApp to send these details securely to Dr. Shehani.
                </p>

              </div>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}