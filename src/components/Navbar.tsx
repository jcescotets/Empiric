"use client";

import Link from "next/link";
import { useState } from "react";
import { BarChart3, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-empiric-600" />
              <span className="text-xl font-bold gradient-text">Empiric</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-slate-600 hover:text-empiric-600 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/dashboard"
              className="text-slate-600 hover:text-empiric-600 transition-colors font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/analysis"
              className="text-slate-600 hover:text-empiric-600 transition-colors font-medium"
            >
              Análisis
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-empiric-600 text-white rounded-lg hover:bg-empiric-700 transition-colors font-medium"
            >
              Comenzar
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-card border-t border-slate-200/50">
          <div className="px-4 py-3 space-y-2">
            <Link href="/" className="block py-2 text-slate-600 hover:text-empiric-600" onClick={() => setIsOpen(false)}>Inicio</Link>
            <Link href="/dashboard" className="block py-2 text-slate-600 hover:text-empiric-600" onClick={() => setIsOpen(false)}>Dashboard</Link>
            <Link href="/analysis" className="block py-2 text-slate-600 hover:text-empiric-600" onClick={() => setIsOpen(false)}>Análisis</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
