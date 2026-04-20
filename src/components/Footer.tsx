export default function Footer() {
  return (
    <footer className="bg-[#06060f]">
      <div className="relative px-6 sm:px-12 lg:px-[120px] pt-14 pb-10">
        <div className="flex flex-col sm:flex-row gap-10 sm:justify-between max-w-[1100px]">
          {/* Logo + tagline */}
          <div className="space-y-4 max-w-[260px]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[7px] bg-[#00C2D1]" />
              <span className="font-[var(--font-syne)] text-base font-bold text-white tracking-wider">
                VORTIZE
              </span>
            </div>
            <p className="font-[var(--font-space)] text-[13px] text-[#647080] leading-relaxed">
              Consultora de implementación de IA para pymes latinoamericanas. Te ayudamos a automatizar procesos y tomar mejores decisiones.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div className="space-y-3">
              <span className="font-[var(--font-space)] text-[11px] font-semibold text-[#647080] tracking-[1.5px] uppercase">
                Soluciones
              </span>
              {[
                { label: "Agentes de Voz", href: "#casos" },
                { label: "Agentes de Chat", href: "#casos" },
                { label: "Dashboards IA", href: "#casos" },
                { label: "Cómo trabajamos", href: "#beneficios" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block font-[var(--font-space)] text-[13px] text-[#A0AABB] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="space-y-3">
              <span className="font-[var(--font-space)] text-[11px] font-semibold text-[#647080] tracking-[1.5px] uppercase">
                Empresa
              </span>
              {["Sobre Vortize", "Blog", "Contacto"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block font-[var(--font-space)] text-[13px] text-[#A0AABB] hover:text-white transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:justify-between px-6 sm:px-12 lg:px-[120px] py-5 border-t border-[#ffffff08]">
        <span className="font-[var(--font-space)] text-xs text-[#647080]">
          © 2026 Vortize AI. Todos los derechos reservados.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="font-[var(--font-space)] text-xs text-[#647080] hover:text-white transition-colors">
            Privacidad
          </a>
          <a href="#" className="font-[var(--font-space)] text-xs text-[#647080] hover:text-white transition-colors">
            Términos
          </a>
        </div>
      </div>
    </footer>
  );
}
