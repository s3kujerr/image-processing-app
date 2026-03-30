"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "@/shared/i18n/LanguageContext";
import {
  Wrench,
  Lock,
  Sprout,
  Scan,
  Sparkles,
  Search,
  Zap,
  BarChart2,
  Palette,
  SquareDashed,
  SlidersHorizontal,
  Shapes,
  Menu,
  X,
  Globe,
  ChevronDown,
  AudioWaveform,
  Move3D,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  desc: string;
}

interface NavGroup {
  key: string;
  label: string;
  icon: React.ReactNode;
  items: NavItem[];
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const { locale, setLocale, t } = useTranslation();

  const NAV_GROUPS: NavGroup[] = [
    {
      key: "tools",
      label: t.nav.groupTools,
      icon: <Wrench className="w-4 h-4" />,
      items: [
        { href: "/steganography", label: t.nav.stegano, icon: <Lock className="w-5 h-5" />, desc: t.nav.steganoDesc },
        { href: "/agriculture", label: t.nav.agriAi, icon: <Sprout className="w-5 h-5" />, desc: t.nav.agriAiDesc },
        { href: "/document-scanner", label: t.nav.docScan, icon: <Scan className="w-5 h-5" />, desc: t.nav.docScanDesc },
        { href: "/enhancement", label: t.nav.enhance, icon: <Sparkles className="w-5 h-5" />, desc: t.nav.enhanceDesc },
        { href: "/forensics", label: t.nav.forensics, icon: <Search className="w-5 h-5" />, desc: t.nav.forensicsDesc },
      ],
    },
    {
      key: "processing",
      label: t.nav.groupProcessing,
      icon: <Zap className="w-4 h-4" />,
      items: [
        { href: "/histogram", label: t.nav.histogram, icon: <BarChart2 className="w-5 h-5" />, desc: t.nav.histogramDesc },
        { href: "/color-space", label: t.nav.colorSpace, icon: <Palette className="w-5 h-5" />, desc: t.nav.colorSpaceDesc },
        { href: "/edge-detection", label: t.nav.edgeDetect, icon: <SquareDashed className="w-5 h-5" />, desc: t.nav.edgeDetectDesc },
        { href: "/filters", label: t.nav.filters, icon: <SlidersHorizontal className="w-5 h-5" />, desc: t.nav.filtersDesc },
        { href: "/morphology", label: t.nav.morphology, icon: <Shapes className="w-5 h-5" />, desc: t.nav.morphologyDesc },
        { href: "/fft", label: t.nav.fft, icon: <AudioWaveform className="w-5 h-5" />, desc: t.nav.fftDesc },
        { href: "/transforms", label: t.nav.transforms, icon: <Move3D className="w-5 h-5" />, desc: t.nav.transformsDesc },
      ],
    },
  ];

  /* which group owns the currently-active page? */
  const activeGroupKey =
    NAV_GROUPS.find((g) => g.items.some((i) => i.href === pathname))?.key ??
    null;

