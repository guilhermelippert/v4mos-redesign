"use client";

import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  const links = [
    { label: "Plataforma", href: "#plataforma" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Planos", href: "#planos" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-2xl" : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-v4red flex items-center justify-center font-display font-black text-lg text-bone group-hover:rotate-12 transition-transform duration-500">
                V4
              </div>
              <div className="absolute inset-0 rounded-lg bg-v4red blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              V4mos
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-light hover:text-bone transition-colors group"
              >
                {l.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-v4red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:inline-flex text-sm font-medium text-slate-light hover:text-bone transition-colors px-4 py-2">
              Entrar
            </button>
            <button className="btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2">
              Comprar agora
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
