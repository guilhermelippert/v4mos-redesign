"use client";

import { motion } from "motion/react";

export default function FinalCTA() {
  return (
    <section className="relative py-32 sm:py-48 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[60vh] bg-v4red/25 rounded-full blur-[160px] animate-glow-pulse" />
        <div className="absolute top-0 left-0 w-[50vw] h-[50vh] bg-v4red-blood/15 rounded-full blur-[140px] animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-v4red-deep/15 rounded-full blur-[140px] animate-float-rev" />
      </div>

      <div className="absolute inset-0 grid-bg z-[1] opacity-50" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass-red px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-v4red opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-v4red" />
          </span>
          <span className="text-xs font-medium tracking-wide text-slate-light">2026 começa agora</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black tracking-tighter text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-6"
        >
          Pronto para
          <br />
          <span className="gradient-text">transformar</span> seu marketing?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-xl text-base sm:text-lg md:text-xl text-slate-light leading-relaxed mb-10"
        >
          Escolha o plano ideal e comece a usar o Método V4 para impulsionar seus resultados.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a href="#planos" className="btn-primary rounded-xl px-8 py-4 text-base font-semibold inline-flex items-center justify-center gap-2">
            Ver planos
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#" className="btn-ghost rounded-xl px-8 py-4 text-base font-semibold inline-flex items-center justify-center gap-2">
            Falar com especialista
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-10 text-xs text-slate"
        >
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Garantia de 7 dias
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Cancele quando quiser
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Setup em minutos
          </span>
        </motion.div>
      </div>
    </section>
  );
}
