"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const steps = [
  {
    n: "01",
    title: "Faça o diagnóstico",
    desc: "Responda perguntas estratégicas sobre seu negócio. Em menos de 10 minutos, a IA gera uma análise completa.",
    tag: "10 min",
  },
  {
    n: "02",
    title: "Crie seu plano",
    desc: "Insights viram ações. Defina objetivos, prioridades e responsáveis em um roadmap claro.",
    tag: "Auto",
  },
  {
    n: "03",
    title: "Conecte e acompanhe",
    desc: "Integre Meta, Google, CRM e e-commerce. Dashboards atualizados diariamente, sem trabalho manual.",
    tag: "+12 apps",
  },
  {
    n: "04",
    title: "Otimize continuamente",
    desc: "Alertas de anomalia, IA Copilot e recomendações para melhorar resultados todo dia.",
    tag: "Loop",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="como-funciona" className="relative py-24 sm:py-32 bg-ink-soft/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">Fluxo</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05]"
          >
            Como <span className="red-gradient-text">funciona</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-light leading-relaxed mt-4"
          >
            Do diagnóstico à otimização contínua — em quatro passos.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Vertical track */}
          <div className="absolute left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-bone/10" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-v4red via-v4red-deep to-v4red-blood"
          />

          <div className="space-y-10 sm:space-y-16">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center gap-6 sm:gap-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Node */}
                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 z-10">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-ink border-2 border-v4red flex items-center justify-center font-display font-black text-v4red shadow-[0_0_30px_rgba(239,68,68,0.4)]">
                      {s.n}
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-v4red animate-ping opacity-30" style={{ animationDuration: "3s" }} />
                  </div>
                </div>

                {/* Card */}
                <div className={`pl-20 sm:pl-0 sm:w-1/2 ${i % 2 === 0 ? "sm:pr-16 sm:text-right" : "sm:pl-16"}`}>
                  <div className="tilt-card inline-block w-full rounded-2xl border border-bone/8 bg-ink-card/60 p-5 sm:p-6 text-left">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-bone">{s.title}</h3>
                      <span className="font-mono text-[10px] font-bold uppercase text-v4red/80 bg-v4red/10 px-2 py-0.5 rounded-md">
                        {s.tag}
                      </span>
                    </div>
                    <p className="text-sm text-slate-light leading-relaxed">{s.desc}</p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
