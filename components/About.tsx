"use client";

import { motion } from "framer-motion";
import { departments } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function About() {
  return (
    <section id="a-propos" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <p className="eyebrow">Qui sommes-nous</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Trois départements, une seule exigence.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate">
              Medi Fly réunit sous une même bannière trois métiers de services
              aux entreprises. Chaque département déploie ses propres équipes
              formées, mais partage la même méthode : écoute du client, devis
              précis, plan de prévention avant chaque intervention, et suivi
              qualité jusqu&rsquo;à la fin de la prestation.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {departments.map((dept, i) => (
              <motion.article
                key={dept.code}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                custom={i + 1}
                variants={fadeUp}
                className="flex flex-col justify-between rounded-xl2 border border-teal-700/10 bg-white p-6 shadow-soft"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] text-amber-500">
                    {dept.code}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {dept.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {dept.summary}
                  </p>
                </div>
                <span
                  className={`mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                    dept.status === "active"
                      ? "bg-teal-50 text-teal-700"
                      : "bg-ink/5 text-slate"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      dept.status === "active" ? "bg-teal-600" : "bg-slate/60"
                    }`}
                  />
                  {dept.status === "active" ? "Détails ci-dessous" : "Sur devis"}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
