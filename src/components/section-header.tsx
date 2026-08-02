interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="space-y-4 max-w-2xl">
      <p className="text-foreground/40 uppercase tracking-[0.3em] text-[10px] sm:text-xs font-bold">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">{title}</h2>
      {description && <p className="text-foreground/60 text-base sm:text-lg leading-relaxed">{description}</p>}
    </div>
  );
}
