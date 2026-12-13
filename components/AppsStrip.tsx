import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { webApps } from "@/content/apps";

/** Aplicaciones en la portada: versión breve de AppsSection; cada tarjeta abre la aplicación. */
export function AppsStrip() {
  return (
    <section aria-labelledby="aplicaciones-titulo" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            id="aplicaciones-titulo"
            title="Aplicaciones listas para usar"
            description="Ábrelas desde el celular o el computador, sin instalar nada."
          />
          <Link
            href="/productos"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-medium text-primary md:self-auto"
          >
            Ver qué incluye cada una
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="reveal-stagger mt-6 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {webApps.map(({ id, name, headline, icon: Icon, action }) => (
            <li key={id}>
              <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full gap-4 rounded-2xl border bg-card p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-surface focus-visible:rounded-2xl active:bg-muted lg:flex-col lg:p-6"
              >
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center justify-between gap-2 font-semibold tracking-tight text-foreground">
                    {name}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-muted-foreground">{headline}</span>
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
