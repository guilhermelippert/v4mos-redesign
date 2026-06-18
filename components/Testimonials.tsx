"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    quote: "Em duas semanas com a V4mos encontramos um gargalo de CPA que estava custando R$ 14 mil por mês. O ROI veio no primeiro dia.",
    name: "Marina Castro",
    role: "Head de Growth · E-commerce",
    initials: "MC",
  },
  {
    quote: "O diagnóstico demorou 8 minutos e foi mais profundo que a consultoria de R$ 30 mil que contratamos ano passado.",
    name: "Rafael Lima",
    role: "Founder · SaaS B2B",
    initials: "RL",
  },
  {
    quote: "Finalmente um dashboard que minha equipe inteira entende. Os alertas de anomalia já se pagaram várias vezes.",
    name: "Juliana Reis",
    role: "CMO · Agência",
    initials: "JR",
  },
  {
    quote: "O Copilot responde perguntas sobre meus dados que antes eu gastava horas cruzando em planilhas. Mudou meu dia a dia.",
    name: "Pedro Almeida",
    role: "Marketing Manager · Fintech",
    initials: "PA",
  },
  {
    quote: "Conectamos Meta, Google e RD Station numa tarde. Pela primeira vez temos uma fonte única de verdade.",
    name: "Camila Souza",
    role: "Diretora de Marketing · Educação",
    initials: "CS",
  },
  {
    quote: "Saí do achismo. Cada decisão agora tem dado por trás. O Método V4 virou tecnologia de verdade.",
    name: "Bruno Teixeira",
    role: "CEO · Startup",
    initials: "BT",
  },
];

export default function Testimonials() {
  // Split into two rows for opposite-direction marquee
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">Histórias</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05]"
          >
            Quem usa, <span className="red-gradient-text">recomenda.</span>
          </motion.h2>
        </div>
      </div>

      {/* Marquee row 1 */}
      <div className="relative overflow-hidden mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee gap-4">
          {[...row1, ...row1, ...row1].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 — reverse */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee-rev gap-4">
          {[...row2, ...row2, ...row2].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Testimonial = { quote: string; name: string; role: string; initials: string };

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="w-[340px] sm:w-[420px] flex-shrink-0 rounded-2xl glass p-6 hover:border-v4red/30 transition-colors">
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#ef4444">
            <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
          </svg>
        ))}
      </div>
      <p className="text-sm sm:text-base text-bone/90 leading-relaxed mb-5">"{t.quote}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-v4red to-v4red-blood flex items-center justify-center font-display font-bold text-sm text-bone">
          {t.initials}
        </div>
        <div>
          <div className="font-semibold text-sm text-bone">{t.name}</div>
          <div className="text-xs text-slate-light">{t.role}</div>
        </div>
      </div>
    </div>
  );
}
