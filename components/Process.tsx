"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Notre méthode</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Un process clair, du premier appel au suivi qualité.
          </h2>
        </div>

        <div className="relative mt-14">
          {/* connecting line — real sequence, so a numbered flight-log style track fits the content */}
          <div
            className="absolute left-[27px] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-teal-700/30 via-teal-700/15 to-transparent sm:block"
            aria-hidden
          />
          <ol className="space-y-10">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-teal-700/20 bg-white font-mono text-sm font-medium text-teal-700 shadow-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
