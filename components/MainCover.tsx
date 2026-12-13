import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Backdrop } from "@/components/Backdrop";
import { Container } from "@/components/Container";
import { NeedFinder } from "@/components/NeedFinder";
import { Button } from "@/components/ui/button";

/** Sección principal de portada: qué hace NUVEXA y un buscador que lleva directo a la solución. */
export function MainCover() {
  return (
    <section aria-labelledby="portada-titulo" className="relative isolate overflow-hidden border-b">
      <Backdrop />

      <Container className="grid items-center gap-8 pt-9 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-24">
        <div className="animate-fade-up">
          <h1
            id="portada-titulo"
            className="text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.035em] text-foreground sm:text-6xl sm:leading-[1.02] xl:text-[4rem]"
          >
            Software que te <span className="text-gradient-brand">quita trabajo</span> de encima
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Usa hoy una de nuestras aplicaciones o cuéntanos qué proceso quieres mejorar y construimos el software
            para tu empresa.
          </p>

          {/* En móvil el buscador va justo debajo y la barra inferior ya lleva a estas páginas. */}
          <div className="mt-8 hidden gap-3 md:flex">
            <Button asChild size="xl">
              <Link href="/contacto">
                Hablemos de tu proyecto
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link href="/productos">Ver aplicaciones</Link>
            </Button>
          </div>
        </div>

        <NeedFinder className="mx-auto w-full max-w-xl lg:max-w-none" />
      </Container>
    </section>
  );
}
