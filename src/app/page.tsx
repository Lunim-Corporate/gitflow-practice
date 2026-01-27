"use client";

import { useState } from "react";
import { FashionItem } from "@/components/FashionItem";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "New", href: "#new" },
    { name: "Clothing", href: "#clothing" },
    { name: "Accessories", href: "#accessories" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
          <div className="text-3xl font-black tracking-tight text-black">QVA</div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 font-medium text-base tracking-wide hover:text-black transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-black"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <span className={`block w-6 h-0.5 bg-black transition-transform duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-black transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-6 h-0.5 bg-black transition-transform duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 py-4">
            <div className="px-6 flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 font-medium text-base tracking-wide hover:text-black transition-colors duration-200 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section 
          className="min-h-screen flex items-center justify-center relative pt-20" 
          style={{
            backgroundImage: 'url(/assets/hero-pattern.svg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tight text-black mb-4">
              Become a member by creating an account.
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-normal mb-12 max-w-2xl mx-auto">
              Enjoy prizes and rewards on each purchase.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform duration-200">
                Create account
              </button>
              <button className="bg-white text-black border-2 border-black px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors duration-200">
                Member
              </button>
            </div>
            
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Discover exclusive collections crafted from premium materials. Experience fashion that balances bold contrast with timeless elegance.
            </p>
          </div>
        </section>

        {/* Collection Section */}
        <section className="min-h-screen bg-black flex items-center justify-center py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-base uppercase tracking-[0.5em] text-white text-opacity-60 font-normal mb-2">
              2022 collection Inspired by Contrast
            </p>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-white mt-2 mb-16">
              BLACK & WHITE
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <FashionItem key={item} id={item} />
              ))}
            </div>
          </div>
        </section>





      </main>
    </div>
  );
}
