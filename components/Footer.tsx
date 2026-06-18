export default function Footer() {
  const cols = [
    {
      title: "Plataforma",
      links: ["Diagnóstico", "Planejamento", "Dashboards", "Alertas", "IA Copilot", "Integrações"],
    },
    {
      title: "Empresa",
      links: ["Sobre a V4", "Método V4", "Cases", "Blog", "Carreiras", "Contato"],
    },
    {
      title: "Recursos",
      links: ["Central de ajuda", "Documentação", "API", "Status", "Comunidade", "Webinars"],
    },
  ];

  return (
    <footer className="relative border-t border-bone/8 bg-ink-soft/60 pt-16 pb-8 overflow-hidden">
      {/* Giant logo watermark */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 pointer-events-none select-none">
        <div className="font-display font-black text-[28vw] leading-none tracking-tighter text-bone/[0.025] whitespace-nowrap">
          V4MOS
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-v4red flex items-center justify-center font-display font-black text-lg text-bone">
                V4
              </div>
              <span className="font-display font-bold text-xl tracking-tight">V4mos</span>
            </a>
            <p className="text-sm text-slate-light leading-relaxed max-w-xs mb-6">
              O sistema nervoso do seu marketing. Plataforma de inteligência que transforma o Método V4 em tecnologia.
            </p>
            <div className="flex gap-2">
              {["IG", "in", "YT", "X"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-bone/10 flex items-center justify-center text-xs font-mono font-semibold text-slate-light hover:border-v4red hover:text-v4red transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display font-bold text-sm mb-4 text-bone">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-light hover:text-v4red transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-bone/8">
          <div className="flex items-center gap-4 text-xs text-slate">
            <span>© 2026 V4 Company. Todos os direitos reservados.</span>
          </div>
          <div className="flex items-center gap-5 text-xs">
            <a href="#" className="text-slate-light hover:text-bone transition-colors">Termos de Uso</a>
            <a href="#" className="text-slate-light hover:text-bone transition-colors">Política de Privacidade</a>
            <a href="#" className="text-slate-light hover:text-bone transition-colors">LGPD</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
