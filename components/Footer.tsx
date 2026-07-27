import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { company, navLinks, departments } from "@/lib/data";
import Logo from "./Logo";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-paper">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-8 w-8" />
            <span className="font-display text-base font-semibold">
              Medi Fly
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-paper/65">
            {company.strapline}.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-amber-500 hover:text-amber-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-100">
            Navigation
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-paper/70 transition-colors hover:text-amber-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-100">
            Départements
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {departments.map((d) => (
              <li key={d.code} className="text-paper/70">
                <span className="font-mono text-xs text-amber-500">
                  {d.code}
                </span>{" "}
                {d.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-100">
            Contact
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-amber-500" />
              {company.phones[0]}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-amber-500" />
              {company.email}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-paper/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Medi Fly Airlines Expert. Tous
            droits réservés.
          </p>
          <p>Rabat · Casablanca</p>
        </div>
      </div>
    </footer>
  );
}
