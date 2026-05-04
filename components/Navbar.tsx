"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-0 w-full z-50 bg-black text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4 sm:p-6">
        <h1 className="font-bold text-lg sm:text-xl">TRI CLUB</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-6">
          <Link href="/" className="hover:text-gray-400">Strona główna</Link>
          <Link href="#events" className="hover:text-gray-400">Wydarzenia</Link>
          <Link href="#offer" className="hover:text-gray-400">Oferta</Link>
          <Link href="#coach" className="hover:text-gray-400">Trener</Link>
          <Link href="#contact" className="hover:text-gray-400">Kontakt</Link>
        </div>

        {/* Hamburger */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setOpen(!open)}
            className="text-white hover:text-gray-400 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-7 h-7"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`
          fixed inset-0 bg-black/95 backdrop-blur-md
          flex flex-col items-center justify-center
          transition-all duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      >
        <div className="flex flex-col items-center gap-8 text-2xl font-semibold">
          
          {[
            { href: "/", label: "Strona główna" },
            { href: "#events", label: "Wydarzenia" },
            { href: "#offer", label: "Oferta" },
            { href: "#coach", label: "Trener" },
            { href: "#contact", label: "Kontakt" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`
                transform transition duration-300
                hover:text-orange-400
                ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}
              `}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {item.label}
            </Link>
          ))}

        </div>
      </div>
    </nav>
  );
}