"use client";

import { useTranslation } from "@/shared/i18n/LanguageContext";

interface ResultDisplayProps {
  title: string;
  children: React.ReactNode;
  status?: "idle" | "processing" | "done" | "error";
  onDownload?: () => void;
}

export function ResultDisplay({
  title,
  children,
  status = "idle",
  onDownload,
}: ResultDisplayProps) {
  const { t } = useTranslation();

  const STATUS_CONFIG = {
    idle: { label: t.resultDisplay.waiting, color: "bg-bone/10 text-bone-muted border-bone/20" },
    processing: { label: t.resultDisplay.processing, color: "bg-orange-neon text-charcoal border-orange-neon animate-pulse" },
    done: { label: t.resultDisplay.complete, color: "bg-mint/20 text-mint border-mint/35" },
    error: { label: t.resultDisplay.error, color: "bg-crimson/20 text-crimson border-crimson/45" },
  };

  const statusConf = STATUS_CONFIG[status];

  return (
    <div className="neo-card">
      <div className="flex items-center justify-between p-4 border-b border-bone/12 bg-charcoal/65">
        <h3 className="font-semibold text-bone uppercase tracking-[0.12em] text-sm">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-1 text-[11px] font-mono uppercase rounded-full border ${statusConf.color}`}
          >
            {statusConf.label}
          </span>
          {status === "done" && onDownload && (
            <button
              onClick={onDownload}
              className="neo-btn neo-btn-primary text-xs px-2 py-1"
            >
              {t.resultDisplay.save}
            </button>
          )}
        </div>
      </div>

      <div className="p-4">{children}</div>
    </div>
  );
}
