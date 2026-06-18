"use client";

import { motion } from "motion/react";
import { useState } from "react";

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Diagnóstico",
      tagline: "Ideal para começar a entender seu marketing",
      price: { one: 97, monthly: null },
      cta: "Começar agora",
      features: [
        "Diagnóstico completo com IA",
        "Análise de maturidade digital",
        "Análise de mercado e concorrência",
        "Matriz SWOT e análise de persona",
        "Auditoria de comunicação do site",
        "Plano de ação com objetivos SMART",
      ],
      highlighted: false,
    },
    {
      name: "Completo",
      tagline: "Para quem quer acompanhar e otimizar continuamente",
      price: { one: null, monthly: annual ? 47 : 97 },
      cta: annual ? "Assinar anual — R$ 47/mês" : "Assinar mensal — R$ 97/mês",
      features: [
        "Tudo do Plano Diagnóstico, mais:",
        "Diagnósticos ilimitados",
        "Conexão de contas (Meta, Google, CRM, E-commerce)",
        "Dashboards atualizados diariamente",
        "Alertas de anomalia por e-mail",
        "Acesso à API para consultar dados",
        "Acesso antecipado a novas features",
      ],
      highlighted: true,
    },
  ];

  return (
    <section id="planos" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] bg-v4red-blood/15 rounded-full blur-[130px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-5"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">Planos</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05] mb-4"
          >
            Escolha o plano ideal
            <br />
            para <span className="red-gradient-text">seu negócio.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-light"
          >
            Comece com o diagnóstico e evolua para acompanhar seu marketing em tempo real.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 mt-8 rounded-full glass p-1.5"
          >
            <button
              onClick={() => setAnnual(true)}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                annual ? "text-bone" : "text-slate-light"
              }`}
            >
              {annual && <motion.div layoutId="price-pill" className="absolute inset-0 rounded-full bg-v4red" />}
              <span className="relative">Anual</span>
            </button>
            <button
              onClick={() => setAnnual(false)}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                !annual ? "text-bone" : "text-slate-light"
              }`}
            >
              {!annual && <motion.div layoutId="price-pill" className="absolute inset-0 rounded-full bg-v4red" />}
              <span className="relative">Mensal</span>
            </button>
            <span className="text-[10px] font-mono uppercase text-green-400 pr-3">-50%</span>
          </motion.div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative rounded-3xl p-6 sm:p-8 overflow-hidden ${
                p.highlighted
                  ? "bg-gradient-to-br from-v4red-blood/30 via-ink-card to-ink border-2 border-v4red/40"
                  : "bg-ink-card/60 border border-bone/8"
              }`}
            >
              {p.highlighted && (
                <>
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-v4red/30 rounded-full blur-3xl" />
                  <div className="absolute top-5 right-5 text-[10px] font-mono font-bold uppercase tracking-wider bg-v4red text-bone px-3 py-1 rounded-full shadow-lg shadow-v4red/40">
                    Recomendado
                  </div>
                </>
              )}

              <div className="relative">
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-1">{p.name}</h3>
                <p className="text-sm text-slate-light mb-6">{p.tagline}</p>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-6">
                  {p.price.one !== null ? (
                    <>
                      <span className="font-display font-black text-4xl sm:text-5xl tracking-tighter">R$ {p.price.one}</span>
                      <span className="text-sm text-slate-light">pagamento único</span>
                    </>
                  ) : (
                    <>
                      <span className="font-display font-black text-4xl sm:text-5xl tracking-tighter red-gradient-text">
                        R$ {p.price.monthly}
                      </span>
                      <span className="text-sm text-slate-light">/mês{annual ? " no anual" : ""}</span>
                    </>
                  )}
                </div>

                <button
                  className={`w-full rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 mb-7 ${
                    p.highlighted
                      ? "btn-primary"
                      : "bg-bone/8 text-bone hover:bg-bone/15 border border-bone/10"
                  }`}
                >
                  {p.cta}
                </button>

                <ul className="space-y-3">
                  {p.features.map((f, fi) => (
                    <li key={fi} className={`flex items-start gap-2.5 text-sm ${fi === 0 && p.highlighted ? "font-semibold text-bone border-b border-bone/10 pb-2 mb-1" : "text-slate-light"}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" className="mt-0.5 flex-shrink-0">
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-slate mt-8"
        >
          Cancele quando quiser · Garantia de 7 dias · Pagamento seguro
        </motion.p>
      </div>
    </section>
  );
}