  /* close everything on route change */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setActiveGroup(null);
  }, [pathname]);

  /* close on click-outside */
  useEffect(() => {
    if (!activeGroup && !mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [activeGroup, mobileOpen]);

  /* close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const toggleLocale = () => setLocale(locale === "en" ? "id" : "en");

  const toggleDropdown = (key: string) =>
    setActiveGroup((prev) => (prev === key ? null : key));

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 border-b border-bone/10 bg-charcoal/82 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => {
              setActiveGroup(null);
              setMobileOpen(false);
            }}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl border border-bone/20 bg-charcoal/40 shadow-[0_10px_24px_rgba(7,12,22,0.45)] group-hover:scale-105 transition-transform overflow-hidden">
              <Image
                src="/cypmen-mark.svg"
                alt="Cypmen logo"
                width={36}
                height={36}
                className="w-9 h-9"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-semibold text-bone tracking-wide">
                CYPMEN
              </span>
              <span className="text-[10px] font-mono text-bone/65 tracking-[0.24em] ml-0.5 uppercase">
                .vision
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {NAV_GROUPS.map((group) => {
              const isOpen = activeGroup === group.key;
              const hasActive = group.key === activeGroupKey;
              return (
                <button
                  key={group.key}
                  onClick={() => toggleDropdown(group.key)}
                  className={`
                    px-4 py-2 text-sm font-semibold rounded-full
                    transition-all duration-150 border flex items-center gap-1.5
                    ${
                      isOpen
                        ? "bg-orange-neon text-charcoal border-orange-neon shadow-[0_10px_22px_rgba(111,170,54,0.42)]"
                        : hasActive
                          ? "bg-bone/10 text-bone border-bone/30"
                          : "bg-transparent text-bone-muted border-bone/15 hover:bg-bone/10 hover:text-bone hover:border-bone/35"
                    }
                  `}
                >
                  <span className="flex items-center justify-center opacity-85">
                    {group.icon}
                  </span>
                  {group.label}
                  <ChevronDown
                    className={`w-3 h-3 ml-0.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              );
            })}

            <button
              onClick={toggleLocale}
              title={t.lang.switchTo}
              className="ml-1 px-3 py-2 text-sm font-semibold rounded-full border border-bone/20 bg-bone/10 text-bone flex items-center gap-1.5 hover:bg-bone/20 transition-all duration-150"
            >
              <Globe className="w-4 h-4" />
              {t.lang.label}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleLocale}
              title={t.lang.switchTo}
              className="rounded-full border border-bone/20 bg-bone/10 text-bone px-3 py-2 text-sm font-semibold flex items-center gap-1"
            >
              <Globe className="w-4 h-4" />
              {t.lang.label}
            </button>
            <button
              ref={mobileBtnRef}
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={t.nav.toggleMenu}
              className="rounded-full border border-orange-neon/60 bg-orange-neon px-3 py-2 text-charcoal shadow-[0_8px_20px_rgba(126,180,73,0.4)]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`
          hidden md:grid overflow-hidden
          transition-[grid-template-rows] duration-200 ease-in-out
          ${activeGroup ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
        `}
      >
        <div className="overflow-hidden">
          <div className="bg-charcoal/92 backdrop-blur-xl border-t border-bone/10">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="grid grid-cols-5 lg:grid-cols-7 gap-3">
                {NAV_GROUPS.find((g) => g.key === activeGroup)?.items.map(
                  (item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`
                          border p-3 transition-all duration-150 block rounded-xl
                          ${
                            isActive
                              ? "border-orange-neon/45 bg-orange-neon/16 text-bone shadow-[0_12px_24px_rgba(0,0,0,0.28)]"
                              : "border-bone/12 bg-bone/6 text-bone hover:bg-bone/12 hover:border-bone/25"
                          }
                        `}
                      >
                        <div className="text-2xl mb-1">{item.icon}</div>
                        <div className="font-semibold text-sm tracking-tight">
                          {item.label}
                        </div>
                        <div className="text-[11px] mt-1 text-bone-muted font-mono leading-tight">
                          {item.desc}
                        </div>
                      </Link>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={mobileMenuRef}
        className={`
          md:hidden overflow-hidden
          transition-[max-height,opacity] duration-300 ease-in-out
          bg-charcoal/95 border-t border-bone/10
          ${mobileOpen ? "max-h-200 opacity-100" : "max-h-0 opacity-0 border-t-0"}
        `}
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.key}>
            <div className="px-6 py-2 bg-bone/7 text-bone-muted text-xs font-semibold uppercase tracking-[0.18em] flex items-center gap-2">
              <span>{group.icon}</span>
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center gap-2 px-6 py-3 text-sm font-semibold
                    border-b border-bone/10
                    transition-colors duration-150
                    ${
                      isActive
                        ? "bg-orange-neon/18 text-bone"
                        : "text-bone-muted hover:bg-bone/10 hover:text-bone"
                    }
                  `}
                >
                  <span className="flex items-center justify-center opacity-80">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
