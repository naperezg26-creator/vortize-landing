"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const faqs = [
  {
    q: "¿Qué tipo de empresas atienden?",
    a: "Trabajamos con pymes de cualquier industria en Latinoamérica. Nuestras soluciones se adaptan a tu operación — ya sea cobranza, ventas, soporte al cliente o toma de decisiones con datos.",
  },
  {
    q: "¿Necesito un equipo técnico para trabajar con ustedes?",
    a: "No. Nosotros nos encargamos de todo: diagnóstico, diseño, implementación e integración con tus herramientas. Tú solo nos cuentas cómo funciona tu negocio.",
  },
  {
    q: "¿Cuánto tarda una implementación?",
    a: "Tu primera solución puede estar operativa en menos de 7 días. Proyectos más complejos toman 2-4 semanas. El equipo de Vortize te acompaña en todo el proceso.",
  },
  {
    q: "¿Los agentes de voz suenan naturales?",
    a: "Sí. Usamos voces neurales de última generación, prácticamente indistinguibles de un humano. Elegimos tono, acento y personalidad según tu marca.",
  },
  {
    q: "¿Se integra con las herramientas que ya uso?",
    a: "Sí. Compatible con HubSpot, Salesforce, Pipedrive, Google Calendar, WhatsApp Business y más de 500 herramientas. Todo se conecta sin que cambies tu forma de trabajar.",
  },
  {
    q: "¿Qué pasa si el cliente quiere hablar con un humano?",
    a: "El agente detecta la solicitud y transfiere la llamada o el chat a tu equipo inmediatamente. Tú defines las reglas de escalada.",
  },
  {
    q: "¿Qué tipo de datos muestra el dashboard?",
    a: "Métricas de rendimiento, tasas de contacto, resolución, costos ahorrados y más. Todo en lenguaje de negocio con gráficas claras e insights automáticos para que tomes mejores decisiones.",
  },
  {
    q: "¿Puedo empezar con una sola solución?",
    a: "Por supuesto. Muchos clientes empiezan con agentes de voz y luego agregan chat o dashboards. Diseñamos un plan que crece contigo.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de la solución que necesites. La consulta de diagnóstico es gratuita — ahí definimos alcance y presupuesto sin compromiso.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-6 sm:px-12 lg:px-[120px] bg-[#06060f]">
      <AnimateOnScroll>
        <h2 className="font-[var(--font-syne)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-12">
          Preguntas frecuentes
        </h2>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1100px]">
        {faqs.map((faq, i) => (
          <AnimateOnScroll key={i} delay={i * 60}>
            <div className="rounded-xl border border-[#ffffff10] overflow-hidden hover:border-[#00C2D130] transition-colors">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between bg-[#0a0a18] px-5 py-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="font-[var(--font-syne)] text-[11px] font-bold text-[#00C2D130]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-[var(--font-syne)] text-[14px] font-bold text-white text-left">
                    {faq.q}
                  </span>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-[#00C2D1] transition-transform duration-300 shrink-0 ml-2 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  openIndex === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="font-[var(--font-space)] text-sm text-[#a0aabb] leading-relaxed px-5 py-4 border-t border-[#ffffff08]">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>

      {/* CTA bar */}
      <AnimateOnScroll>
        <div
          className="mt-12 flex flex-col sm:flex-row items-center gap-6 sm:justify-between rounded-2xl px-6 sm:px-10 py-7 max-w-[1100px]"
          style={{
            border: "1.5px solid #00C2D140",
            background: "linear-gradient(90deg, #0a0f1e, #001a22)",
            boxShadow: "0 0 24px #00C2D120",
          }}
        >
          <h3 className="font-[var(--font-syne)] text-lg sm:text-xl font-extrabold text-white text-center sm:text-left">
            ¿Tienes un caso específico? Hablemos.
          </h3>
          <div className="relative">
            <a
              href="https://wa.me/573000000000?text=Hola%2C%20quiero%20saber%20c%C3%B3mo%20Vortize%20puede%20ayudar%20a%20mi%20negocio"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex items-center gap-2 bg-[#25D366] text-white rounded-full px-6 py-3 font-[var(--font-space)] text-sm font-bold hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp
            </a>
            <div className="absolute inset-0 rounded-full border border-[#25D36650] animate-pulse-ring" />
            <div className="absolute inset-0 rounded-full border border-[#25D36630] animate-pulse-ring-delayed" />
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
