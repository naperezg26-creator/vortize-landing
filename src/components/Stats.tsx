import AnimateOnScroll from "./AnimateOnScroll";
import CountUp from "./CountUp";

const stats = [
  { end: 78, suffix: "%", color: "#00C2D1", borderColor: "#00C2D130", label: "Tasa de contacto\npor llamada IA" },
  { end: 10, suffix: "x", color: "#7DF9FF", borderColor: "#7DF9FF20", label: "Más llamadas sin\nampliar equipo" },
  { end: 24, suffix: "/7", color: "#00C48C", borderColor: "#00C48C30", label: "Disponibilidad\nsin excepción" },
  { end: 7, prefix: "<", suffix: "d", color: "#F5A623", borderColor: "#F5A62330", label: "De cero a\noperativo" },
];

export default function Stats() {
  return (
    <section className="py-16 px-6 sm:px-12 lg:px-[120px] bg-[#06060f]">
      <div className="max-w-[1000px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <AnimateOnScroll key={i} delay={i * 100}>
            <div
              className="rounded-2xl p-6 lg:p-8 text-center transition-all duration-300 hover:scale-[1.03]"
              style={{
                border: `1px solid ${s.borderColor}`,
                background: `radial-gradient(ellipse at center, ${s.color}06, transparent)`,
              }}
            >
              <CountUp
                end={s.end}
                prefix={s.prefix}
                suffix={s.suffix}
                className="font-[var(--font-syne)] text-4xl lg:text-[56px] font-extrabold leading-none"
                style={{ color: s.color }}
              />
              <p className="font-[var(--font-space)] text-[11px] text-[#647080] mt-3 whitespace-pre-line leading-relaxed">
                {s.label}
              </p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
