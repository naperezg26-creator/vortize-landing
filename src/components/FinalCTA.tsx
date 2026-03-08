import { MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      className="flex flex-col items-center gap-6 px-6 sm:px-12 lg:px-[120px] py-16 lg:py-[100px]"
      style={{
        background:
          "radial-gradient(ellipse 120% 100% at 50% 50%, #00C2D112, transparent), #F5F0E8",
      }}
    >
      {/* Badge */}
      <div className="flex items-center rounded-full bg-[#E8E0D4] border-[1.5px] border-[#00C2D1] px-4 py-1.5">
        <span className="font-[var(--font-inter)] text-xs font-semibold text-[#0A0E1A]">
          Sin contratos anuales
        </span>
      </div>

      <h2 className="font-[var(--font-jakarta)] text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] text-[#0A0E1A] text-center max-w-[800px]">
        Tu negocio merece un equipo que nunca pare
      </h2>

      <p className="font-[var(--font-inter)] text-lg text-[#647080] text-center">
        Sin horarios, sin excusas, sin costos fijos de personal.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full sm:w-auto">
        <button className="font-[var(--font-inter)] text-base font-semibold text-white bg-[#0A0E1A] rounded-lg px-8 py-4 hover:bg-[#1a2030] transition-colors">
          Reservar demo
        </button>
        <button className="flex items-center gap-2 font-[var(--font-inter)] text-base font-semibold text-white bg-[#25D366] rounded-lg px-8 py-4 hover:bg-[#20bd5a] transition-colors">
          <MessageCircle size={18} />
          Hablar por WhatsApp
        </button>
      </div>
    </section>
  );
}
