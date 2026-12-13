"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface NeedChoice {
  id: string;
  label: string;
  icon: ReactNode;
  /** Recomendación, renderizada en el servidor. */
  result: ReactNode;
}

/**
 * Parte interactiva del buscador. Las opciones son radios nativos (flechas del teclado y lector
 * de pantalla incluidos). Los resultados comparten la misma celda: el panel no cambia de alto
 * al elegir y la página no salta.
 */
export function NeedFinderChoices({ choices }: { choices: NeedChoice[] }) {
  const [selected, setSelected] = useState(choices[0].id);

  return (
    <>
      <fieldset>
        <legend className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          ¿Qué quieres resolver?
        </legend>
        <p className="mt-1 text-sm text-muted-foreground">Elige una opción y te mostramos por dónde empezar.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {choices.map(({ id, label, icon }) => (
            <label
              key={id}
              className={cn(
                "relative flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-[0.8125rem] leading-tight font-medium transition-colors sm:text-sm",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                selected === id
                  ? "border-primary bg-brand-soft text-brand-soft-foreground"
                  : "bg-background text-foreground hover:border-primary/40 hover:bg-muted",
              )}
            >
              <input
                type="radio"
                name="necesidad"
                value={id}
                checked={selected === id}
                onChange={() => setSelected(id)}
                className="sr-only"
              />
              <span aria-hidden="true" className="shrink-0 text-primary [&>svg]:size-4">
                {icon}
              </span>
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-4 grid">
        {choices.map(({ id, result }) => (
          <div
            key={id}
            inert={selected !== id}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] duration-300",
              selected === id ? "opacity-100" : "invisible translate-y-1 opacity-0",
            )}
          >
            {result}
          </div>
        ))}
      </div>
    </>
  );
}
