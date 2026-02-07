
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Mountain, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("EN");

  const languages = [
    { code: "EN", name: "English", dir: "ltr" },
    { code: "עב", name: "עברית", dir: "rtl" },
    { code: "РУ", name: "Русский", dir: "ltr" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        :root {
          --midnight-blue: #0a1628;
          --deep-blue: #1e3a5f;
          --electric-cyan: #00d4ff;
          --warm-amber: #f59e0b;
          --snow-white: #ffffff;
          --soft-gray: #f8fafc;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="relative">
                <Mountain className="w-8 h-8 text-blue-600 group-hover:text-cyan-500 transition-colors duration-300" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Ski Voyage</h1>
                <p className="text-xs text-gray-500 -mt-1">Winter 2026</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#lessons" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Lessons
              </a>
              <a href="#trips" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Trips
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Pricing
              </a>
              <a href="#family" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Family
              </a>
              
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Globe className="w-4 h-4" />
                    {currentLanguage}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setCurrentLanguage(lang.code)}
                      className={currentLanguage === lang.code ? "bg-blue-50" : ""}
                    >
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 shadow-lg shadow-blue-500/30">
                Join Waitlist
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-6 border-t border-gray-100 animate-fade-in">
              <div className="flex flex-col gap-4">
                <a
                  href="#lessons"
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Lessons
                </a>
                <a
                  href="#trips"
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Trips
                </a>
                <a
                  href="#pricing"
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a
                  href="#family"
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Family
                </a>
                
                <div className="px-4 py-2 border-t border-gray-100 mt-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-2 w-full">
                        <Globe className="w-4 h-4" />
                        {currentLanguage}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      {languages.map((lang) => (
                        <DropdownMenuItem
                          key={lang.code}
                          onClick={() => {
                            setCurrentLanguage(lang.code);
                            setMobileMenuOpen(false);
                          }}
                          className={currentLanguage === lang.code ? "bg-blue-50" : ""}
                        >
                          {lang.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="px-4">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/30">
                    Join Waitlist
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Mountain className="w-10 h-10 text-cyan-400" />
                <div>
                  <h3 className="text-2xl font-bold">Ski Voyage</h3>
                  <p className="text-sm text-gray-400">Winter 2026</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                A multicultural ski club connecting English, Hebrew, and Russian-speaking ski enthusiasts 
                from Montreal. Learn, improve, and explore together.
              </p>
              <div className="flex gap-4">
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  Contact Us
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
              <div className="flex flex-col gap-3">
                <a href="#lessons" className="text-gray-300 hover:text-cyan-400 transition-colors">
                  Lessons
                </a>
                <a href="#trips" className="text-gray-300 hover:text-cyan-400 transition-colors">
                  Ski Trips
                </a>
                <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors">
                  Pricing
                </a>
                <a href="#family" className="text-gray-300 hover:text-cyan-400 transition-colors">
                  Family Programs
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Contact</h4>
              <div className="flex flex-col gap-3 text-gray-300">
                <p>Montreal, Quebec</p>
                <a href="https://www.skivoyage.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  www.skivoyage.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Ski Voyage. All rights reserved. Built with passion for the mountains.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
