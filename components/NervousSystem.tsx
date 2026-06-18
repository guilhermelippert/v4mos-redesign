"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * "O Sistema Nervoso do seu Marketing"
 * Animated neural-network SVG that pulses and connects nodes.
 */
export default function NervousSystem() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => (p + 1) % 100), 120);
    return () => clearInterval(t);
  }, []);

  const nodes = [
    { x: 50, y: 50, label: "V4 IA", main: true },
    { x: 15, y: 20, label: "Diagnóstico" },
    { x: 85, y: 25, label: "Planejamento" },
    { x: 20, y: 80, label: "Dashboards" },
    { x: 82, y: 78, label: "Alertas" },
    { x: 50, y: 12, label: "Meta" },
    { x: 50, y: 90, label: "Google" },
    { x: 10, y: 50, label: "CRM" },
    { x: 90, y: 52, label: "E-commerce" },
  ];

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] bg-v4red-blood/15 rounded-full blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 mb-6"
            >
              <span className="text-[10px] font-mono uppercase tracking-widest text-v4red">Conceito</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl leading-[1.05] mb-6"
            >
              O <span className="red-gradient-text">sistema nervoso</span> do seu marketing.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg text-slate-light leading-relaxed mb-8 max-w-lg"
            >
              Cada campanha, cada métrica, cada decisão — conectada e processada em tempo real.
              Como neurônios disparando juntos, seus dados ganham inteligência.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-3"
            >
              {[
                "Sinais conectados automaticamente",
                "Resposta inteligente a cada anomalia",
                "Sinergia entre diagnóstico e execução",
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-5 h-5 rounded-full bg-v4red/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-v4red animate-pulse" />
                    </div>
                  </div>
                  <span className="text-sm sm:text-base text-bone/90">{t}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: neural network */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square max-w-xl mx-auto w-full"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Connections */}
              {nodes.filter((n) => !n.main).map((n, i) => (
                <g key={`line-${i}`}>
                  <line
                    x1={50}
                    y1={50}
                    x2={n.x}
                    y2={n.y}
                    stroke="rgba(239,68,68,0.25)"
                    strokeWidth="0.3"
                  />
                  {/* Pulse dot traveling along the line */}
                  <circle
                    cx={50 + (n.x - 50) * (pulse / 100)}
                    cy={50 + (n.y - 50) * (pulse / 100)}
                    r="0.6"
                    fill="#ef4444"
                    opacity={pulse < 95 ? 0.9 : 0}
                  />
                </g>
              ))}

              {/* Cross-connections between outer nodes */}
              {[
                [1, 2], [2, 4], [4, 3], [3, 1],
                [5, 1], [5, 2], [6, 3], [6, 4],
              ].map(([a, b], i) => (
                <line
                  key={`cross-${i}`}
                  x1={nodes[a].x}
                  y1={nodes[a].y}
                  x2={nodes[b].x}
                  y2={nodes[b].y}
                  stroke="rgba(248,250,252,0.05)"
                  strokeWidth="0.2"
                />
              ))}

              {/* Nodes */}
              {nodes.map((n, i) => (
                <g key={`node-${i}`}>
                  {n.main ? (
                    <>
                      <circle cx={n.x} cy={n.y} r="6" fill="rgba(239,68,68,0.15)">
                        <animate attributeName="r" values="6;8;6" dur="3s" repeatCount="indefinite" />
                      </circle>
                      <circle cx={n.x} cy={n.y} r="3.5" fill="#ef4444" />
                      <circle cx={n.x} cy={n.y} r="1.5" fill="#fff" />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="2.2"
                        fill="rgba(10,10,10,1)"
                        stroke="rgba(239,68,68,0.6)"
                        strokeWidth="0.4"
                      />
                      <circle cx={n.x} cy={n.y} r="0.9" fill="#f8fafc" opacity="0.8" />
                    </>
                  )}
                </g>
              ))}
            </svg>

            {/* Labels (positioned over SVG) */}
            {nodes.map((n, i) => (
              <div
                key={`label-${i}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] sm:text-xs font-mono text-slate-light whitespace-nowrap"
                style={{ left: `${n.x}%`, top: `${n.y + (n.main ? 9 : 6)}%` }}
              >
                {n.label}
              </div>
            ))}

            {/* Rotating ring */}
            <div className="absolute inset-[15%] rounded-full border border-v4red/20 animate-spin-slow" />
            <div className="absolute inset-[25%] rounded-full border border-dashed border-bone/10 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "60s" }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
