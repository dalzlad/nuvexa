import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { NeedFinderChoices } from "@/components/NeedFinderChoices";
import { Button } from "@/components/ui/button";
import { needs, type Need } from "@/content/needs";
import { cn } from "@/lib/utils";

function NeedResult({ need }: { need: Need }) {
  const isApp = need.kind === "app";
  const title = isApp ? need.app.name : need.service.title;
  const text = isApp ? need.app.headline : need.service.description;

  return (
    <div className="flex h-full flex-col rounded-2xl bg-ink p-5 text-ink-foreground">
      <p className="text-xs font-medium text-brand-sky">
        {isApp ? "Aplicación lista para usar" : "Lo construimos contigo"}
      </p>
      <p className="mt-1.5 text-xl font-semibold tracking-tight">{title}</p>
      <p className="mt-1.5 mb-5 text-sm leading-relaxed text-ink-muted">{text}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button asChild size="xl" className="bg-white text-ink shadow-none hover:bg-white/90 dark:text-ink">
          {isApp ? (
            <a href={need.app.action.href} target="_blank" rel="noopener noreferrer">
              Abrir aplicación
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              <span className="sr-only"> {title} (se abre en una pestaña nueva)</span>
            </a>
          ) : (
            <Link href={`/contacto?motivo=${need.service.id}`}>
              Cuéntanos tu caso
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
          )}
        </Button>
        <Link
          href={isApp ? `/productos#${need.app.id}` : `/servicios#${need.service.id}`}
          className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white"
        >
          Ver detalles<span className="sr-only"> de {title}</span>
        </Link>
      </div>
    </div>
  );
}

/** Buscador guiado de la portada: de una necesidad a la aplicación o el servicio que la resuelve. */
export function NeedFinder({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-3xl border bg-card p-4 shadow-elevated sm:p-6", className)}>
      <NeedFinderChoices
        choices={needs.map((need) => {
          const Icon = need.icon;
          return {
            id: need.kind === "app" ? need.app.id : need.service.id,
            label: need.label,
            icon: <Icon />,
            result: <NeedResult need={need} />,
          };
        })}
      />
    </div>
  );
}
