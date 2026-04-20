"use client";

import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const VoiceIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-3">
    <circle cx="14" cy="14" r="4" fill="#00C2D1" />
    <circle cx="14" cy="14" r="8" stroke="#00C2D1" strokeWidth="1.5" opacity="0.5" fill="none" />
    <circle cx="14" cy="14" r="12" stroke="#00C2D1" strokeWidth="1.5" opacity="0.25" fill="none" />
  </svg>
);

const ChatIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-3">
    <rect x="6" y="8" width="16" height="3" rx="1.5" fill="#7DF9FF" fillOpacity="1" />
    <rect x="6" y="13" width="12" height="3" rx="1.5" fill="#7DF9FF" fillOpacity="0.65" />
    <rect x="6" y="18" width="8" height="3" rx="1.5" fill="#7DF9FF" fillOpacity="0.35" />
  </svg>
);

const DashboardIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-3">
    <rect x="4" y="16" width="4" height="8" rx="1" fill="#00C48C" fillOpacity="0.6" />
    <rect x="10" y="10" width="4" height="14" rx="1" fill="#00C48C" fillOpacity="0.75" />
    <rect x="16" y="6" width="4" height="18" rx="1" fill="#00C48C" fillOpacity="0.9" />
    <rect x="22" y="12" width="4" height="12" rx="1" fill="#00C48C" fillOpacity="0.7" />
  </svg>
);

