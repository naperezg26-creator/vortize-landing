import { Sparkles } from "lucide-react";

interface AgentCardProps {
  name: string;
  description: string;
  features: string[];
  accentColor: string;
  transcript: { label: string; text: string }[];
  transcriptBg: string;
  transcriptBorder: string;
  avatarUrl: string;
  dark?: boolean;
}

function AgentCard({
  name,
  description,
  features,
  accentColor,
  transcript,
  transcriptBg,
  transcriptBorder,
  avatarUrl,
  dark,
}: AgentCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 lg:p-7 flex flex-col gap-3 ${
        dark
          ? "bg-[#0A0E1A] border-[1.5px] border-[#00C2D140]"
          : "bg-white border border-[#DDD8D0]"
      }`}
    >
      {dark ? (
        <div className="w-16 h-16 rounded-full bg-[#00C2D115] flex items-center justify-center">
          <Sparkles size={28} className="text-[#00C2D1]" />
        </div>
      ) : (
        <div className="w-16 h-16 rounded-full overflow-hidden border-2" style={{ borderColor: `${accentColor}40` }}>
          <img
            src={avatarUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h3
        className={`font-[var(--font-jakarta)] text-[17px] font-bold ${
          dark ? "text-white" : "text-[#0A0E1A]"
        }`}
      >
        {name}
      </h3>

      {dark && (
        <div className="flex items-center gap-1.5 bg-[#00C2D115] border border-[#00C2D140] rounded-full px-3 py-1 w-fit">
          <span className="font-[var(--font-inter)] text-[11px] font-semibold text-[#00C2D1]">
            Construye el tuyo
          </span>
        </div>
      )}

      <p
        className={`font-[var(--font-inter)] text-[13px] leading-relaxed ${
          dark ? "text-[#A0AABB]" : "text-[#647080]"
        }`}
      >
        {description}
      </p>

      <ul className="space-y-1.5">
        {features.map((f) => (
          <li
            key={f}
            className={`font-[var(--font-inter)] text-xs flex items-start gap-2 ${
              dark ? "text-[#A0AABB]" : "text-[#647080]"
            }`}
          >
            <span>•</span>
            {f}
          </li>
        ))}
      </ul>

      {dark ? (
        <button className="mt-2 font-[var(--font-inter)] text-[13px] font-semibold text-[#0A0E1A] bg-[#00C2D1] rounded-lg px-[18px] py-[11px] w-fit hover:bg-[#00b0be] transition-colors">
          Hablar con el equipo →
        </button>
      ) : (
        <button className="mt-2 font-[var(--font-inter)] text-[13px] font-semibold text-[#0A0E1A] rounded-lg px-[18px] py-2.5 w-fit border-[1.5px] border-[#0A0E1A] hover:bg-[#0A0E1A] hover:text-white transition-colors">
          Contratar este agente
        </button>
      )}

      {!dark && transcript.length > 0 && (
        <div
          className="rounded-[10px] p-3 space-y-2 mt-1"
          style={{
            backgroundColor: transcriptBg,
            border: `1px solid ${transcriptBorder}`,
          }}
        >
          {transcript.map((t, i) => (
            <div key={i} className="flex items-start gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                style={{
                  backgroundColor:
                    t.label === "agent" ? accentColor : "#647080",
                }}
              />
              <span className="font-[var(--font-inter)] text-[11px] text-[#0A0E1A] leading-relaxed">
                {t.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AgentsCatalog() {
  const agents: AgentCardProps[] = [
    {
      name: "Recepcionista IA",
      description:
        "Atiende llamadas entrantes, guía al cliente y escala cuando es necesario.",
      features: [
        "Recibe y filtra llamadas",
        "Agenda citas automáticamente",
        "Escalada inteligente a humano",
      ],
      accentColor: "#00C2D1",
      avatarUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=128&h=128&fit=crop&crop=face",
      transcriptBg: "#F8FFFE",
      transcriptBorder: "#00C2D130",
      transcript: [
        { label: "agent", text: "Buenas tardes, le llamo de parte de su clínica dental..." },
        { label: "client", text: "¿Es buen momento para hablar?" },
      ],
    },
    {
      name: "Prospector IA",
      description:
        "Contacta prospectos fríos, presenta tu propuesta y agenda reuniones.",
      features: [
        "Llamadas salientes automatizadas",
        "Calificación de leads en vivo",
        "Agenda reuniones directamente",
      ],
      accentColor: "#F5A623",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face",
      transcriptBg: "#FFFBF5",
      transcriptBorder: "#F5A62330",
      transcript: [
        { label: "agent", text: "Hola, le contacto porque vi que descargó nuestro catálogo..." },
        { label: "client", text: "¿Tiene 2 minutos para una demo?" },
      ],
    },
    {
      name: "Agente de Seguimiento",
      description:
        "Hace seguimiento a leads y clientes con mensajes personalizados.",
      features: [
        "Seguimiento automático post-llamada",
        "Re-contacto a prospectos fríos",
        "Recordatorios de citas y pagos",
      ],
      accentColor: "#00C48C",
      avatarUrl:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=128&h=128&fit=crop&crop=face",
      transcriptBg: "#F5FFFA",
      transcriptBorder: "#00C48C30",
      transcript: [
        { label: "agent", text: "Le llamo para dar seguimiento a nuestra llamada del lunes..." },
        { label: "client", text: "¿Pudo revisar la propuesta?" },
      ],
    },
  ];

  return (
    <section
      id="agentes"
      className="flex flex-col gap-12 px-6 sm:px-12 lg:px-[120px] py-20 bg-[#F5F0E8]"
    >
      <h2 className="font-[var(--font-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A0E1A]">
        Elige el agente que necesitas hoy
      </h2>

      {/* Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {agents.map((a) => (
          <AgentCard key={a.name} {...a} />
        ))}
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[920px] mx-auto w-full">
        <AgentCard
          name="Agente de Cobros"
          description="Gestiona cartera vencida con llamadas personalizadas y ofrece planes de pago."
          features={[
            "Llamadas a moras con monto real",
            "Ofrece planes de pago flexibles",
            "Registra compromisos en tu CRM",
          ]}
          accentColor="#00C2D1"
          avatarUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face"
          transcriptBg="#F8FFFE"
          transcriptBorder="#00C2D130"
          transcript={[
            { label: "agent", text: "Buenas tardes, le llamo por su saldo pendiente de $450..." },
            { label: "client", text: "¿Podemos acordar un plan de pago?" },
          ]}
        />
        <AgentCard
          name="Agente Personalizado"
          description="¿Tu caso de uso es único? Diseñamos el agente exacto que necesita tu negocio — tono, lógica y flujo a medida."
          features={[
            "Flujo conversacional a medida",
            "Integraciones específicas de tu stack",
            "Acompañamiento en diseño y pruebas",
          ]}
          accentColor="#00C2D1"
          avatarUrl=""
          transcriptBg=""
          transcriptBorder=""
          transcript={[]}
          dark
        />
      </div>
    </section>
  );
}
