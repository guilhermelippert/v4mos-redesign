"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Background gradient mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-v4red/30 rounded-full blur-[140px] animate-glow-pulse" />
        <div className="absolute top-[30%] right-[-15%] w-[60vw] h-[60vh] bg-v4red-blood/20 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[-20%] left-[-15%] w-[70vw] h-[55vh] bg-v4red-deep/25 rounded-full blur-[130px] animate-float-rev" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg z-[1]" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-[8%] w-2 h-2 bg-v4red rounded-full shadow-[0_0_20px_#ef4444] animate-float-slow" />
      <div className="absolute top-1/3 right-[12%] w-1.5 h-1.5 bg-bone rounded-full shadow-[0_0_15px_#f8fafc] animate-float-rev" />
      <div className="absolute bottom-1/3 left-[15%] w-2.5 h-2.5 bg-v4red-glow rounded-full shadow-[0_0_25px_#ff3b3b] animate-float-slow" />
      <div className="absolute bottom-1/4 right-[18%] w-1 h-1 bg-bone rounded-full shadow-[0_0_12px_#f8fafc] animate-float-rev" />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 text-center pt-28 pb-20"
      >
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass-red px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-v4red opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-v4red" />
          </span>
          <span className="text-xs font-medium tracking-wide text-slate-light">
            NOVO · IA Copilot integrado · 2026
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black tracking-tighter leading-[0.95] text-4xl sm:text-6xl md:text-7xl lg:text-8xl mb-6"
        >
          <span className="block">2026 sem falhas</span>
          <span className="block">
            no seu <span className="red-gradient-text">marketing</span>.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-slate-light leading-relaxed mb-10"
        >
          A plataforma que transformou o <strong className="text-bone font-semibold">Método V4</strong> em tecnologia.
          Diagnóstico, planejamento, dashboards e IA — em um único sistema nervoso.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-16"
        >
          <a href="#planos" className="btn-primary rounded-xl px-7 py-4 text-base font-semibold inline-flex items-center justify-center gap-2">
            Ver planos
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#plataforma" className="btn-ghost rounded-xl px-7 py-4 text-base font-semibold inline-flex items-center justify-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
            </svg>
            Já tenho conta
          </a>
        </motion.div>

        {/* Floating dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-5xl"
          style={{ perspective: 1200 }}
        >
          {/* Glow behind */}
          <div className="absolute -inset-4 bg-gradient-to-r from-v4red/30 via-v4red-blood/20 to-v4red/30 rounded-3xl blur-3xl" />

          {/* Browser frame */}
          <div className="relative rounded-2xl overflow-hidden glass border border-bone/10 shadow-[0_40px_120px_-20px_rgba(239,68,68,0.35)]">
            {/* Window controls */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-bone/10 bg-ink-soft/80">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-v4red/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 mx-auto max-w-xs rounded-md bg-ink/60 px-3 py-1 text-[10px] text-slate-light text-center font-mono">
                app.v4mos.ai/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div className="grid grid-cols-12 gap-3 p-3 sm:p-4 bg-ink-soft/40">
              {/* Sidebar */}
              <div className="hidden sm:flex col-span-2 flex-col gap-2">
                <div className="h-8 rounded-lg bg-v4red/20 flex items-center px-2">
                  <div className="w-2 h-2 rounded-full bg-v4red" />
                </div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-7 rounded-lg bg-bone/5" />
                ))}
              </div>

              {/* Main */}
              <div className="col-span-12 sm:col-span-10 space-y-3">
                {/* KPI row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { label: "ROAS", val: "4.7x", up: "+12%" },
                    { label: "CAC", val: "R$38", up: "-8%" },
                    { label: "CVR", val: "3.2%", up: "+0.4pp" },
                    { label: "Receita", val: "R$284k", up: "+24%" },
                  ].map((k, i) => (
                    <motion.div
                      key={k.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                      className="rounded-lg bg-ink-card/80 border border-bone/5 p-2.5"
                    >
                      <div className="text-[9px] uppercase tracking-wider text-slate-light font-mono">{k.label}</div>
                      <div className="font-display font-bold text-base sm:text-lg text-bone">{k.val}</div>
                      <div className="text-[9px] text-green-400 font-mono">↑ {k.up}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart */}
                <div className="rounded-lg bg-ink-card/80 border border-bone/5 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[10px] text-slate-light font-mono">Performance · últimos 30 dias</div>
                    <div className="flex gap-1">
                      <div className="w-6 h-1 rounded-full bg-v4red" />
                      <div className="w-6 h-1 rounded-full bg-bone/20" />
                    </div>
                  </div>
                  <ChartSVG />
                </div>

                {/* Bottom row */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-ink-card/80 border border-bone/5 p-2.5">
                    <div className="text-[9px] text-slate-light font-mono mb-1">Canais</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-v4red" /><div className="h-1 flex-1 bg-bone/10 rounded-full overflow-hidden"><div className="h-full w-3/4 bg-v4red" /></div></div>
                      <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /><div className="h-1 flex-1 bg-bone/10 rounded-full overflow-hidden"><div className="h-full w-1/2 bg-blue-400" /></div></div>
                      <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-400" /><div className="h-1 flex-1 bg-bone/10 rounded-full overflow-hidden"><div className="h-full w-2/5 bg-green-400" /></div></div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-ink-card/80 border border-bone/5 p-2.5">
                    <div className="text-[9px] text-slate-light font-mono mb-1">Meta mensal</div>
                    <div className="relative w-10 h-10 mx-auto">
                      <svg viewBox="0 0 36 36" className="w-10 h-10 -rotate-90">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(248,250,252,0.1)" strokeWidth="3" />
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="88" strokeDashoffset="22" strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">75%</div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-ink-card/80 border border-bone/5 p-2.5">
                    <div className="text-[9px] text-slate-light font-mono mb-1">IA</div>
                    <div className="text-[10px] text-bone leading-tight">3 ações sugeridas</div>
                    <div className="mt-1 flex gap-0.5">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full ${i < 5 ? "bg-v4red" : "bg-bone/10"}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-slate-light/60">
            <span className="text-[10px] font-mono uppercase tracking-widest">Role para explorar</span>
            <div className="w-5 h-8 rounded-full border border-slate-light/30 flex justify-center pt-1.5">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="w-1 h-1.5 rounded-full bg-v4red"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ChartSVG() {
  return (
    <svg viewBox="0 0 300 80" className="w-full h-16" preserveAspectRatio="none">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 1.2, ease: "easeInOut" }}
        d="M0,60 L30,55 L60,58 L90,40 L120,42 L150,28 L180,32 L210,18 L240,22 L270,10 L300,14"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        d="M0,60 L30,55 L60,58 L90,40 L120,42 L150,28 L180,32 L210,18 L240,22 L270,10 L300,14 L300,80 L0,80 Z"
        fill="url(#g1)"
      />
    </svg>
  );
}
