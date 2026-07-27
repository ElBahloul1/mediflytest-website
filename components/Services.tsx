"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import {
  Factory,
  Building2,
  RectangleHorizontal,
  HardHat,
  ShieldCheck,
  Flame,
} from "lucide-react";
import { cleaningServices } from "@/lib/data";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  industriel: Factory,
  bureaux: Building2,
  facades: RectangleHorizontal,
  chantier: HardHat,
  desinfection: ShieldCheck,
  extraction: Flame,
};

export default function Services() {
  return (
    <section id="services" className="bg-teal-50/60 py-24 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Département Nettoyage · NTY</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Une gamme large pour répondre à vos besoins.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate">
            Nos agents interviennent dans le tertiaire — restaurants, hôtels,
            grandes surfaces, commerces, musées — comme dans l&rsquo;industrie,
            partout au Maroc. Prestation haut de gamme, produits nettoyants
            écologiques, équipes formées directement sur le lieu
            d&rsquo;intervention.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cleaningServices.map((service, i) => {
            const Icon = icons[service.id] ?? Factory;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group flex flex-col rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-teal-700/5 transition-shadow duration-300 hover:shadow-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-700 text-white transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {service.description}
                </p>
                {service.points && (
                  <ul className="mt-4 space-y-2 border-t border-ink/5 pt-4">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-sm leading-snug text-slate"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
