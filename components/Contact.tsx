"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { company } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Parlons de votre besoin.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate">
            Nos équipes reviennent vers vous rapidement pour évaluer vos
            besoins et vous établir un devis précis.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Direct details + president */}
          <div className="lg:col-span-2">
            <div className="rounded-xl2 bg-white p-7 shadow-soft ring-1 ring-teal-700/5">
              <p className="font-display text-lg font-semibold text-ink">
                M. le Président
              </p>
              <p className="text-teal-700">{company.president}</p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span className="text-slate">
                    {company.phones.join(" / ")}
                    <br />
                    {company.landlines.join(" / ")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <a
                    href={`mailto:${company.email}`}
                    className="text-slate hover:text-teal-700"
                  >
                    {company.email}
                  </a>
                </li>
              </ul>

              <div className="mt-6 space-y-4 border-t border-ink/5 pt-6">
                {company.offices.map((office) => (
                  <div key={office.city} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <p className="text-sm text-slate">
                      <span className="font-medium text-ink">
                        {office.city} —{" "}
                      </span>
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl2 shadow-soft ring-1 ring-teal-700/5">
              <iframe
                title="Medi Fly — Casablanca"
                src="https://www.google.com/maps?q=18+rue+Oumaima+Sayah+Casablanca&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-xl2 bg-white p-7 shadow-soft ring-1 ring-teal-700/5 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nom complet" name="name" required />
              <Field label="Téléphone" name="phone" type="tel" required />
              <Field
                label="Email"
                name="email"
                type="email"
                required
                className="sm:col-span-2"
              />
              <Field
                label="Entreprise"
                name="company"
                className="sm:col-span-2"
              />
              <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
                <span className="font-medium text-ink">Votre message</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="rounded-lg border border-ink/10 bg-paper px-3.5 py-2.5 text-ink outline-none transition-colors focus:border-teal-600"
                  placeholder="Décrivez votre besoin (type de site, surface, fréquence...)"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary mt-6 w-full sm:w-auto"
            >
              {status === "sent" ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message envoyé
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Envoi en cours..." : "Envoyer"}
                </>
              )}
            </button>

            {status === "error" && (
              <p className="mt-3 text-sm text-red-600">
                Une erreur est survenue. Contactez-nous directement par
                téléphone ou email en attendant.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm ${className}`}>
      <span className="font-medium text-ink">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-lg border border-ink/10 bg-paper px-3.5 py-2.5 text-ink outline-none transition-colors focus:border-teal-600"
      />
    </label>
  );
}
