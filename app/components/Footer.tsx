"use client";

import { navLinks } from "./navLinks";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-brand-950 to-black text-cream/70 py-14 border-t border-cream/5 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 grain pointer-events-none opacity-30" />
      <div aria-hidden="true" className="orb orb-brand w-72 h-72 -top-32 left-1/4 opacity-30" />

      <div className="container-x relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <a href="/" aria-label="NoamG — עמוד הבית" className="flex flex-col items-start gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/noamg-wordmark-white.png"
              alt="NoamG"
              width={802}
              height={283}
              className="h-12 w-auto"
            />
            <span className="text-xs text-cream/65">
              משפכי לידים ואתרים לעסקים
            </span>
          </a>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="ניווט תחתון">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                className="hover:text-cream transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              className="text-accent hover:text-accent-bright transition-colors font-semibold"
            >
              צור קשר{" "}
              <span aria-hidden="true">←</span>
            </a>
          </nav>
        </div>

        {/* Legal links — separate row for clarity */}
        <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-cream/70" aria-label="קישורים משפטיים">
            <a
              href="/accessibility"
              className="hover:text-cream transition-colors underline-offset-4 hover:underline"
            >
              הצהרת נגישות
            </a>
            <span aria-hidden="true" className="text-cream/30">·</span>
            <a
              href="/terms"
              className="hover:text-cream transition-colors underline-offset-4 hover:underline"
            >
              תנאי שימוש
            </a>
          </nav>

          <div className="flex flex-col gap-1 text-xs text-cream/65 md:items-end">
            <div>© {new Date().getFullYear()} גמליאל נועם (NoamG), עוסק פטור. כל הזכויות שמורות.</div>
            <div>
              טלפון:{" "}
              <a href="tel:+972545363118" dir="ltr" className="hover:text-cream transition-colors">
                054-5363118
              </a>
              {" · "}
              דוא״ל:{" "}
              <a href="mailto:info@noamg.co.il" dir="ltr" className="hover:text-cream transition-colors">
                info@noamg.co.il
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
