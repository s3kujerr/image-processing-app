"use client";

import { ModuleCard } from "@/shared/components/ModuleCard";
import { useTranslation } from "@/shared/i18n/LanguageContext";
import {
  Lock,
  Sprout,
  FileText,
  Sparkles,
  SearchCode,
  BarChart2,
  Palette,
  SquareDashed,
  SlidersHorizontal,
  Shapes,
  AudioWaveform,
  Move3D,
} from "lucide-react";

export default function HomePage() {
  const { t } = useTranslation();

  const MODULES = [
    {
      href: "/steganography",
      icon: <Lock className="w-7 h-7" />,
      title: t.modules.steganoTitle,
      description: t.modules.steganoDesc,
      tags: ["LSB", "Encode", "Decode", "Watermark"],
      accentColor: "orange" as const,
    },
    {
      href: "/agriculture",
      icon: <Sprout className="w-7 h-7" />,
      title: t.modules.agriTitle,
      description: t.modules.agriDesc,
      tags: ["TF.js", "COCO-SSD", "CCL", "Hough"],
      accentColor: "mint" as const,
    },
    {
      href: "/document-scanner",
      icon: <FileText className="w-7 h-7" />,
      title: t.modules.docScanTitle,
      description: t.modules.docScanDesc,
      tags: ["Tesseract.js", "OCR", "Multi-lang"],
      accentColor: "teal" as const,
    },
    {
      href: "/enhancement",
      icon: <Sparkles className="w-7 h-7" />,
      title: t.modules.enhanceTitle,
      description: t.modules.enhanceDesc,
      tags: ["Metrics", "Advisor", "Auto-Enhance"],
      accentColor: "lavender" as const,
    },
    {
      href: "/forensics",
      icon: <SearchCode className="w-7 h-7" />,
      title: t.modules.forensicsTitle,
      description: t.modules.forensicsDesc,
      tags: ["ELA", "Blur Map", "Noise", "EXIF"],
      accentColor: "crimson" as const,
    },
    {
      href: "/histogram",
      icon: <BarChart2 className="w-7 h-7" />,
      title: t.modules.histogramTitle,
      description: t.modules.histogramDesc,
      tags: ["Histogram", "Equalization", "RGB", "Luminance"],
      accentColor: "orange" as const,
    },
    {
      href: "/color-space",
      icon: <Palette className="w-7 h-7" />,
      title: t.modules.colorSpaceTitle,
      description: t.modules.colorSpaceDesc,
      tags: ["Grayscale", "CMYK", "HSL", "Binary"],
      accentColor: "mint" as const,
    },
    {
      href: "/edge-detection",
      icon: <SquareDashed className="w-7 h-7" />,
      title: t.modules.edgeDetectTitle,
      description: t.modules.edgeDetectDesc,
      tags: ["Sobel", "Canny", "Harris", "Laplacian"],
      accentColor: "teal" as const,
    },
    {
      href: "/filters",
      icon: <SlidersHorizontal className="w-7 h-7" />,
      title: t.modules.filtersTitle,
      description: t.modules.filtersDesc,
      tags: ["Blur", "Sharpen", "Median", "Custom"],
      accentColor: "lavender" as const,
    },
    {
      href: "/morphology",
      icon: <Shapes className="w-7 h-7" />,
      title: t.modules.morphologyTitle,
      description: t.modules.morphologyDesc,
      tags: ["Erode", "Dilate", "Open", "Region Grow"],
      accentColor: "crimson" as const,
    },
    {
      href: "/fft",
      icon: <AudioWaveform className="w-7 h-7" />,
      title: t.modules.fftTitle,
      description: t.modules.fftDesc,
      tags: ["FFT", "Low-pass", "High-pass", "Spectrum"],
      accentColor: "lavender" as const,
    },
    {
      href: "/transforms",
      icon: <Move3D className="w-7 h-7" />,
      title: t.modules.transformsTitle,
      description: t.modules.transformsDesc,
      tags: ["Resize", "Rotate", "Flip", "Crop"],
      accentColor: "orange" as const,
    },
  ];

  const heroDescription = t.home.heroDesc.split("<accent>").map((part, i) => {
    if (i === 0) return part;
    const [accent, rest] = part.split("</accent>");
    return (
      <span key={i}>
        <span className="text-orange-neon font-semibold">{accent}</span>
        {rest}
      </span>
    );
  });

  const heroCards = [
    {
      title: t.modules.enhanceTitle,
      text: t.home.tagBrowser,
      className: "bg-[#f8b4ac] text-charcoal",
    },
    {
      title: t.modules.docScanTitle,
      text: t.home.tagTFjs,
      className: "bg-[#4cd7d2] text-charcoal",
    },
    {
      title: t.modules.forensicsTitle,
      text: t.home.tagZero,
      className: "bg-[#edf2ff] text-charcoal",
    },
  ];

  return (
    <div className="relative pb-14 md:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-neon/25 blur-[110px]" />
        <div className="absolute top-48 -left-16 h-72 w-72 rounded-full bg-lavender/25 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-mint/20 blur-[110px]" />
      </div>

      <section className="px-4 pt-8 md:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-bone/15 bg-charcoal/78 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(158,246,92,0.16),transparent_45%),radial-gradient(circle_at_16%_80%,rgba(157,177,255,0.2),transparent_55%)]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <span className="inline-flex items-center rounded-full border border-bone/20 bg-bone/8 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-light">
                  {t.home.badge}
                </span>

                <h1 className="mt-6 text-5xl leading-[0.9] text-bone md:text-7xl">
                  CYPMEN
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-muted md:text-lg">
                  {heroDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#modules" className="neo-btn neo-btn-primary animate-pulse-glow">
                    Start Now
                  </a>
                  <span className="rounded-full border border-bone/20 bg-bone/8 px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-bone-muted">
                    {t.home.tagZero}
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-0 rounded-full bg-orange-neon/18 blur-3xl" />

                <div className="relative aspect-square">
                  <div className="absolute inset-[8%] rounded-full border border-bone/20 bg-[radial-gradient(circle_at_32%_28%,#465a78_0%,#1a2a40_45%,#0b1322_100%)] shadow-[inset_0_0_0_14px_rgba(9,17,29,0.65),0_24px_55px_rgba(0,0,0,0.5)]" />
                  <div className="absolute inset-[28%] rounded-full border border-bone/20 bg-[radial-gradient(circle,#9ad6ff_0%,#3f78ba_38%,#12263f_72%)] animate-pulse-glow" />
                  <div className="absolute inset-[39%] rounded-full bg-[radial-gradient(circle,#ecf9ff_0%,#85dcff_35%,#2d67ad_64%,#0a1930_100%)]" />
                  <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone shadow-[0_0_22px_rgba(173,225,255,0.9)]" />
                  <div className="absolute left-[18%] top-[20%] h-3 w-3 rounded-full bg-orange-neon/85" />
                  <div className="absolute right-[17%] top-[28%] h-2.5 w-2.5 rounded-full bg-lavender/90" />
                </div>

                <div className="mt-5 flex justify-end">
                  <span className="rounded-full border border-bone/20 bg-bone/10 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-bone-muted">
                    cypmen vision
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 grid gap-3 md:grid-cols-3">
              {heroCards.map((card, idx) => (
                <div
                  key={card.title}
                  className={`rounded-2xl border border-charcoal/20 px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.18)] ${card.className} ${
                    idx === 0 ? "md:translate-y-4" : idx === 2 ? "md:-translate-y-2" : ""
                  }`}
                >
                  <p className="text-sm font-semibold">{card.title}</p>
                  <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.12em] opacity-70">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-7 px-4">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-full border border-bone/14 bg-bone/8 backdrop-blur-sm">
          <div className="animate-marquee whitespace-nowrap py-2.5">
            {Array(4)
              .fill(t.home.marquee)
              .map((text, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs font-semibold uppercase tracking-[0.2em] text-orange-light"
                >
                  {text}
                </span>
              ))}
          </div>
        </div>
      </section>

      <section id="modules" className="mx-auto max-w-7xl px-4 py-12 md:py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl text-bone md:text-4xl">
            {t.home.modulesHeading}
          </h2>
          <span className="rounded-full border border-bone/15 bg-bone/8 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-bone-muted">
            {MODULES.length} modules
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod) => (
            <ModuleCard key={mod.href} {...mod} />
          ))}
        </div>
      </section>

      <section className="px-4">
        <div className="mx-auto max-w-7xl rounded-[1.5rem] border border-bone/12 bg-charcoal/65 p-5 backdrop-blur-sm md:p-7">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                label: t.home.techNextjs,
                desc: t.home.techNextjsDesc,
                color: "text-bone",
              },
              {
                label: t.home.techTailwind,
                desc: t.home.techTailwindDesc,
                color: "text-orange-neon",
              },
              {
                label: t.home.techTFjs,
                desc: t.home.techTFjsDesc,
                color: "text-mint",
              },
              {
                label: t.home.techCanvas,
                desc: t.home.techCanvasDesc,
                color: "text-lavender",
              },
            ].map((tech) => (
              <div
                key={tech.label}
                className="rounded-xl border border-bone/10 bg-bone/5 px-3 py-4 text-center"
              >
                <p className={`text-lg font-semibold ${tech.color}`}>{tech.label}</p>
                <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.1em] text-bone-muted">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
