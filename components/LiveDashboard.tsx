"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function LiveDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="dashboard" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Massive background headline */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="font-display font-black text-[20vw] leading-none tracking-tighter text-bone/[0.025] whitespace-nowrap select-none">
          V4MOS
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-light">Live · dados de demonstração</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05]"
          >
            Seu marketing,
            <br />
            <span className="red-gradient-text">visível em tempo real.</span>
          </motion.h2>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl glass overflow-hidden shadow-[0_50px_150px_-30px_rgba(239,68,68,0.3)]"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-bone/8 bg-ink-soft/60">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-v4red/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="font-mono text-xs text-slate-light">app.v4mos.ai</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              sincronizado · {new Date().toLocaleDateString("pt-BR")}
            </div>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-6 grid lg:grid-cols-3 gap-4">
            {/* Big chart */}
            <div className="lg:col-span-2 rounded-2xl bg-ink-card/70 border border-bone/8 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-light">Receita atribuída</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    {inView && <Counter value={284392} prefix="R$ " />}
                    <span className="text-sm text-green-400 font-mono">↑ 24% vs. mês anterior</span>
                  </div>
                </div>
                <div className="hidden sm:flex gap-1">
                  {["7d", "30d", "90d"].map((p, i) => (
                    <span key={p} className={`text-[10px] font-mono px-2 py-1 rounded-md ${i === 1 ? "bg-v4red text-bone" : "bg-bone/5 text-slate-light"}`}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              <BigChart active={inView} />
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Channel breakdown */}
              <div className="rounded-2xl bg-ink-card/70 border border-bone/8 p-5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-light mb-3">Investimento por canal</div>
                <div className="space-y-2.5">
                  {[
                    { n: "Meta Ads", v: 45, c: "#ef4444" },
                    { n: "Google Ads", v: 28, c: "#3b82f6" },
                    { n: "TikTok", v: 15, c: "#a855f7" },
                    { n: "LinkedIn", v: 8, c: "#22c55e" },
                    { n: "Outros", v: 4, c: "#64748b" },
                  ].map((ch, i) => (
                    <div key={ch.n}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-bone/80">{ch.n}</span>
                        <span className="text-slate-light font-mono">{ch.v}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-bone/8 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${ch.v}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ background: ch.c }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anomaly card */}
              <div className="rounded-2xl bg-gradient-to-br from-v4red/12 to-ink-card/70 border border-v4red/25 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-v4red opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-v4red" />
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-v4red">Anomalia detectada</span>
                </div>
                <p className="text-sm text-bone leading-snug mb-3">
                  CTR da campanha <strong>BL-Search</strong> caiu <strong className="text-v4red">23%</strong> nas últimas 6h.
                </p>
                <button className="text-xs font-semibold text-bone bg-v4red/20 hover:bg-v4red/30 px-3 py-1.5 rounded-lg transition-colors">
                  Ver recomendação IA →
                </button>
              </div>
            </div>

            {/* Bottom KPIs */}
            <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { l: "ROAS", v: 4.7, suffix: "x", up: "+12%" },
                { l: "CAC", v: 38, prefix: "R$ ", up: "-8%" },
                { l: "Taxa conv.", v: 3.2, suffix: "%", up: "+0.4pp" },
                { l: "Tickets", v: 1847, up: "+312" },
              ].map((k, i) => (
                <motion.div
                  key={k.l}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl bg-ink-card/70 border border-bone/8 p-4"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-light">{k.l}</div>
                  <div className="font-display font-bold text-xl sm:text-2xl mt-1 text-bone">
                    {k.prefix}{inView && <Counter value={k.v} />}{k.suffix}
                  </div>
                  <div className={`text-[10px] font-mono mt-0.5 ${k.up.startsWith("-") && k.l !== "CAC" ? "text-green-400" : k.l === "CAC" ? "text-green-400" : "text-green-400"}`}>
                    {k.l === "CAC" ? "↓" : "↑"} {k.up}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const dur = 1800;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted =
    value >= 1000
      ? Math.round(display).toLocaleString("pt-BR")
      : Number.isInteger(value)
      ? Math.round(display).toString()
      : display.toFixed(1).replace(".", ",");

  return (
    <span ref={ref} className="font-display font-black text-3xl sm:text-4xl tabular-nums">
      {prefix}{formatted}{suffix}
    </span>
  );
}

function BigChart({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 600 200" className="w-full h-48 sm:h-56" preserveAspectRatio="none">
      <defs>
        <linearGradient id="big" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid */}
      {[0, 50, 100, 150].map((y) => (
        <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(248,250,252,0.04)" strokeWidth="1" />
      ))}
      <motion.path
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: 1 } : {}}
        transition={{ duration: 2, ease: "easeInOut" }}
        d="M0,160 C50,150 80,140 120,120 C160,100 200,130 240,110 C280,90 320,70 360,80 C400,90 440,50 480,40 C520,30 560,45 600,20"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <motion.path
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        d="M0,160 C50,150 80,140 120,120 C160,100 200,130 240,110 C280,90 320,70 360,80 C400,90 440,50 480,40 C520,30 560,45 600,20 L600,200 L0,200 Z"
        fill="url(#big)"
      />
      {/* Highlight dot */}
      <motion.circle
        initial={{ opacity: 0, scale: 0 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 2, type: "spring" }}
        cx="480"
        cy="40"
        r="5"
        fill="#ef4444"
      />
      <motion.circle
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : {}}
        transition={{ delay: 2.2, repeat: Infinity, repeatType: "reverse", duration: 1 }}
        cx="480"
        cy="40"
        r="10"
        fill="none"
        stroke="#ef4444"
        strokeWidth="1.5"
      />
    </svg>
  );
}
