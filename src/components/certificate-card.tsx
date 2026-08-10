import Image from "next/image";
import { Award } from "lucide-react";
import type { Certificate } from "@/types/content";

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <div className="snap-start shrink-0 w-56 sm:w-64 rounded-2xl border border-border bg-card overflow-hidden shadow-elevate">
      <div className="relative aspect-[4/3] w-full bg-primary/5 border-b border-border">
        {certificate.image ? (
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            sizes="256px"
            draggable={false}
            className="object-cover pointer-events-none"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Award className="w-10 h-10 text-primary/40" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5 space-y-0.5">
        <h3 className="font-black text-sm sm:text-base leading-snug tracking-tight">{certificate.title}</h3>
        <p className="text-xs text-foreground-muted font-medium">
          {certificate.issuer}
          {certificate.date ? ` · ${certificate.date}` : ""}
        </p>
      </div>
    </div>
  );
}
