import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { Container } from "@/components/Container";
import { HeroVisual } from "@/components/HeroVisual";
import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";

/** Servicios en la portada: lista breve para recorrer de un vistazo; el detalle está en /servicios. */
export function ServicesSection() {
  return (
    <section aria-labelledby="servicios-titulo" className="border-t py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionTitle
            id="servicios-titulo"
            title="Software para la forma en que opera tu empresa"
            description="Reunimos en un solo sistema lo que hoy depende de hojas de cálculo, correos y trabajo manual."
          />
          <Button asChild size="xl" variant="outline" className="mt-7 hidden lg:inline-flex">
            <Link href="/servicios">
              Ver todos los servicios
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
          </Button>
          <HeroVisual className="mt-4 hidden max-w-lg lg:block" />
        </div>

        <ul className="reveal divide-y overflow-hidden rounded-3xl border bg-card shadow-surface">
          {services.map(({ id, title, description, icon: Icon }) => (
            <li key={id}>
              <Link
                href={`/servicios#${id}`}
                className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-muted/70 focus-visible:-outline-offset-2 sm:px-6 sm:py-5"
              >
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-foreground">{title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{description}</span>
                </span>
                <ChevronRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
