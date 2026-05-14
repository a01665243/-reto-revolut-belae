"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Sobre Revolut", href: "#sobre-revolut" },
  { label: "Estructura", href: "#estructura" },
  { label: "Frentes", href: "#frentes" },
  { label: "Premios", href: "#premios" },
  { label: "Fechas", href: "#fechas" },
  { label: "Registro", href: "#registro" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(0,0,0,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 flex-shrink-0">
            <Image src="/logos/logo-revolut.png" alt="Revolut" width={100} height={28} className="h-7 w-auto object-contain" />
            <span className="text-white/40 font-light text-lg">×</span>
            <Image src="/logos/logo-belae.png" alt="BeLAE" width={60} height={28} className="h-7 w-auto object-contain" />
          </a>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-white/60 hover:text-white transition-colors duration-200 font-medium"
              >
                {n.label}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#registro"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0666EB] text-white text-sm font-bold hover:bg-[#0452c2] hover:scale-105 transition-all duration-200"
            >
              Regístrate
            </a>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setOpen(!open)}
              aria-label="Menú"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black border-b border-white/10 px-6 py-6 flex flex-col gap-4"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white text-base font-medium transition-colors"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#registro"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0666EB] text-white text-sm font-bold"
            >
              Regístrate ahora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
