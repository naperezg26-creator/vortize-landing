"use client";

import AnimateOnScroll from "./AnimateOnScroll";

function Card({
  children,
  className = "",
  borderColor = "#ffffff10",
  bg,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  bg?: string;
  delay?: number;
}) {
  return (
    <AnimateOnScroll delay={delay}>
      <div
        className={`rounded-2xl p-7 h-full transition-all duration-300 hover:scale-[1.02] ${className}`}
        style={{
          border: `1px solid ${borderColor}`,
          background: bg || "#0a0a18",
          boxShadow: "none",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 24px ${borderColor}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {children}
      </div>
    </AnimateOnScroll>
  );
}

export default function BentoBenefits() {
  return (
    <section id="beneficios" className="py-20 px-6 sm:px-12 lg:px-[120px] bg-[#06060f]">
      <AnimateOnScroll>
        <h2 className="font-[var(--font-syne)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white max-w-[700px] mb-4">
          ¿Por qué implementar IA con Vortize?
        </h2>
        <p className="font-[var(--font-space)] text-base text-[#647080] max-w-[520px] mb-12">
          No vendemos software genérico. Diseñamos soluciones que se adaptan a tu operación.
        </p>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[1100px]">
        {/* ROI stat — tall */}
        <Card
          className="sm:row-span-2"
          borderColor="#00C2D140"
          bg="linear-gradient(135deg, #00C2D108, transparent 60%), #0a0a18"
          delay={0}
        >
          <span className="font-[var(--font-syne)] text-6xl lg:text-[80px] font-extrabold leading-[0.9] text-[#00C2D1] block mb-4">
            3.2x
          </span>
          <p className="font-[var(--font-space)] text-base text-[#ffffffcc] leading-relaxed mb-4">
            ROI promedio en los primeros 6 meses
          </p>
          <p className="font-[var(--font-space)] text-sm text-[#647080]">
            Nuestros clientes recuperan la inversión antes del tercer mes y siguen escalando
          </p>
        </Card>

        {/* A tu medida */}
        <Card borderColor="#ffffff12" bg="linear-gradient(180deg, #0D1830, #0a0a18)" delay={100}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mb-4">
            <circle cx="14" cy="14" r="11" stroke="#00C2D1" strokeWidth="1.5" opacity="0.4" />
            <circle cx="14" cy="14" r="2" fill="#00C2D1" />
            <line x1="14" y1="14" x2="14" y2="7" stroke="#00C2D1" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="14" y1="14" x2="19" y2="14" stroke="#7DF9FF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          </svg>
          <h3 className="font-[var(--font-syne)] text-lg font-bold text-white">A tu medida</h3>
          <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed mt-2">
            No es una solución genérica. Analizamos tu operación y diseñamos lo que realmente necesitas.
          </p>
        </Card>

        {/* Sin equipo técnico */}
        <Card borderColor="#7DF9FF15" bg="radial-gradient(ellipse at center, #7DF9FF08, transparent), #0a0a18" delay={200}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mb-4">
            <circle cx="14" cy="14" r="4" fill="#7DF9FF" />
            <circle cx="14" cy="14" r="8" stroke="#7DF9FF" strokeWidth="1.5" opacity="0.5" />
            <circle cx="14" cy="14" r="12" stroke="#7DF9FF" strokeWidth="1" opacity="0.25" />
          </svg>
          <h3 className="font-[var(--font-syne)] text-lg font-bold text-white">Sin equipo técnico</h3>
          <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed mt-2">
            Nosotros nos encargamos de todo: diseño, implementación, integración y soporte continuo.
          </p>
        </Card>

        {/* Resultados rápidos */}
        <Card borderColor="#F5A62320" bg="linear-gradient(135deg, #1A160A, #0a0a18)" delay={300}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mb-4">
            <path d="M15 3L6 16h6l-1 9 9-13h-6l1-9z" fill="#F5A623" opacity="0.8" />
          </svg>
          <h3 className="font-[var(--font-syne)] text-lg font-bold text-white">Resultados rápidos</h3>
          <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed mt-2">
            Tu primera solución operativa en 7 días. Ves impacto desde la primera semana.
          </p>
        </Card>

        {/* Datos claros */}
        <Card borderColor="#00C48C20" bg="radial-gradient(ellipse at center, #00C48C06, transparent), #0a0a18" delay={400}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mb-4">
            <rect x="4" y="16" width="4" height="8" rx="1" fill="#00C48C" opacity="0.4" />
            <rect x="10" y="10" width="4" height="14" rx="1" fill="#00C48C" opacity="0.7" />
            <rect x="16" y="6" width="4" height="18" rx="1" fill="#00C48C" />
            <rect x="22" y="12" width="4" height="12" rx="1" fill="#00C48C" opacity="0.5" />
          </svg>
          <h3 className="font-[var(--font-syne)] text-lg font-bold text-white">Todo medible</h3>
          <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed mt-2">
            Cada implementación incluye métricas de impacto. Sabes exactamente qué retorno genera.
          </p>
        </Card>

        {/* Acompañamiento — wide */}
        <Card className="sm:col-span-2" borderColor="#ffffff10" bg="#0a0a18" delay={500}>
          <div className="flex items-start gap-5">
            <svg width="32" height="32" viewBox="0 0 28 28" fill="none" className="shrink-0 mt-1">
              <circle cx="8" cy="14" r="4" stroke="#00C48C" strokeWidth="1.5" />
              <circle cx="20" cy="14" r="4" stroke="#7DF9FF" strokeWidth="1.5" />
              <circle cx="14" cy="7" r="4" stroke="#00C2D1" strokeWidth="1.5" />
              <line x1="11" y1="9" x2="17" y2="12" stroke="#ffffff15" strokeWidth="1" />
              <line x1="11" y1="12" x2="17" y2="9" stroke="#ffffff15" strokeWidth="1" />
            </svg>
            <div>
              <h3 className="font-[var(--font-syne)] text-lg font-bold text-white">Acompañamiento continuo</h3>
              <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed mt-2">
                No te dejamos solo después de implementar. Optimizamos, ajustamos y escalamos contigo a medida que tu negocio crece.
              </p>
            </div>
          </div>
        </Card>

        {/* +50 pymes */}
        <Card borderColor="#7DF9FF25" bg="linear-gradient(135deg, #060E18, #0a0a18)" delay={600}>
          <span className="font-[var(--font-syne)] text-5xl lg:text-[64px] font-extrabold leading-[0.9] text-[#7DF9FF] block mb-3">
            +50
          </span>
          <p className="font-[var(--font-space)] text-base text-[#ffffffbb] leading-relaxed">
            Pymes ya transforman sus procesos con nosotros
          </p>
        </Card>
      </div>
    </section>
  );
}
