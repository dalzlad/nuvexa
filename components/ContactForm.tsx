"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, Check, Info, Loader2, Mail } from "lucide-react";
import Link from "next/link";

import { submitContact, type ContactFormState } from "@/app/contacto/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interestLabelFrom, type InterestOption } from "@/lib/interest";
import { HONEYPOT_FIELD, leadLimits, readLead, SUBMISSION_ID_FIELD, type Lead, type LeadField } from "@/lib/lead-form";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { status: "idle" };

// Campos: 48px de alto en móvil (área táctil cómoda) y 44px desde sm.
const controlClass =
  "bg-background shadow-xs transition-[border-color,box-shadow] hover:border-foreground/25 focus-visible:border-primary focus-visible:ring-primary/15";
const fieldClass = cn("h-12 px-3.5 text-base sm:h-11 sm:text-sm", controlClass);

/** Orden visual de los campos. */
const fieldOrder: LeadField[] = ["interest", "message", "name", "company", "email", "phone"];

function buildMailto(contactEmail: string, interestOptions: InterestOption[], lead: Lead) {
  const interestLabel = (value: string) => interestLabelFrom(interestOptions, value);
  const lines = [
    `Nombre: ${lead.name}`,
    lead.company ? `Empresa: ${lead.company}` : null,
    `Correo: ${lead.email}`,
    lead.phone ? `Teléfono: ${lead.phone}` : null,
    `Necesidad: ${interestLabel(lead.interest)}`,
    "",
    lead.message,
  ].filter((line) => line !== null);
  const subject = `Solicitud: ${interestLabel(lead.interest)}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * `contactEmail` llega desde el servidor (site.email): CONTACT_EMAIL no existe en el navegador.
 * `interestOptions` también llega desde el servidor (content/contact.ts), para no incluir el
 * catálogo de productos en el JavaScript del navegador.
 */
export function ContactForm({
  contactEmail,
  interestOptions,
  defaultInterest = "",
}: {
  contactEmail: string;
  interestOptions: InterestOption[];
  defaultInterest?: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [interest, setInterest] = useState(defaultInterest);
  const formRef = useRef<HTMLFormElement>(null);

  const values = "values" in state ? state.values : undefined;
  const errors = state.status === "invalid" ? state.fieldErrors : {};

  // Tras un error de validación, lleva a la persona al primer campo que debe corregir.
  useEffect(() => {
    if (state.status !== "invalid") return;
    const first = fieldOrder.find((name) => state.fieldErrors[name]);
    if (first) document.getElementById(first)?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div role="status" className="relative isolate overflow-hidden rounded-3xl border bg-card p-8 shadow-elevated sm:p-10">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-[radial-gradient(closest-side,oklch(0.52_0.13_155/0.16),transparent)]"
        />
        <span className="flex size-12 items-center justify-center rounded-2xl bg-success text-white shadow-surface">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">Recibimos tu solicitud</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">Te responderemos al correo que nos indicaste.</p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
        >
          Volver al inicio
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const fieldProps = (name: LeadField) => ({
    id: name,
    name,
    defaultValue: values?.[name],
    maxLength: leadLimits[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const fieldError = (name: LeadField) =>
    errors[name] && (
      <p id={`${name}-error`} className="flex items-start gap-1.5 text-sm text-destructive">
        <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        {errors[name]}
      </p>
    );

  return (
    <form
      ref={formRef}
      action={formAction}
      // Con JavaScript, el envío se hace aquí y no por `action`: así React no restablece el formulario
      // al responder y lo que la persona escribió o eligió no se pierde tras un error.
      // Sin JavaScript (antes de hidratar), `action` sigue enviando el formulario.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="relative rounded-3xl border bg-card p-5 shadow-elevated sm:p-8 lg:p-10" aria-describedby="form-nota">
      {/* Al reintentar se reenvía el mismo identificador para que el destino pueda descartar duplicados. */}
      {"submissionId" in state && state.submissionId && (
        <input type="hidden" name={SUBMISSION_ID_FIELD} value={state.submissionId} />
      )}
      {/* Campo trampa para bots: fuera de la vista y oculto para lectores de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>No completes este campo</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset
        id="interest"
        tabIndex={-1}
        aria-describedby={errors.interest ? "interest-error" : undefined}
        className="outline-none"
      >
        <legend className="mb-4 flex w-full items-center gap-3 text-base font-semibold tracking-tight text-foreground">
          <span className="font-mono text-xs font-medium text-primary" aria-hidden="true">
            1
          </span>
          ¿Qué necesitas?
        </legend>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((option) => {
            const checked = interest === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  "relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm leading-tight font-medium transition-colors",
                  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                  checked
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-foreground hover:border-primary/40 hover:bg-muted",
                )}
              >
                <input
                  type="radio"
                  name="interest"
                  value={option.value}
                  checked={checked}
                  onChange={() => setInterest(option.value)}
                  required
                  className="sr-only"
                />
                {option.label}
              </label>
            );
          })}
        </div>
        <div className="mt-2">{fieldError("interest")}</div>
      </fieldset>

      <div className="mt-8 grid content-start gap-2">
        <Label htmlFor="message" className="mb-2 gap-3 text-base font-semibold tracking-tight">
          <span className="font-mono text-xs font-medium text-primary" aria-hidden="true">
            2
          </span>
          Cuéntanos tu caso
        </Label>
        <Textarea
          {...fieldProps("message")}
          rows={4}
          className={cn("min-h-32 px-3.5 py-3 text-base sm:text-sm", controlClass)}
          placeholder="Qué haces hoy, qué te quita tiempo y qué te gustaría lograr."
          required
        />
        {fieldError("message")}
      </div>

      <fieldset className="mt-9 grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 flex w-full items-center gap-3 text-base font-semibold tracking-tight text-foreground">
          <span className="font-mono text-xs font-medium text-primary" aria-hidden="true">
            3
          </span>
          ¿Dónde te respondemos?
        </legend>
        <div className="grid content-start gap-2">
          <Label htmlFor="name">Nombre</Label>
          <Input {...fieldProps("name")} className={fieldClass} autoComplete="name" required />
          {fieldError("name")}
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="company">
            Empresa <span className="font-normal text-muted-foreground">(opcional)</span>
          </Label>
          <Input {...fieldProps("company")} className={fieldClass} autoComplete="organization" />
          {fieldError("company")}
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input {...fieldProps("email")} type="email" className={fieldClass} autoComplete="email" required />
          {fieldError("email")}
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="phone">
            Teléfono <span className="font-normal text-muted-foreground">(opcional)</span>
          </Label>
          <Input {...fieldProps("phone")} type="tel" className={fieldClass} autoComplete="tel" />
          {fieldError("phone")}
        </div>
      </fieldset>

      {(state.status === "not-configured" || state.status === "failed" || state.status === "rate-limited") && values && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-amber-600/20 bg-amber-50 p-4 sm:p-5 dark:border-amber-400/20 dark:bg-amber-400/10">
          <Info className="mt-0.5 size-5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <p className="font-medium text-foreground">
              {state.status === "not-configured"
                ? "El envío automático de este formulario aún no está habilitado."
                : state.status === "rate-limited"
                  ? "Recibimos varias solicitudes seguidas desde tu conexión. Espera unos minutos para intentarlo de nuevo."
                  : "No pudimos enviar tu solicitud en este momento."}
            </p>
            <p className="mt-1 text-muted-foreground">
              Tu solicitud no se ha enviado. Puedes enviarnos la misma información por correo:
            </p>
            <a
              href={buildMailto(contactEmail, interestOptions, values)}
              onClick={(event) => {
                // Usa lo que hay ahora en el formulario, por si la persona lo editó tras el error.
                if (formRef.current) {
                  event.currentTarget.href = buildMailto(contactEmail, interestOptions, readLead(new FormData(formRef.current)));
                }
              }}
              className="mt-3 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              Enviar por correo a {contactEmail}
            </a>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-nota" className="text-xs leading-relaxed text-muted-foreground">
          Todos los campos son obligatorios, salvo los indicados como opcionales.
        </p>
        <Button type="submit" size="xl" disabled={pending} className={cn("w-full sm:w-auto", pending && "opacity-80")}>
          {pending ? (
            <>
              <Loader2 data-icon="inline-start" className="animate-spin" aria-hidden="true" />
              Enviando…
            </>
          ) : (
            <>
              Enviar solicitud
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
