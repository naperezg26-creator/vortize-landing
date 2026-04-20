"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Soluciones", href: "#casos" },
  { label: "Por qué Vortize", href: "#beneficios" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGlass, setIsGlass] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsGlass(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isGlass
          ? "backdrop-blur-xl bg-[#06060f]/80 border-b border-white/5"
          : "bg-[#06060f]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-sm bg-[#00C2D1]" />
            <span
              className="text-white text-lg font-bold tracking-widest"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              VORTIZE
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{
                    fontFamily: "var(--font-space)",
                    color: "#647080",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://app.vortize.com/login"
              className="inline-block px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:text-white border border-[#ffffff15] hover:border-[#ffffff30]"
              style={{
                fontFamily: "var(--font-space)",
                color: "#a0aabb",
              }}
            >
              Login
            </a>
            <a
              href="#contacto"
              className="inline-block px-5 py-2 rounded-lg text-sm font-bold transition-opacity duration-200 hover:opacity-90"
              style={{
                fontFamily: "var(--font-space)",
                backgroundColor: "#00C2D1",
                color: "#06060f",
              }}
            >
              Agendar consulta
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#06060f]/95 backdrop-blur-xl border-t border-white/5 px-6 pb-6 pt-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{
                fontFamily: "var(--font-space)",
                color: "#647080",
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://app.vortize.com/login"
            className="inline-block text-center mt-2 px-5 py-2 rounded-lg text-sm font-semibold border border-[#ffffff15] transition-colors duration-200 hover:text-white"
            style={{
              fontFamily: "var(--font-space)",
              color: "#a0aabb",
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Login
          </a>
          <a
            href="#contacto"
            className="inline-block text-center px-5 py-2 rounded-lg text-sm font-bold transition-opacity duration-200 hover:opacity-90"
            style={{
              fontFamily: "var(--font-space)",
              backgroundColor: "#00C2D1",
              color: "#06060f",
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Agendar consulta
          </a>
        </div>
      </div>
    </nav>
  );
}
