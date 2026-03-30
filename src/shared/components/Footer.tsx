"use client";

import Image from "next/image";
import { useTranslation } from "@/shared/i18n/LanguageContext";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-12 border-t border-bone/10 bg-charcoal/82 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-charcoal/40 border border-bone/25 flex items-center justify-center overflow-hidden">
              <Image
                src="/cypmen-mark.svg"
                alt="Cypmen logo"
                width={28}
                height={28}
                className="w-7 h-7"
              />
            </div>
            <span className="font-semibold text-bone text-sm tracking-wide">
              CYPMEN<span className="text-orange-neon">.</span>vision
            </span>
          </div>
          <p className="text-bone-muted text-xs font-mono text-center leading-relaxed">
            {t.footer.credit}<br />
            {t.footer.copyright}
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-bone/8 text-mint text-[11px] font-mono border border-bone/12">
              Next.js
            </span>
            <span className="px-3 py-1 rounded-full bg-bone/8 text-lavender text-[11px] font-mono border border-bone/12">
              Canvas API
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
