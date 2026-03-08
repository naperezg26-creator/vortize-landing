export default function Hero() {
  const stats = [
    { name: "Clínica Ruiz", stat: "+3x citas", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=56&h=56&fit=crop&crop=face" },
    { name: "Inmobiliaria Sur", stat: "-80% tiempo", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=56&h=56&fit=crop&crop=face" },
    { name: "Academia XYZ", stat: "+2.5x leads", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=56&h=56&fit=crop&crop=face" },
  ];

  return (
    <section className="relative flex flex-col items-center gap-8 px-6 sm:px-12 lg:px-[120px] pt-20 pb-16 bg-[#0A0E1A] overflow-hidden">
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 72% 56% at 50% 42%, #00C2D11A, transparent)",
        }}
      />

      {/* Badge */}
      <div className="relative z-10 flex items-center gap-2 px-4 py-1.5 pl-3 rounded-full border border-[#00C2D140] bg-[#00C2D115]">
        <div className="w-[7px] h-[7px] rounded-full bg-[#00C48C]" />
        <span className="font-[var(--font-inter)] text-xs font-semibold text-[#00C2D1]">
          Agentes de Voz IA para Pymes
        </span>
      </div>

      {/* H1 */}
      <h1 className="relative z-10 font-[var(--font-jakarta)] text-3xl sm:text-4xl lg:text-[56px] font-extrabold leading-[1.15] text-white text-center max-w-[900px]">
        Tu negocio necesita llamar más.
        <br />
        Tu equipo, no puede más.
      </h1>

      {/* Subtitle */}
      <p className="relative z-10 font-[var(--font-inter)] text-base sm:text-lg lg:text-xl text-[#A0AABB] leading-relaxed text-center max-w-[680px]">
        Agentes de voz con IA que contactan, gestionan y agendan por ti.
        <br />
        Las 24 horas, sin bajas, sin excusas.
      </p>

      {/* CTAs */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
        <button className="font-[var(--font-inter)] text-sm sm:text-base font-semibold text-[#0A0E1A] bg-[#00C2D1] rounded-lg px-7 py-3.5 hover:bg-[#00b0be] transition-colors w-full sm:w-auto">
          Escucha una llamada en vivo →
        </button>
        <button className="font-[var(--font-inter)] text-sm sm:text-base font-semibold text-white bg-[#FFFFFF15] border border-[#FFFFFF30] rounded-lg px-7 py-3.5 hover:bg-[#FFFFFF25] transition-colors w-full sm:w-auto">
          Reservar demo
        </button>
      </div>

      {/* Stats pills */}
      <div className="relative z-10 flex flex-wrap justify-center items-center gap-3 mt-2">
        {stats.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-2.5 px-3.5 py-1.5 pl-1.5 rounded-full bg-[#FFFFFF08] border border-[#FFFFFF15]"
          >
            <img
              src={s.img}
              alt={s.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="font-[var(--font-inter)] text-xs text-[#A0AABB]">
              {s.name} ·{" "}
              <span className="font-bold text-[#00C2D1]">{s.stat}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
