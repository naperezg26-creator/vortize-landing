import { Play } from "lucide-react";

export default function Demo() {
  const barHeights = [20, 35, 50, 28, 60, 42, 55, 30, 45, 38];

  return (
    <section
      id="demostración"
      className="flex flex-col items-center gap-8 px-6 sm:px-12 lg:px-[120px] py-20 bg-[#F5F0E8]"
    >
      <h2 className="font-[var(--font-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A0E1A] text-center max-w-[700px]">
        Antes de leer más, escucha cómo suena
      </h2>
      <p className="font-[var(--font-inter)] text-sm sm:text-base text-[#647080] text-center">
        Un agente real. Una llamada real. Sin editar.
      </p>

      {/* Demo Stage - 3 columns layout */}
      <div className="w-full max-w-[1100px] flex flex-col lg:flex-row items-center lg:items-stretch gap-5">
        {/* Left transcript */}
        <div className="w-full lg:w-[200px] shrink-0 space-y-3 order-2 lg:order-1">
          <div>
            <span className="font-[var(--font-inter)] text-[9px] font-bold tracking-[1.5px] text-[#00C2D1] uppercase">
              AGENTE
            </span>
            <p className="font-[var(--font-inter)] text-[13px] text-[#0A0E1A] leading-relaxed mt-1">
              Hola, le llamo de parte de Clínica Ruiz...
            </p>
          </div>
          <div>
            <span className="font-[var(--font-inter)] text-[9px] font-bold tracking-[1.5px] text-[#647080] uppercase">
              CLIENTE
            </span>
            <p className="font-[var(--font-inter)] text-[13px] text-[#3A4A5A] leading-relaxed mt-1">
              Sí, dígame.
            </p>
          </div>
          <div>
            <span className="font-[var(--font-inter)] text-[9px] font-bold tracking-[1.5px] text-[#00C2D1] uppercase">
              AGENTE
            </span>
            <p className="font-[var(--font-inter)] text-[13px] text-[#0A0E1A] leading-relaxed mt-1">
              Le llamo para confirmar su cita del martes...
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-3.5 bg-[#00C2D180] rounded-sm" />
            <span className="font-[var(--font-inter)] text-[10px] text-[#00C2D1]">
              transcribiendo...
            </span>
          </div>
        </div>

        {/* Center widget */}
        <div className="flex-1 order-1 lg:order-2">
          <div
            className="w-full bg-[#0A0E1A] rounded-[20px] px-8 sm:px-12 py-10 flex flex-col items-center gap-6"
            style={{ transform: "rotate(-1.5deg)" }}
          >
            {/* Agent avatar */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-full border-2 border-[#00C2D1] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=88&h=88&fit=crop&crop=face"
                    alt="Valentina"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00C48C] border-2 border-[#0A0E1A]" />
              </div>
              <div>
                <span className="font-[var(--font-inter)] text-xs font-semibold text-white">
                  Valentina · Agente IA
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00C48C]" />
                  <span className="font-[var(--font-inter)] text-[11px] text-[#00C48C]">
                    Llamando...
                  </span>
                </div>
              </div>
            </div>

            {/* Audio bars */}
            <div className="flex items-center gap-[3px]">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full"
                  style={{
                    height: h,
                    backgroundColor: i % 2 === 0 ? "#00C2D1" : "#7DF9FF",
                  }}
                />
              ))}
            </div>

            {/* Play button */}
            <button className="flex items-center gap-2 bg-[#00C2D1] text-[#0A0E1A] rounded-full px-6 sm:px-8 py-3.5 font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold hover:bg-[#00b0be] transition-colors">
              <Play size={18} fill="#0A0E1A" />
              Escuchar llamada de demostración
            </button>

            {/* Note */}
            <span className="font-[var(--font-inter)] text-xs text-[#647080]">
              2:34 min · Agente de Ventas · Llamada saliente
            </span>
          </div>
        </div>

        {/* Right result card */}
        <div className="w-full lg:w-[170px] shrink-0 order-3">
          <div className="bg-[#0F1E2E] border border-[#00C2D125] rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-1.5">
              <div className="w-[7px] h-[7px] rounded-full bg-[#00C48C]" />
              <span className="font-[var(--font-inter)] text-[10px] font-semibold text-[#00C48C]">
                Resultado
              </span>
            </div>
            <p className="font-[var(--font-inter)] text-xs text-white leading-relaxed">
              Cita confirmada para el martes 14
            </p>
            <p className="font-[var(--font-inter)] text-[10px] text-[#647080]">
              hace 3 seg · registrado en CRM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
