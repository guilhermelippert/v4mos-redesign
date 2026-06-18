"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

type Tab = {
  id: string;
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  visual: "diagnostic" | "plan" | "track" | "alert" | "ai";
};

const tabs: Tab[] = [
  {
    id: "diagnostico",
    label: "Diagnóstico",
    title: "Diagnóstico completo em minutos",
    desc: "Responda perguntas sobre seu negócio e receba uma análise completa: mercado, concorrência, comunicação e plano de ação.",
    bullets: [
      "Análise de mercado e posicionamento",
      "Matriz SWOT automatizada",
      "Auditoria de comunicação com score",
      "Plano de ação com objetivos SMART",
    ],
    visual: "diagnostic",
  },
  {
    id: "planejamento",
    label: "Planejamento",
    title: "Transforme insights em ação",
    desc: "Converta cada diagnóstico em um plano executável com prioridades, responsáveis, prazos e métricas de sucesso.",
    bullets: [
      "Roadmap visual por trimestre",
      "Priorização por impacto × esforço",
      "Atribuição automática de responsáveis",
      "OKRs sincronizados com suas metas",
    ],
    visual: "plan",
  },
  {
    id: "acompanhamento",
    label: "Acompanhamento",
    title: "Dashboards que respiram com você",
    desc: "Integre suas contas e veja dashboards atualizados diariamente. Métricas que importam, no momento certo.",
    bullets: [
      "Atualização diária automática",
      "Visões por canal, funil e cohorts",
      "Comparações com período anterior",
      "Relatórios exportáveis em 1 clique",
    ],
    visual: "track",
  },
  {
    id: "alertas",
    label: "Alertas",
    title: "Detecte anomalias antes que virem prejuízo",
    desc: "IA monitora suas métricas 24/7 e te avisa quando algo foge do padrão — CPA subindo, conversão caindo, budget estourando.",
    bullets: [
      "Detecção de anomalia por machine learning",
      "Alertas por e-mail, WhatsApp e in-app",
      "Thresholds inteligentes auto-ajustados",
      "Recomendação de ação corretiva",
    ],
    visual: "alert",
  },
  {
    id: "ia",
    label: "IA Copilot",
    title: "Converse com seus dados",
    desc: "Um copiloto treinado no Método V4 que entende seu negócio e responde perguntas, sugere criativos e escreve relatórios.",
    bullets: [
      "Perguntas em linguagem natural",
      "Geração de criativos e copies",
      "Análise automática de relatórios",
      "Aprendizado contínuo com seu contexto",
    ],
    visual: "ai",
  },
];

