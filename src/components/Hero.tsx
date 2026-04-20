import AnimateOnScroll from "./AnimateOnScroll";
import TextReveal from "./TextReveal";

function HeroVisual() {
  return (
    <div className="relative w-full max-w-[480px] mx-auto lg:mx-0">
      {/* Glow behind */}
      <div className="absolute inset-0 bg-[#00C2D1] opacity-[0.06] blur-[60px] rounded-full" />

      <div className="relative space-y-3">
        {/* Card 1: Automatización de cobranza */}
        <div className="bg-[#0a0a18] border border-[#00C2D130] rounded-xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#00C2D115] border border-[#00C2D140] flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="4" fill="#00C2D1" />
              <circle cx="14" cy="14" r="8" stroke="#00C2D1" strokeWidth="1.5" opacity="0.5" />
              <circle cx="14" cy="14" r="12" stroke="#00C2D1" strokeWidth="1" opacity="0.2" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-[var(--font-syne)] text-sm font-bold text-white">Automatización de cobranza</span>
            </div>
            <p className="font-[var(--font-space)] text-xs text-[#00C2D1] font-semibold">-60% mora vencida</p>
          </div>
        </div>

        {/* Card 2: Atención al cliente 24/7 */}
        <div className="bg-[#0a0a18] border border-[#7DF9FF15] rounded-xl p-4 flex items-center gap-4 ml-4 lg:ml-8">
          <div className="w-10 h-10 rounded-full bg-[#7DF9FF08] border border-[#7DF9FF20] flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <rect x="4" y="8" width="16" height="2.5" rx="1.25" fill="#7DF9FF" />
              <rect x="4" y="13" width="12" height="2.5" rx="1.25" fill="#7DF9FF" opacity="0.6" />
              <rect x="4" y="18" width="8" height="2.5" rx="1.25" fill="#7DF9FF" opacity="0.3" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-[var(--font-syne)] text-sm font-bold text-white">Atención al cliente 24/7</span>
            </div>
            <p className="font-[var(--font-space)] text-xs text-[#7DF9FF] font-semibold">3x más respuestas</p>
          </div>
        </div>

        {/* Card 3: Dashboards de decisión */}
        <div className="bg-[#0a0a18] border border-[#00C48C20] rounded-xl p-4 flex items-center gap-4 ml-2 lg:ml-4">
          <div className="w-10 h-10 rounded-full bg-[#00C48C08] border border-[#00C48C30] flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <rect x="4" y="16" width="4" height="8" rx="1" fill="#00C48C" opacity="0.4" />
              <rect x="10" y="10" width="4" height="14" rx="1" fill="#00C48C" opacity="0.7" />
              <rect x="16" y="6" width="4" height="18" rx="1" fill="#00C48C" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-[var(--font-syne)] text-sm font-bold text-white">Dashboards de decisión</span>
            </div>
            <p className="font-[var(--font-space)] text-xs text-[#00C48C] font-semibold">Datos en tiempo real</p>
          </div>
        </div>

        {/* Floating result notification */}
        <div className="mt-4 ml-6 bg-[#0a0a18] border border-[#00C48C30] rounded-lg px-3 py-2 flex items-center gap-2 w-fit">
          <div className="w-5 h-5 rounded-full bg-[#00C48C] flex items-center justify-center shrink-0">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#06060f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-[var(--font-syne)] text-xs text-[#00C48C] font-semibold leading-tight">Proceso optimizado</span>
            <span className="font-[var(--font-space)] text-[10px] text-[#647080] leading-tight">ROI 3.2x</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 px-6 sm:px-12 lg:px-[120px] min-h-[85vh] flex items-center overflow-hidden">
      {/* Background layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ffffff06 1px, transparent 1px), linear-gradient(90deg, #ffffff06 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full bg-[#00C2D1] opacity-[0.12] blur-[100px] pointer-events-none animate-glow-breathe"
        style={{ top: "-100px", left: "15%" }}
      />
      <div
        className="absolute w-[300px] h-[300px] rounded-full bg-[#7DF9FF] opacity-[0.08] blur-[100px] pointer-events-none animate-glow-breathe-reverse"
        style={{ bottom: "-60px", right: "10%" }}
      />

      {/* Content — two columns */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left: text (60%) */}
        <div className="lg:w-[60%] flex flex-col items-center lg:items-start">
          <span className="font-[var(--font-space)] text-[11px] font-semibold uppercase tracking-[2px] text-[#00C2D160] mb-5">
            Consultora de implementación de IA
          </span>

          <TextReveal>
            <h1 className="font-[var(--font-syne)] text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.1] tracking-[-1px] text-center lg:text-left">
              <span className="text-reveal-word text-white">Implementamos&nbsp;</span>
              <span className="text-reveal-word text-white">IA</span>
              <br />
              <span className="text-reveal-word text-white">que&nbsp;</span>
              <span className="text-reveal-word text-white">transforma</span>
              <br />
              <span className="text-reveal-word bg-gradient-to-r from-[#7DF9FF] to-[#00C2D1] bg-clip-text text-transparent">
                tu negocio.
              </span>
            </h1>
          </TextReveal>

          <AnimateOnScroll>
            <p className="font-[var(--font-space)] text-base sm:text-lg text-[#a0aabb] mt-5 mb-6 leading-relaxed text-center lg:text-left max-w-[480px]">
              Te ayudamos a automatizar procesos, reducir costos y tomar mejores decisiones con inteligencia artificial. Sin que necesites un equipo técnico.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <div className="flex gap-3 flex-col sm:flex-row justify-center lg:justify-start">
              <a
                href="#contacto"
                className="font-[var(--font-space)] bg-[#00C2D1] text-[#06060f] font-bold rounded-xl px-7 py-3.5 text-sm hover:bg-[#00b0be] transition-colors text-center"
              >
                Agendar consulta gratuita
              </a>
              <a
                href="#casos"
                className="font-[var(--font-space)] border border-[#ffffff20] text-white rounded-xl px-7 py-3.5 text-sm hover:bg-[#ffffff08] transition-colors text-center"
              >
                Ver casos de éxito
              </a>
            </div>
          </AnimateOnScroll>

          {/* Social proof */}
          <AnimateOnScroll>
            <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    loading="lazy"
                    className="w-8 h-8 rounded-full border-2 border-[#06060f] object-cover"
                  />
                ))}
              </div>
              <p className="font-[var(--font-space)] text-xs text-[#647080]">
                <span className="text-[#a0aabb] font-semibold">+50 pymes</span> ya transforman sus procesos con IA
              </p>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Right: visual (40%) */}
        <AnimateOnScroll className="lg:w-[40%] w-full lg:w-auto">
          <HeroVisual />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
