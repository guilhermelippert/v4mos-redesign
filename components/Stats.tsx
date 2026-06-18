"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 10000, suffix: "+", label: "Diagnósticos gerados", sub: "por empreendedores brasileiros" },
  { value: 4.7, suffix: "x", label: "ROAS médio dos clientes", sub: "após 90 dias de uso", decimals: 1 },
  { value: 87, suffix: "%", label: "Chegam à meta mensal", sub: "usando o plano completo" },
  { value: 10, suffix: " min", label: "Tempo até o diagnóstico", sub: "do clique ao primeiro insight" },
];

export default function Stats() {
  return (
    <section className="relative py-20 sm:py-24 border-y border-bone/5 bg-ink-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center sm:text-left"
            >
              <div className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter red-gradient-text mb-2">
                <StatCounter value={s.value} decimals={s.decimals} />
                {s.suffix}
              </div>
              <div className="font-display font-semibold text-sm sm:text-base text-bone">{s.label}</div>
              <div className="text-xs text-slate mt-0.5">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCounter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const dur = 2000;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace(".", ",")
      : Math.round(display).toLocaleString("pt-BR");

  return <span ref={ref} className="tabular-nums">{formatted}</span>;
}
