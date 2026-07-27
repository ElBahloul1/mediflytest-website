"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlaneTakeoff } from "lucide-react";
import { departments } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-teal-900 pb-24 pt-32 text-paper sm:pt-40"
    >
      {/* hex texture, echoing the source deck's background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 0 L56 16 L56 50 L28 66 L0 50 L0 16 Z' fill='none' stroke='%23F3F7F6' stroke-opacity='0.08' stroke-width='1.2'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow text-teal-100"
        >
          Nettoyage · Événementiel · Aérien
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Votre partenaire polyvalent en services aux entreprises.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-paper/75 sm:text-lg"
        >
          Medi Fly déploie trois départements complémentaires — nettoyage
          professionnel, événementiel et expertise aérienne — avec la même
          exigence de rigueur, de réactivité et de qualité, partout au Maroc.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="btn-primary bg-amber-500 hover:bg-amber-600">
            Demander un devis
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#services"
            className="btn-secondary border-paper/25 bg-transparent text-paper hover:bg-paper/10"
          >
            Découvrir nos départements
          </a>
        </motion.div>

        {/* Signature: an airline-style route line linking the three departments */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 hidden sm:block"
        >
          <svg
            viewBox="0 0 900 90"
            className="w-full max-w-3xl"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="30"
              y1="45"
              x2="870"
              y2="45"
              stroke="#F3F7F6"
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="2 10"
              className="animate-dash"
            />
            {departments.map((d, i) => (
              <g key={d.code} transform={`translate(${30 + i * 420}, 45)`}>
                <circle r="5" fill="#E2661C" />
                <circle r="10" fill="none" stroke="#E2661C" strokeOpacity="0.4" />
                <text
                  y="-22"
                  textAnchor="middle"
                  className="fill-paper font-mono text-[13px] tracking-widest"
                >
                  {d.code}
                </text>
                <text
                  y="34"
                  textAnchor="middle"
                  className="fill-paper/70 font-body text-[13px]"
                >
                  {d.name}
                </text>
              </g>
            ))}
            <PlaneIcon />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

function PlaneIcon() {
  return (
    <g className="animate-[dash_6s_linear_infinite]">
      <foreignObject x="410" y="20" width="20" height="20">
        <PlaneTakeoff className="h-5 w-5 text-amber-500" />
      </foreignObject>
    </g>
  );
}
