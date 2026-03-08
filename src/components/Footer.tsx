export default function Footer() {
  const barHeights = [12, 22, 35, 18, 45, 28, 52, 20, 40, 30, 48, 15, 38, 25, 42, 32, 20];

  return (
    <footer
      style={{
        background:
          "linear-gradient(90deg, transparent, #00C2D106 40%, #00C2D106 60%, transparent), #060A14",
      }}
    >
      <div className="relative px-6 sm:px-12 lg:px-[120px] pt-14 pb-10">
        {/* Logo + tagline */}
        <div className="flex flex-col sm:flex-row gap-10 sm:justify-between">
          <div className="space-y-4 max-w-[240px]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[7px] bg-[#00C2D1]" />
              <span className="font-[var(--font-jakarta)] text-base font-bold text-white">
                VORTIZE
              </span>
            </div>
            <p className="font-[var(--font-inter)] text-[13px] text-[#647080] leading-relaxed">
              Agentes de voz IA para pymes latinoamericanas. Automatiza tu
              gestión comercial sin equipo técnico.
            </p>
          </div>

          {/* Waveform decoration */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-[70px] items-end gap-[3px] opacity-[0.08]">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-[#00C2D1]"
                style={{ height: h }}
              />
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div className="space-y-3">
              <span className="font-[var(--font-inter)] text-[11px] font-semibold text-[#647080] tracking-[1.5px] uppercase">
                Producto
              </span>
              {["Cómo funciona", "Casos de uso", "Precios", "Catálogo de agentes"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="block font-[var(--font-inter)] text-[13px] text-[#A0AABB] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
            <div className="space-y-3">
              <span className="font-[var(--font-inter)] text-[11px] font-semibold text-[#647080] tracking-[1.5px] uppercase">
                Empresa
              </span>
              {["Sobre Vortize", "Blog", "Contacto"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block font-[var(--font-inter)] text-[13px] text-[#A0AABB] hover:text-white transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:justify-between px-6 sm:px-12 lg:px-[120px] py-5 bg-[#0A0E1A]">
        <span className="font-[var(--font-inter)] text-xs text-[#647080]">
          © 2025 Vortize AI. Todos los derechos reservados.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="font-[var(--font-inter)] text-xs text-[#647080] hover:text-white transition-colors">
            Privacidad
          </a>
          <a href="#" className="font-[var(--font-inter)] text-xs text-[#647080] hover:text-white transition-colors">
            Términos
          </a>
        </div>
      </div>
    </footer>
  );
}
