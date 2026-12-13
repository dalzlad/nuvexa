import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { ServiceVisual } from "@/components/ServiceVisual";
import { Button } from "@/components/ui/button";
import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  /** Posición del servicio (1, 2…) para la numeración visual. */
  index: number;
  /** Invierte texto e ilustración en escritorio. */
  reverse?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

const number = (index: number) => String(index).padStart(2, "0");

/** Bloque completo de un servicio en /servicios: problema, solución, ejemplos y acciones. */
export function ServiceCard({
  service,
  index,
  reverse = false,
  headingLevel: Heading = "h3",
  className,
}: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article
      id={service.id}
      aria-labelledby={`${service.id}-titulo`}
      className={cn("reveal grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16", className)}
    >
      <div className={cn(reverse && "lg:order-2")}>
        <div className="flex items-center gap-3">
          <span
            className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground"
            aria-hidden="true"
          >
            <Icon className="size-5" />
          </span>
          <span className="font-mono text-xs tracking-[0.14em] text-muted-foreground">{number(index)}</span>
        </div>
        <Heading
          id={`${service.id}-titulo`}
          className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
        >
          {service.title}
        </Heading>

        <dl className="mt-6 grid gap-6">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">El problema</dt>
            <dd className="mt-1.5 leading-relaxed text-muted-foreground">{service.problem}</dd>
          </div>
          <div className="border-l-2 border-primary pl-4">
            <dt className="text-sm font-medium text-primary">Qué construimos</dt>
            <dd className="mt-1.5 leading-relaxed text-foreground">{service.solution}</dd>
          </div>
        </dl>

        <p className="mt-8 text-sm font-medium text-foreground">Ejemplos de aplicación</p>
        <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2" aria-label={`Ejemplos de ${service.title}`}>
          {service.examples.map((example) => (
            <li key={example} className="flex gap-2.5 text-sm leading-snug text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {example}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="xl" className="w-full sm:w-auto">
            <Link href={`/contacto?motivo=${service.id}`}>
              Cuéntanos tu caso
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
              <span className="sr-only"> sobre {service.title.toLowerCase()}</span>
            </Link>
          </Button>
          {service.demo && (
            <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
              <a href={service.demo.href} target="_blank" rel="noopener noreferrer">
                {service.demo.label}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </Button>
          )}
        </div>
      </div>

      <div
        className={cn(
          "relative isolate overflow-hidden rounded-3xl border bg-muted/70 p-6 sm:p-10",
          reverse && "lg:order-1",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dots opacity-80" />
        <div
          aria-hidden="true"
          className="absolute -right-20 -bottom-24 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,oklch(0.49_0.2_272/0.12),transparent)]"
        />
        <ServiceVisual id={service.id} className="mx-auto max-w-md" />
      </div>
    </article>
  );
}
