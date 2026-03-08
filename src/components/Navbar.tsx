"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const links = ["Demostración", "Beneficios", "Cómo funciona", "Agentes", "FAQ"];
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative bg-[#F5F0E8]">
      <div className="flex items-center justify-between px-6 sm:px-12 h-[72px]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#00C2D1]" />
          <span className="font-[var(--font-jakarta)] text-lg font-bold text-[#0A0E1A] tracking-tight">
            VORTIZE
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              className="font-[var(--font-inter)] text-sm text-[#647080] hover:text-[#0A0E1A] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="font-[var(--font-inter)] text-sm font-semibold text-[#0A0E1A] bg-[#00C2D1] rounded-lg px-5 py-2.5 hover:bg-[#00b0be] transition-colors">
            Login
          </button>
          <button
            className="md:hidden text-[#0A0E1A]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 bg-[#F5F0E8] border-t border-[#DDD8D0] px-6 py-4 space-y-3 z-50">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setOpen(false)}
              className="block font-[var(--font-inter)] text-sm text-[#647080] hover:text-[#0A0E1A] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
