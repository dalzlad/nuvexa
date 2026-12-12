import { ArrowUpRight, Check } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { webApps } from "@/content/apps";

/** Aplicaciones web publicadas (content/apps.ts), que se abren en su propio sitio. */
export function AppsSection({ id = "aplicaciones" }: { id?: string }) {
  return (
    <section aria-labelledby={id} className="py-16 sm:py-24" data-hide-mobile-cta>
      <Container>
        <SectionTitle
          id={id}
          eyebrow="Aplicaciones"
          title="Listas para usar hoy"
          description="Aplicaciones web creadas por NUVEXA para tareas concretas. Ábrelas desde el celular o el computador, sin instalar nada."
        />
        <ul className="reveal-stagger mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
          {webApps.map(({ id: appId, name, category, headline, audience, features, icon: Icon, action, preview }) => (
            <li key={appId} id={appId}>
              <article
                aria-labelledby={`${appId}-nombre`}
                className="flex h-full flex-col rounded-2xl border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-surface sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-surface"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3
                      id={`${appId}-nombre`}
                      className="text-lg leading-tight font-semibold tracking-tight text-foreground sm:text-xl"
                    >
                      {name}
                    </h3>
                    <Badge tone="brand" className="mt-1.5">
                      {category}
                    </Badge>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed text-foreground">{headline}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">Para:</span> {audience}.
                </p>

                <ul className="mt-5 mb-7 space-y-2.5 border-t pt-5">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild size="xl">
                    <a href={action.href} target="_blank" rel="noopener noreferrer">
                      {action.label}
                      <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </Button>
                  {preview && (
                    <Button asChild size="xl" variant="outline">
                      <a href={preview.href} target="_blank" rel="noopener noreferrer">
                        {preview.label}
                        <span className="sr-only"> en {name} (se abre en una pestaña nueva)</span>
                      </a>
                    </Button>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
