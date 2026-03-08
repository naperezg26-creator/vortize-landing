import { Moon, Database, Zap, Mic } from "lucide-react";

export default function BentoBenefits() {
  return (
    <section id="beneficios" className="flex flex-col gap-10 px-6 sm:px-12 lg:px-[120px] py-20 bg-[#0A0E1A]">
      <h2 className="font-[var(--font-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white max-w-[800px]">
        Responde en segundos. Escala sin límites. Mide todo.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          {/* 78% stat card */}
          <div
            className="rounded-2xl border border-[#00C2D150] p-7 space-y-4"
            style={{
              background: "linear-gradient(135deg, #00C2D108, transparent), #0A0E1A",
            }}
          >
            <span className="font-[var(--font-jakarta)] text-6xl lg:text-[96px] font-extrabold leading-[0.9] text-[#00C2D1]">
              78%
            </span>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Tasa de contacto por llamada IA vs 3% por email
            </p>
            {/* Bars */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-[var(--font-inter)] text-[11px] font-medium text-[#647080] w-20">
                  Email
                </span>
                <div className="h-2 w-5 bg-[#647080] rounded-full" />
                <span className="font-[var(--font-inter)] text-[11px] font-semibold text-[#647080]">
                  3%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-[var(--font-inter)] text-[11px] font-semibold text-[#00C2D1] w-20">
                  Llamada IA
                </span>
                <div
                  className="h-2 w-[220px] rounded-full"
                  style={{ background: "linear-gradient(90deg, #00C2D1, #7DF9FF)" }}
                />
                <span className="font-[var(--font-inter)] text-[11px] font-bold text-[#00C2D1]">
                  78%
                </span>
              </div>
            </div>
          </div>

          {/* Sin horarios */}
          <div
            className="rounded-2xl border border-[#FFFFFF12] p-6 space-y-3"
            style={{
              background: "linear-gradient(180deg, #0D1830, #0A0E1A)",
            }}
          >
            <Moon size={26} className="text-[#00C2D1]" style={{ filter: "drop-shadow(0 0 10px #00C2D199)" }} />
            <h3 className="font-[var(--font-jakarta)] text-base font-bold text-white">
              Sin horarios
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Llama y atiende 24/7, incluso el domingo a las 11pm
            </p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          {/* Todo en tu CRM */}
          <div
            className="rounded-2xl border border-[#00C2D130] p-6 space-y-3"
            style={{
              background: "linear-gradient(135deg, #00262E, #0A0E1A)",
            }}
          >
            <Database size={26} className="text-[#00C2D1]" style={{ filter: "drop-shadow(0 0 10px #00C2D199)" }} />
            <h3 className="font-[var(--font-jakarta)] text-base font-bold text-white">
              Todo en tu CRM
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Cada llamada registrada automáticamente, sin intervención manual
            </p>
          </div>

          {/* Operativo en 7 días */}
          <div
            className="rounded-2xl border border-[#F5A62330] p-6 space-y-3"
            style={{
              background: "linear-gradient(135deg, #0F1A0A, #0A0E1A)",
            }}
          >
            <Zap size={26} className="text-[#F5A623]" style={{ filter: "drop-shadow(0 0 10px #F5A62399)" }} />
            <h3 className="font-[var(--font-jakarta)] text-base font-bold text-white">
              Operativo en 7 días
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Sin código, sin semanas de implementación. Listo para llamar en días
            </p>
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-4">
          {/* Voz de tu marca */}
          <div
            className="rounded-2xl border border-[#7DF9FF20] p-6 space-y-3"
            style={{
              background: "radial-gradient(ellipse at center, #7DF9FF10, transparent), #0A1020",
            }}
          >
            <Mic size={26} className="text-[#7DF9FF]" style={{ filter: "drop-shadow(0 0 10px #7DF9FF99)" }} />
            <h3 className="font-[var(--font-jakarta)] text-base font-bold text-white">
              Voz de tu marca
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Tono, guion y personalidad adaptados exactamente a tu negocio
            </p>
          </div>

          {/* 10x */}
          <div
            className="rounded-2xl border border-[#7DF9FF30] p-7 space-y-4"
            style={{
              background: "linear-gradient(135deg, #060E18, #0A0E1A)",
            }}
          >
            <span className="font-[var(--font-jakarta)] text-6xl lg:text-[96px] font-extrabold leading-[0.9] text-[#7DF9FF]">
              10x
            </span>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFBB] leading-relaxed">
              Más llamadas sin aumentar tu equipo
            </p>
            <div className="flex items-center gap-2">
              <div className="w-[7px] h-[7px] rounded-full bg-[#7DF9FF]" />
              <span className="font-[var(--font-inter)] text-xs text-[#7DF9FF90]">
                Sin contratar nadie más
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
