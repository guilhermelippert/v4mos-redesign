"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  metric: string;
};

const features: Feature[] = [
  {
    title: "Diagnóstico em 10 min",
    desc: "Análise completa de mercado, concorrência e comunicação com plano de ação personalizado por IA.",
    metric: "10min",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Baseado em dados",
    desc: "Decisões embasadas em dados reais do seu negócio, atualizados diariamente e analisados por IA.",
    metric: "24/7",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    title: "Foco em resultados",
    desc: "Planos de ação claros com métricas para acompanhar o progresso do diagnóstico à execução.",
    metric: "+24%",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Alertas em tempo real",
    desc: "Receba alertas inteligentes quando algo crítico acontece em suas campanhas — antes que vire problema.",
    metric: "Real-time",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
    ),
  },
  {
    title: "IA Copilot",
    desc: "Converse com a IA sobre seus dados, peça análises, gere criativos e tome decisões mais rápidas.",
    metric: "GPT-class",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a10 10 0 0 0-3.6 19.3 5 5 0 0 0-.1 1.7l.3 2 1.9-1a6 6 0 0 1 2.4-.6A10 10 0 0 0 12 2z" />
        <circle cx="9" cy="11" r="1" fill="currentColor" />
        <circle cx="15" cy="11" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Conexão nativa",
    desc: "Meta, Google, CRM, e-commerce — tudo conectado numa única fonte de verdade para sua equipe.",
    metric: "+12 apps",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-soft/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">O Método V4</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05] mb-5"
          >
            Tudo que você precisa,
            <br />
            <span className="red-gradient-text">numa única plataforma.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-light leading-relaxed"
          >
            Democratizando o acesso ao conhecimento da V4 para impulsionar empresas do Brasil inteiro.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const px = x / r.width;
    const py = y / r.height;
    setTilt({ rx: (py - 0.5) * -8, ry: (px - 0.5) * 8 });
    setGlow({ x: px * 100, y: py * 100 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className="tilt-card group relative h-full rounded-2xl border border-bone/8 bg-ink-card/60 p-6 sm:p-7 overflow-hidden"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Glow following cursor */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(239,68,68,0.12), transparent 40%)`,
          }}
        />

        {/* Metric badge */}
        <div className="absolute top-5 right-5 font-mono text-[10px] font-bold uppercase tracking-wider text-v4red/70 bg-v4red/10 px-2 py-0.5 rounded-md border border-v4red/20">
          {feature.metric}
        </div>

        {/* Icon */}
        <div className="relative mb-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-v4red/20 to-v4red-blood/10 flex items-center justify-center text-v4red group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
            <div className="w-6 h-6">{feature.icon}</div>
          </div>
        </div>

        {/* Text */}
        <h3 className="font-display font-bold text-lg sm:text-xl text-bone mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-light leading-relaxed">{feature.desc}</p>

        {/* Bottom line accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-v4red/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}
