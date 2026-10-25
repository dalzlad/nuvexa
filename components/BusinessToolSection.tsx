import { ArrowUpRight, Calculator } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";

/** Herramienta digital de gestión empresarial, distinta del catálogo SaaS y de los proyectos tecnológicos. */
export function BusinessToolSection({ id = "herramienta-gestion-financiera" }: { id?: string }) {
  return (
    <section aria-labelledby={id} className="py-16 sm:py-24">
      <Container>
        <SectionTitle
          id={id}
          eyebrow="Herramienta web"
          title="Calcula costos y revisa la rentabilidad"
          description="Costos y Rentabilidad te ayuda a analizar los números de tu negocio y contar con información para tomar decisiones."
        />
        <article className="group relative mt-10 flex flex-col gap-6 overflow-hidden rounded-3xl border bg-card p-6 shadow-surface transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-elevated sm:flex-row sm:items-center sm:gap-8 sm:p-8">
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-surface"
            aria-hidden="true"
          >
            <Calculator className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">Costos y Rentabilidad</h3>
              <Badge tone="brand">Gestión financiera</Badge>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Una herramienta para calcular costos y analizar la rentabilidad de tu negocio.
            </p>
          </div>
          <a
            href="https://costosrentabilidad.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Abrir Costos y Rentabilidad; se abre en una pestaña nueva"
          >
            Explorar herramienta
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </article>
      </Container>
    </section>
  );
}
