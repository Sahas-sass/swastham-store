"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, Stethoscope } from "lucide-react"; // Added Stethoscope icon
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="font-serif text-2xl font-bold text-gray-900 tracking-wide">
              SWASTHAM<span className="text-green-600">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-600 hover:text-green-700 font-medium transition">Home</Link>
            <Link href="/products" className="text-gray-600 hover:text-green-700 font-medium transition">Products</Link>
            <Link href="/yoga" className="text-gray-600 hover:text-green-700 font-medium transition">Yoga Classes</Link>
            <Link href="/about" className="text-gray-600 hover:text-green-700 font-medium transition">About Us</Link>
            
            {/* NEW CONSULTATION BUTTON */}
            <Link 
              href="/consultation" 
              className="bg-green-700 text-white px-5 py-2 rounded-full font-bold hover:bg-green-800 transition shadow-md flex items-center gap-2"
            >
              <Stethoscope className="w-4 h-4" /> Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-green-700 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
            <Link href="/" className="block px-3 py-2 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/products" className="block px-3 py-2 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>Products</Link>
            <Link href="/yoga" className="block px-3 py-2 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>Yoga Classes</Link>
            <Link href="/about" className="block px-3 py-2 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="/consultation" className="block px-3 py-2 text-green-700 font-bold bg-green-50 rounded-md" onClick={() => setIsOpen(false)}>Book Consultation</Link>
          </div>
        </div>
      )}
    </nav>
  );
}