interface PageHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accentColor?: string;
}

export function PageHeader({
  icon,
  title,
  subtitle,
  accentColor = "bg-orange-neon",
}: PageHeaderProps) {
  return (
    <div className="border-b border-bone/10 bg-charcoal/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 ${accentColor} rounded-2xl border border-bone/20 flex items-center justify-center text-charcoal shadow-[0_12px_24px_rgba(0,0,0,0.22)]`}
          >
            {icon}
          </div>
          <div>
            <h1 className="text-3xl text-bone tracking-tight">
              {title}
            </h1>
            <p className="text-bone-muted text-sm font-mono mt-1 uppercase tracking-[0.1em]">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
