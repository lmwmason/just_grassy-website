import { Newspaper, ArrowRight } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { springReveal } from "@/lib/motion-presets";
import type { TimelineEntry } from "@/types/content";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative space-y-6 sm:space-y-8">
      <div className="absolute left-[27px] sm:left-[31px] top-2 bottom-2 w-px bg-border" aria-hidden />
      {entries.map((entry, i) => {
        const Icon = entry.icon;
        return (
          <MotionDiv
            key={entry.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...springReveal, delay: i * 0.08 }}
            className="relative flex items-start gap-5 sm:gap-6"
          >
            <div className="relative z-10 flex items-center justify-center w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-2xl bg-card border border-border text-primary shrink-0 shadow-elevate">
              <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.5} />
            </div>
            <div className="pt-2 sm:pt-3">
              <h3 className="font-black text-base sm:text-lg tracking-tight">{entry.title}</h3>
              <p className="text-foreground-muted text-sm sm:text-base leading-relaxed mt-1">{entry.description}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    <Newspaper className="w-3.5 h-3.5" /> Press coverage
                  </a>
                )}
                {entry.relatedSlug && (
                  <a
                    href={`#${entry.relatedSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    {entry.relatedLabel ?? "See where this led"} <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </MotionDiv>
        );
      })}
    </div>
  );
}
