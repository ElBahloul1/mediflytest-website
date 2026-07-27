"use client";

import { motion } from "framer-motion";
import { values } from "@/lib/data";

export default function Values() {
  return (
    <section id="valeurs" className="relative overflow-hidden bg-teal-900 py-24 text-paper sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 0 L56 16 L56 50 L28 66 L0 50 L0 16 Z' fill='none' stroke='%23F3F7F6' stroke-opacity='0.08' stroke-width='1.2'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <p className="eyebrow text-teal-100">Nos valeurs</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ce qui guide chaque intervention.
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl2 bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-teal-900 p-7"
            >
              <span className="font-display text-2xl font-semibold text-amber-500">
                {value.label}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-paper/70">
                {value.text}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 font-display text-lg italic text-paper/85">
          Nos équipes sont à votre disposition pour vous établir un devis.
        </p>
      </div>
    </section>
  );
}
