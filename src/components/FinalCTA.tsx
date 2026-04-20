"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

function AnimatedUnderline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="relative inline-block animate-underline">
      {children}
    </span>
  );
}

export default function FinalCTA() {
  return (
    <section
      id="contacto"
      className="py-16 lg:py-24 px-6 sm:px-12 lg:px-[120px] relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, #00C2D108, transparent)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <AnimateOnScroll>
          <div className="flex items-center rounded-full border-[1.5px] border-[#00C2D1] px-4 py-1.5"
            style={{ background: "#00C2D110" }}>
            <span className="font-[var(--font-space)] text-xs font-semibold text-[#00C2D1]">
              Consulta de diagnóstico gratuita
            </span>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <h2 className="font-[var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-white text-center max-w-[800px]">
            Tu negocio puede más con{" "}
            <AnimatedUnderline>la IA correcta</AnimatedUnderline>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <p className="font-[var(--font-space)] text-base sm:text-lg text-[#647080] text-center max-w-[500px]">
            Cuéntanos tu caso. Te mostramos cómo la IA puede transformar tu operación — sin compromiso.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <a
              href="https://wa.me/573000000000?text=Hola%2C%20quiero%20agendar%20una%20consulta%20de%20diagn%C3%B3stico%20con%20Vortize"
              target="_blank"
              rel="noopener noreferrer"
              className="font-[var(--font-space)] text-base font-bold text-[#06060f] bg-[#00C2D1] rounded-xl px-8 py-4 hover:bg-[#00b0be] transition-colors text-center"
            >
              Agendar consulta gratuita
            </a>
            <a
              href="https://wa.me/573000000000?text=Hola%2C%20quiero%20info%20de%20Vortize"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-[var(--font-space)] text-base font-bold text-white bg-[#25D366] rounded-xl px-8 py-4 hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
