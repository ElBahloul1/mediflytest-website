"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PhoneCall } from "lucide-react";
import { navLinks, company } from "@/lib/data";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#accueil");
  const observerSet = useRef(false);

  // Shrink / add shadow once the page has scrolled a little.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link matching the section currently in view.
  useEffect(() => {
    if (observerSet.current) return;
    observerSet.current = true;

    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu overlay is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        <Link
          href="#accueil"
          className="flex min-w-0 shrink-0 items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <Logo className="h-9 w-9 shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink">
              Medi Fly
            </span>
            <span className="truncate whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-teal-600">
              Airlines Expert
            </span>
          </span>
        </Link>

        {/* Desktop nav: fixed gaps + nowrap so labels never collide at narrow desktop widths */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
                  active === link.href
                    ? "text-teal-700"
                    : "text-ink/70 hover:text-teal-700"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-teal-600"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${company.phones[0].replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-ink/70 hover:text-teal-700"
          >
            <PhoneCall className="h-4 w-4" />
            <span className="whitespace-nowrap">{company.phones[0]}</span>
          </a>
          <Link href="#contact" className="btn-primary">
            Demander un devis
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-700/20 text-teal-700 lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu: absolutely positioned against the header (which is already
          the fixed containing block), so it always starts exactly where the
          header visually ends — no hardcoded pixel offset that can drift and
          cause the menu text to overlap the page content behind it. */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-paper shadow-lift lg:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium ${
                      active === link.href
                        ? "bg-teal-50 text-teal-700"
                        : "text-ink/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <li className="mt-3 px-4">
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full"
                >
                  Demander un devis
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