export default function PlatformTabs() {
  const [active, setActive] = useState(0);

  return (
    <section id="plataforma" className="relative py-24 sm:py-32">
      <div className="absolute top-1/2 left-0 w-[40vw] h-[40vw] bg-v4red/8 rounded-full blur-[140px] -translate-y-1/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">A plataforma</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05]"
          >
            Do diagnóstico à execução,
            <br />
            <span className="red-gradient-text">tudo conectado.</span>
          </motion.h2>
        </div>

        {/* Tab bar */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl glass max-w-full overflow-x-auto no-scrollbar">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className="relative px-4 sm:px-5 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap"
              >
                {active === i && (
                  <motion.div
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-xl bg-v4red"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${active === i ? "text-bone" : "text-slate-light hover:text-bone"}`}>
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            {/* Left: copy */}
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mb-4 leading-tight">
                {tabs[active].title}
              </h3>
              <p className="text-base sm:text-lg text-slate-light leading-relaxed mb-6">
                {tabs[active].desc}
              </p>
              <ul className="space-y-3 mb-8">
                {tabs[active].bullets.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-v4red/15 flex items-center justify-center flex-shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-bone/90">{b}</span>
                  </motion.li>
                ))}
              </ul>
              <button className="btn-primary rounded-xl px-6 py-3 text-sm font-semibold inline-flex items-center gap-2">
                {tabs[active].id === "diagnostico" ? "Fazer diagnóstico gratuito" : "Explorar recurso"}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Right: visual */}
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-v4red/15 to-transparent rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl glass p-6 sm:p-8 min-h-[360px] flex items-center justify-center overflow-hidden">
                <TabVisual variant={tabs[active].visual} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function TabVisual({ variant }: { variant: Tab["visual"] }) {
  if (variant === "diagnostic") {
    return (
      <div className="w-full space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-light">Score de maturidade</span>
          <span className="font-display font-black text-3xl red-gradient-text">72/100</span>
        </div>
        {[
          { l: "Estratégia", v: 85 },
          { l: "Execução", v: 64 },
          { l: "Mensuração", v: 58 },
          { l: "Automação", v: 42 },
        ].map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-light">{s.l}</span>
              <span className="text-bone font-mono">{s.v}%</span>
            </div>
            <div className="h-2 rounded-full bg-bone/8 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.v}%` }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-v4red-deep to-v4red"
              />
            </div>
          </motion.div>
        ))}
        <div className="mt-4 rounded-lg bg-v4red/8 border border-v4red/20 p-3">
          <div className="text-[10px] font-mono uppercase text-v4red mb-1">IA sugere</div>
          <div className="text-sm text-bone">Priorize automação de e-mails — maior gap de oportunidade.</div>
        </div>
      </div>
    );
  }

  if (variant === "plan") {
    const cols = [
      { t: "Backlog", items: ["Revisar criativos", "Otimar CPA Meta", "Landing page mobile"] },
      { t: "Fazendo", items: ["Nova campanha BV", "Relatório Q1"] },
      { t: "Feito", items: ["Tag Manager", "Audiência lookalike", "Pixel conversão"] },
    ];
    return (
      <div className="grid grid-cols-3 gap-3 w-full">
        {cols.map((c, ci) => (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.15 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase text-slate-light">{c.t}</span>
              <span className="text-[10px] text-slate">{c.items.length}</span>
            </div>
            <div className="space-y-2">
              {c.items.map((it, ii) => (
                <motion.div
                  key={ii}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + ci * 0.15 + ii * 0.08 }}
                  className={`rounded-lg p-2.5 text-[11px] leading-tight border ${
                    c.t === "Feito"
                      ? "bg-green-500/8 border-green-500/20 text-slate-light line-through"
                      : "bg-ink-card/80 border-bone/8 text-bone"
                  }`}
                >
                  {it}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === "track") {
    return (
      <div className="w-full space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "CTR", v: "3.4%" },
            { l: "CPM", v: "R$22" },
            { l: "ROAS", v: "5.1x" },
          ].map((k, i) => (
            <motion.div
              key={k.l}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg bg-ink-card/80 border border-bone/8 p-2.5"
            >
              <div className="text-[9px] uppercase text-slate-light font-mono">{k.l}</div>
              <div className="font-display font-bold text-lg">{k.v}</div>
            </motion.div>
          ))}
        </div>
        <svg viewBox="0 0 300 100" className="w-full h-24">
          <defs>
            <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
            d="M0,70 C40,60 60,75 90,45 C120,30 150,40 180,25 C210,15 240,28 270,12 L300,15"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
          />
          <motion.path
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            d="M0,70 C40,60 60,75 90,45 C120,30 150,40 180,25 C210,15 240,28 270,12 L300,15 L300,100 L0,100 Z"
            fill="url(#tg)"
          />
        </svg>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-ink-card/80 border border-bone/8 p-2.5">
            <div className="text-[9px] uppercase text-slate-light font-mono mb-1">Funil</div>
            {["Impressões 1.2M", "Cliques 41k", "Conv 1.3k"].map((f, i) => (
              <div key={f} className="flex items-center gap-1.5 my-0.5">
                <div className="h-1.5 rounded-full bg-gradient-to-r from-v4red to-v4red/20" style={{ width: `${90 - i * 25}%` }} />
                <span className="text-[9px] text-slate-light">{f}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-ink-card/80 border border-bone/8 p-2.5 flex flex-col justify-center items-center">
            <div className="text-[9px] uppercase text-slate-light font-mono mb-1">Meta do mês</div>
            <div className="text-2xl font-display font-bold">87%</div>
            <div className="w-full h-1.5 bg-bone/10 rounded-full mt-1 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: "87%" }} transition={{ delay: 0.5, duration: 1 }} className="h-full bg-v4red" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "alert") {
    return (
      <div className="w-full space-y-3">
        {[
          { sev: "high", t: "CPA subiu 38%", d: "Meta Ads · campanha BV-Q1", ago: "há 4 min" },
          { sev: "med", t: "Conversão caiu 12%", d: "Landing /checkout", ago: "há 22 min" },
          { sev: "low", t: "Budget 85% consumido", d: "Google Ads · Search", ago: "há 1h" },
        ].map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
            className={`rounded-xl p-3.5 border flex items-start gap-3 ${
              a.sev === "high"
                ? "bg-v4red/12 border-v4red/40"
                : a.sev === "med"
                ? "bg-yellow-500/8 border-yellow-500/30"
                : "bg-ink-card/80 border-bone/10"
            }`}
          >
            <div className={`mt-0.5 w-2 h-2 rounded-full ${
              a.sev === "high" ? "bg-v4red animate-pulse" : a.sev === "med" ? "bg-yellow-400" : "bg-slate-light"
            }`} />
            <div className="flex-1">
              <div className="text-sm font-semibold text-bone">{a.t}</div>
              <div className="text-xs text-slate-light">{a.d}</div>
            </div>
            <div className="text-[10px] font-mono text-slate">{a.ago}</div>
          </motion.div>
        ))}
      </div>
    );
  }

  // AI copilot
  return (
    <div className="w-full space-y-3">
      <div className="flex justify-end">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[80%] rounded-2xl rounded-tr-sm bg-v4red/15 border border-v4red/30 px-3.5 py-2.5 text-sm"
        >
          Qual canal teve melhor ROAS essa semana?
        </motion.div>
      </div>
      <div className="flex">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-[85%] rounded-2xl rounded-tl-sm bg-ink-card/80 border border-bone/10 px-3.5 py-2.5 text-sm"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-4 h-4 rounded bg-v4red flex items-center justify-center text-[8px] font-bold">V4</div>
            <span className="text-[10px] font-mono text-slate-light">Copilot</span>
          </div>
          <span className="text-bone/90">
            <strong className="text-bone">Google Search</strong> lidera com <span className="red-gradient-text font-bold">5.8x</span> de ROAS (+18% vs. semana passada). Meta está em 3.2x.
          </span>
          <div className="mt-2 flex gap-1.5">
            <span className="text-[10px] bg-v4red/15 text-v4red px-2 py-0.5 rounded-md cursor-pointer hover:bg-v4red/25">Ver detalhes</span>
            <span className="text-[10px] bg-bone/8 text-slate-light px-2 py-0.5 rounded-md cursor-pointer hover:bg-bone/15">Gerar relatório</span>
          </div>
        </motion.div>
      </div>
      <div className="flex items-center gap-2 mt-4 rounded-xl bg-ink-card/60 border border-bone/8 px-3 py-2.5">
        <input
          disabled
          placeholder="Pergunte qualquer coisa sobre seu marketing…"
          className="flex-1 bg-transparent text-sm text-slate-light outline-none placeholder:text-slate"
        />
        <span className="text-v4red animate-blink">|</span>
        <div className="w-7 h-7 rounded-lg bg-v4red flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f8fafc" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
