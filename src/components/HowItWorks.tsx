export default function HowItWorks() {
  return (
    <section
      id="cómo-funciona"
      className="flex flex-col items-center gap-12 px-6 sm:px-12 lg:px-[120px] py-20 bg-[#F5F0E8]"
    >
      <h2 className="font-[var(--font-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A0E1A] text-center max-w-[700px]">
        De cero a tu primer agente en 3 pasos
      </h2>

      <div className="w-full max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Step 1 */}
          <div className="relative bg-white border border-[#DDD8D0] rounded-2xl p-7 space-y-4">
            <span className="font-[var(--font-jakarta)] text-[80px] lg:text-[96px] font-extrabold leading-none text-[#0A0E1A18]">
              01
            </span>
            <h3 className="font-[var(--font-jakarta)] text-lg lg:text-xl font-bold text-[#0A0E1A]">
              Configura tu agente
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#647080] leading-relaxed">
              Describes tu negocio, objetivos y tono. Sin una línea de código.
            </p>
            {/* Connector dot - right side */}
            <div
              className="hidden md:block absolute -right-[18px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#00C2D1] z-10"
              style={{ boxShadow: "0 0 10px #00C2D1BB" }}
            />
          </div>

          {/* Step 2 */}
          <div className="relative bg-white border border-[#DDD8D0] rounded-2xl p-7 space-y-4">
            {/* Connector line - left */}
            <div className="hidden md:block absolute -left-[14px] top-1/2 -translate-y-1/2 w-[14px] h-[2px] bg-[#00C2D155]" />
            {/* Connector line - right */}
            <div className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 w-[14px] h-[2px] bg-[#00C2D155]" />
            <span className="font-[var(--font-jakarta)] text-[80px] lg:text-[96px] font-extrabold leading-none text-[#0A0E1A18]">
              02
            </span>
            <h3 className="font-[var(--font-jakarta)] text-lg lg:text-xl font-bold text-[#0A0E1A]">
              Conéctalo a tus herramientas
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#647080] leading-relaxed">
              CRM, calendario, WhatsApp. Más de 500 integraciones nativas.
            </p>
            {/* Connector dot - right side */}
            <div
              className="hidden md:block absolute -right-[18px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#00C2D1] z-10"
              style={{ boxShadow: "0 0 10px #00C2D1BB" }}
            />
          </div>

          {/* Step 3 - Highlighted */}
          <div
            className="relative rounded-2xl p-7 space-y-4 border border-[#00C2D140]"
            style={{
              background:
                "radial-gradient(ellipse at center, #00C2D115, transparent), #060A14",
              boxShadow: "0 0 20px #00C2D130",
            }}
          >
            {/* Connector line - left */}
            <div className="hidden md:block absolute -left-[14px] top-1/2 -translate-y-1/2 w-[14px] h-[2px] bg-[#00C2D155]" />
            <span className="font-[var(--font-jakarta)] text-[80px] lg:text-[96px] font-extrabold leading-none text-[#FFFFFF14]">
              03
            </span>
            <div className="flex items-center gap-1.5 bg-[#00C2D1] rounded-full px-3 py-1 w-fit">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0A0E1A]" />
              <span className="font-[var(--font-inter)] text-[11px] font-bold text-[#0A0E1A]">
                Resultado garantizado
              </span>
            </div>
            <h3 className="font-[var(--font-jakarta)] text-lg lg:text-[22px] font-bold text-white">
              El agente empieza a trabajar
            </h3>
            <p className="font-[var(--font-inter)] text-sm text-[#FFFFFFAA] leading-relaxed">
              Llama, califica, agenda y registra. Tú solo ves los resultados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
