import type { ProjectStatus } from "@/types/content";

const STATUS_CONFIG: Record<ProjectStatus, { label: string; dot: string; text: string }> = {
  completed: { label: "Completed", dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-400" },
  "in-progress": { label: "In Progress", dot: "bg-primary", text: "text-primary" },
  "under-review": { label: "Under Review", dot: "bg-amber-500", text: "text-amber-700 dark:text-amber-400" },
  planning: { label: "Concept / Planning", dot: "bg-sky-500", text: "text-sky-700 dark:text-sky-400" },
  "early-stage": { label: "Early Stage", dot: "bg-violet-500", text: "text-violet-700 dark:text-violet-400" },
  "in-development": { label: "In Development", dot: "bg-orange-500", text: "text-orange-700 dark:text-orange-400" },
  report: { label: "Research report", dot: "bg-primary", text: "text-primary" },
  research: { label: "Research", dot: "bg-teal-500", text: "text-teal-700 dark:text-teal-400" },
  ongoing: { label: "Ongoing", dot: "bg-primary", text: "text-primary" },
};

export function StatusBadge({ status, className = "" }: { status: ProjectStatus; className?: string }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-sm border border-border shadow-sm text-[9px] sm:text-[10px] font-black uppercase tracking-widest whitespace-nowrap ${config.text} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />
      {config.label}
    </span>
  );
}
