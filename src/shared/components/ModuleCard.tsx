"use client";

import Link from "next/link";
import { useTranslation } from "@/shared/i18n/LanguageContext";

interface ModuleCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  accentColor?: "orange" | "teal" | "mint" | "lavender" | "crimson";
}

const ACCENT_MAP = {
  orange: "from-orange-neon/95 to-orange-light/95",
  teal: "from-mint/75 to-teal-mid/95",
  mint: "from-mint/95 to-teal-mid/95",
  lavender: "from-lavender/95 to-bone/80",
  crimson: "from-crimson/95 to-orange-light/70",
};

const TAG_COLORS = {
  orange: "bg-orange-neon/12 text-orange-neon border-orange-neon/35",
  teal: "bg-mint/10 text-mint border-mint/30",
  mint: "bg-mint/10 text-mint border-mint/30",
  lavender: "bg-lavender/12 text-lavender border-lavender/35",
  crimson: "bg-crimson/12 text-crimson border-crimson/35",
};

export function ModuleCard({
  href,
  icon,
  title,
  description,
  tags,
  accentColor = "orange",
}: ModuleCardProps) {
  const { t } = useTranslation();

  return (
    <Link href={href} className="block group">
      <div className="h-full overflow-hidden rounded-[1.1rem] border border-bone/12 bg-charcoal/72 shadow-[0_16px_40px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-transform duration-200 group-hover:-translate-y-1">
        <div
          className={`h-1.5 bg-gradient-to-r ${ACCENT_MAP[accentColor]}`}
        />

        <div className="p-6 flex flex-col flex-1">
          <div className="mb-4 w-fit rounded-xl border border-bone/15 bg-bone/8 p-3 text-bone transition-transform duration-200 group-hover:scale-105">
            {icon}
          </div>

          <h3 className="text-xl text-bone mb-2">
            {title}
          </h3>

          <p className="text-bone-muted text-sm leading-relaxed flex-1 mb-4">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 text-[11px] font-mono uppercase rounded-full border ${TAG_COLORS[accentColor]}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="neo-btn neo-btn-primary text-sm text-center justify-center w-full">
            {t.modules.launchModule}
          </div>
        </div>
      </div>
    </Link>
  );
}
