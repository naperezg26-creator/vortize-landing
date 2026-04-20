"use client";

import { useEffect, useRef, useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    num: "01",
    title: "Diagnóstico gratuito",
    desc: "Analizamos tu operación, identificamos oportunidades y diseñamos una estrategia de IA a la medida de tu negocio.",
  },
  {
    num: "02",
    title: "Implementación guiada",
    desc: "Nuestro equipo configura, integra y ajusta la solución. Tú no necesitas saber de tecnología — nosotros nos encargamos.",
  },
  {
    num: "03",
    title: "Resultados medibles",
    desc: "Monitoreo continuo, optimización y soporte. Ves el impacto desde la primera semana con métricas claras.",
    highlighted: true,
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(-1);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepsRef.current.forEach((el, i) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep((prev) => Math.max(prev, i));
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="py-20 px-6 sm:px-12 lg:px-[120px] bg-[#06060f]">
      <AnimateOnScroll>
        <h2 className="font-[var(--font-syne)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center max-w-[700px] mx-auto mb-4">
          Así trabajamos contigo
        </h2>
        <p className="font-[var(--font-space)] text-base text-[#647080] text-center max-w-[500px] mx-auto mb-16">
          Un proceso claro, sin sorpresas, con resultados desde el primer mes.
        </p>
      </AnimateOnScroll>

      <div className="max-w-[700px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => { stepsRef.current[i] = el; }}
              className="relative"
            >
              <div
                className={`rounded-2xl p-6 h-full transition-all duration-500 ${
                  step.highlighted && i <= activeStep
                    ? "border border-[#00C2D140]"
                    : "border border-[#ffffff10]"
                }`}
                style={{
                  opacity: i <= activeStep ? 1 : 0.25,
                  background: step.highlighted && i <= activeStep
                    ? "radial-gradient(ellipse at center, #00C2D108, transparent), #0a0a18"
                    : "#0a0a18",
                  boxShadow: step.highlighted && i <= activeStep
                    ? "0 0 24px #00C2D115"
                    : "none",
                }}
              >
                {/* Number */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-500"
                  style={{
                    background: i <= activeStep
                      ? step.highlighted ? "#00C2D1" : "#00C2D120"
                      : "#ffffff08",
                    border: `1px solid ${i <= activeStep ? "#00C2D160" : "#ffffff10"}`,
                    boxShadow: i <= activeStep ? "0 0 16px #00C2D130" : "none",
                  }}
                >
                  <span
                    className="font-[var(--font-syne)] text-xs font-bold transition-colors duration-500"
                    style={{
                      color: step.highlighted && i <= activeStep ? "#06060f" : i <= activeStep ? "#00C2D1" : "#ffffff25",
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                {step.highlighted && i <= activeStep && (
                  <div className="flex items-center gap-1.5 bg-[#00C2D1] rounded-full px-3 py-1 w-fit mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#06060f]" />
                    <span className="font-[var(--font-space)] text-[10px] font-bold text-[#06060f]">
                      Resultado garantizado
                    </span>
                  </div>
                )}

                <h3 className="font-[var(--font-syne)] text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="font-[var(--font-space)] text-sm text-[#a0aabb] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connector line (desktop only, not on last) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-1/2 -right-3 w-6 h-[2px] transition-all duration-500"
                  style={{
                    background: i < activeStep
                      ? "linear-gradient(90deg, #00C2D1, #00C2D140)"
                      : "#ffffff10",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
