"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    q: "¿Suena natural el agente?",
    a: "Sí. Usamos voces neurales de última generación que son prácticamente indistinguibles de un humano. Puedes elegir tono, acento y personalidad.",
  },
  {
    q: "¿Se integra con mi CRM?",
    a: "Sí. Compatible con HubSpot, Salesforce, Pipedrive y más de 500 herramientas. Cada llamada se registra automáticamente.",
  },
  {
    q: "¿Cuánto tarda el onboarding?",
    a: "Tu primer agente puede estar operativo en menos de 7 días. El equipo de Vortize te acompaña en todo el proceso de configuración.",
  },
  {
    q: "¿Qué pasa si el cliente quiere hablar con un humano?",
    a: "El agente detecta la solicitud y transfiere la llamada a tu equipo inmediatamente. Tú defines las reglas de escalada.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. Vortize está diseñado para dueños de negocio. Todo se configura en lenguaje natural, sin código y sin ayuda técnica.",
  },
  {
    q: "¿En qué idiomas habla el agente?",
    a: "Español latinoamericano es el principal. También disponible en inglés, portugués y español neutro según el plan contratado.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="flex flex-col gap-10 px-6 sm:px-12 lg:px-[120px] py-20 bg-[#0A0E1A]">
      <h2 className="font-[var(--font-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
        Preguntas frecuentes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#00C2D125] overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between bg-[#1A2030] px-6 py-[18px] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="font-[var(--font-jakarta)] text-[11px] font-bold text-[#00C2D140]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-[var(--font-jakarta)] text-[15px] font-bold text-white text-left">
                  {faq.q}
                </span>
              </div>
              <ChevronDown
                size={16}
                className={`text-[#00C2D1] transition-transform shrink-0 ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === i ? "max-h-40 py-4 px-6" : "max-h-0"
              }`}
            >
              <p className="font-[var(--font-inter)] text-sm text-[#647080] leading-relaxed">
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA bar */}
      <div
        className="flex flex-col sm:flex-row items-center gap-6 sm:justify-between rounded-[20px] px-6 sm:px-10 py-7 border-[1.5px] border-[#00C2D150]"
        style={{
          background:
            "linear-gradient(90deg, #0D1828, #001E26), radial-gradient(ellipse at center, #00C2D110, transparent)",
          boxShadow: "0 0 24px #00C2D130",
        }}
      >
        <h3 className="font-[var(--font-jakarta)] text-lg sm:text-[22px] font-extrabold text-white text-center sm:text-left">
          ¿Aún tienes dudas? Hablemos.
        </h3>
        <div className="relative">
          <button className="relative z-10 flex items-center gap-2 bg-[#25D366] text-white rounded-full px-[26px] py-[13px] font-[var(--font-inter)] text-sm font-bold hover:bg-[#20bd5a] transition-colors">
            <MessageCircle size={18} />
            Hablar por WhatsApp
          </button>
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full border border-[#25D36650] animate-pulse-ring" />
          <div className="absolute inset-0 rounded-full border border-[#25D36630] animate-pulse-ring-delayed" />
        </div>
      </div>
    </section>
  );
}