const VoiceVisual = () => (
  <div className="bg-[#06060f] rounded-xl p-6 h-full">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-full bg-[#00C2D120] border border-[#00C2D140] flex items-center justify-center text-[#00C2D1] font-bold text-sm">
        V
      </div>
      <div>
        <div className="font-bold text-white text-sm" style={{ fontFamily: "var(--font-syne)" }}>
          Valentina · Agente IA
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <span className="text-xs text-green-400" style={{ fontFamily: "var(--font-space)" }}>
            Llamando...
          </span>
        </div>
      </div>
    </div>

    <div className="flex items-end justify-center gap-1.5 h-16 mb-6">
      {[20, 35, 50, 28, 60, 42, 55, 30, 45, 38].map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full animate-audio-bar"
          style={{
            height: `${h}px`,
            backgroundColor: i % 2 === 0 ? "#00C2D1" : "#7DF9FF",
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>

    <div className="flex justify-center mb-4">
      <button className="flex items-center gap-2 bg-[#00C2D1] text-[#06060f] rounded-full px-6 py-3 font-bold text-sm" style={{ fontFamily: "var(--font-space)" }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polygon points="4,2 14,8 4,14" fill="#06060f" />
        </svg>
        Reproducir demo
      </button>
    </div>

    <p className="text-xs text-[#647080] text-center" style={{ fontFamily: "var(--font-space)" }}>
      2:34 min · Agente de Ventas · Llamada saliente
    </p>
  </div>
);

const ChatVisual = () => (
  <div className="bg-[#06060f] rounded-xl p-6 h-full">
    <div className="bg-green-700 rounded-t-lg px-4 py-2 mb-4">
      <span className="text-white text-xs font-bold" style={{ fontFamily: "var(--font-space)" }}>
        WhatsApp Business
      </span>
    </div>

    <div className="flex flex-col gap-2">
      <div className="self-start bg-[#ffffff08] rounded-lg px-3 py-2 max-w-[80%]">
        <p className="text-white text-xs" style={{ fontFamily: "var(--font-space)" }}>
          Hola, tengo una consulta sobre mi pedido
        </p>
      </div>

      <div className="self-end bg-[#7DF9FF10] border border-[#7DF9FF20] rounded-lg px-3 py-2 max-w-[85%]">
        <p className="text-[#a0aabb] text-xs" style={{ fontFamily: "var(--font-space)" }}>
          Claro, puedo ayudarte. Tu pedido #4521 está en camino, llega mañana entre 2–4pm.
        </p>
      </div>

      <div className="self-start bg-[#ffffff08] rounded-lg px-3 py-2 max-w-[80%]">
        <p className="text-white text-xs" style={{ fontFamily: "var(--font-space)" }}>
          Perfecto, gracias
        </p>
      </div>

      <div className="self-end bg-[#7DF9FF10] border border-[#7DF9FF20] rounded-lg px-3 py-2 max-w-[85%]">
        <p className="text-[#a0aabb] text-xs" style={{ fontFamily: "var(--font-space)" }}>
          Si necesitas algo más, aquí estoy 24/7
        </p>
      </div>

      <div className="self-end flex gap-1 px-3 py-2">
        {[0, 0.2, 0.4].map((delay, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#7DF9FF]"
            style={{ animation: "pulse 1.2s ease-in-out infinite", animationDelay: `${delay}s`, opacity: 0.6 }}
          />
        ))}
      </div>
    </div>
  </div>
);

const DashboardVisual = () => (
  <div className="bg-[#06060f] rounded-xl p-6 h-full">
    <div className="flex gap-3 mb-6">
      <div className="flex-1 bg-[#00C48C10] border border-[#00C48C30] rounded-xl p-4">
        <p className="text-[#647080] text-[10px] mb-1" style={{ fontFamily: "var(--font-space)" }}>
          Tasa contacto
        </p>
        <p className="text-[#00C48C] text-2xl font-bold" style={{ fontFamily: "var(--font-syne)" }}>
          78%
        </p>
      </div>
      <div className="flex-1 bg-[#00C2D110] border border-[#00C2D130] rounded-xl p-4">
        <p className="text-[#647080] text-[10px] mb-1" style={{ fontFamily: "var(--font-space)" }}>
          Llamadas hoy
        </p>
        <p className="text-[#00C2D1] text-2xl font-bold" style={{ fontFamily: "var(--font-syne)" }}>
          342
        </p>
      </div>
    </div>

    <div className="flex items-end gap-1.5 h-20 mb-4">
      {[0.4, 0.65, 0.85, 0.5, 0.9, 0.7, 0.55, 0.8].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t animate-audio-bar"
          style={{
            height: `${h * 100}%`,
            backgroundColor: `rgba(0, 196, 140, ${0.4 + h * 0.5})`,
            animationDelay: `${i * 0.2}s`,
            animationDuration: "2s",
            transformOrigin: "bottom",
          }}
        />
      ))}
    </div>

    <p className="text-[10px] text-[#647080]" style={{ fontFamily: "var(--font-space)" }}>
      Actualizado hace 3 min
    </p>
  </div>
);

const tabs = [
  {
    id: "voice",
    name: "Agentes de Voz",
    tagline: "Llamadas automatizadas",
    icon: <VoiceIcon />,
    dotColor: "#00C2D1",
    title: "Automatiza llamadas de cobranza, ventas y soporte",
    features: [
      "Llamadas salientes y entrantes 24/7",
      "Voz natural personalizada para tu marca",
      "Agenda, cobra, vende y escala a humano",
      "Se integra con tu CRM y herramientas",
      "Reportes de cada llamada en tiempo real",
    ],
    cta: "Consultar sobre agentes de voz →",
    visual: <VoiceVisual />,
  },
  {
    id: "chat",
    name: "Agentes de Chat",
    tagline: "Mensajería inteligente",
    icon: <ChatIcon />,
    dotColor: "#7DF9FF",
    title: "Atiende clientes en WhatsApp, web y redes sin parar",
    features: [
      "WhatsApp, web chat, Instagram y más",
      "Respuestas naturales e inmediatas",
      "Deriva a tu equipo cuando es necesario",
      "Califica leads mientras conversa",
      "Conectado a tu CRM y sistemas",
    ],
    cta: "Consultar sobre agentes de chat →",
    visual: <ChatVisual />,
  },
  {
    id: "dashboard",
    name: "Dashboards IA",
    tagline: "Datos para decidir",
    icon: <DashboardIcon />,
    dotColor: "#00C48C",
    title: "Toma decisiones con datos que entiendas",
    features: [
      "Métricas claras, sin jerga técnica",
      "Cruza datos de todas tus fuentes",
      "Alertas automáticas de lo importante",
      "Exporta reportes con un click",
      "Insights de IA para tu próximo paso",
    ],
    cta: "Consultar sobre dashboards →",
    visual: <DashboardVisual />,
  },
];

export default function ServicesTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = tabs[activeIndex];

  return (
    <section id="casos" className="py-20 px-6 sm:px-12 lg:px-[120px] bg-[#06060f]">
      <AnimateOnScroll>
        <h2
          className="font-[var(--font-syne)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-4"
        >
          Soluciones que implementamos
        </h2>
        <p
          className="font-[var(--font-space)] text-base text-[#647080] text-center mb-12"
        >
          Cada negocio es diferente. Diseñamos la solución de IA que tu operación necesita.
        </p>
      </AnimateOnScroll>

      {/* Tabs row */}
      <div className="grid grid-cols-3 gap-3 max-w-[800px] mx-auto mb-10">
        {tabs.map((tab, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveIndex(i)}
              className={`rounded-xl p-5 text-center transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[#00C2D108] border border-[#00C2D140] animate-tab-glow"
                  : "bg-[#ffffff04] border border-[#ffffff08] hover:border-[#ffffff15]"
              }`}
            >
              {tab.icon}
              <div
                className="text-sm font-bold font-[var(--font-syne)]"
                style={{
                  color: isActive ? "#ffffff" : "#647080",
                }}
              >
                {tab.name}
              </div>
              <div
                className="text-[11px] mt-1 font-[var(--font-space)]"
                style={{
                  color: isActive ? "#a0aabb" : "#647080",
                }}
              >
                {tab.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded content area */}
      <div
        className="max-w-[1000px] mx-auto rounded-2xl border border-[#ffffff10] bg-[#0a0a18] p-6 lg:p-10 transition-opacity duration-200"
        style={{ opacity: 1 }}
      >
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: visual */}
          <div className="flex-1">{active.visual}</div>

          {/* Right: features */}
          <div className="flex-1 lg:max-w-[360px]">
            <h3
              className="text-lg font-bold text-white mb-4 font-[var(--font-syne)]"
            >
              {active.title}
            </h3>

            <ul className="flex flex-col gap-3">
              {active.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: active.dotColor }}
                  />
                  <span
                    className="text-sm text-[#a0aabb] font-[var(--font-space)]"
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="text-sm font-bold text-[#00C2D1] hover:text-[#7DF9FF] mt-6 inline-block transition-colors duration-200 font-[var(--font-space)]"
            >
              {active.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
