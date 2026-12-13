import {
  Blocks,
  Calculator,
  House,
  Mic,
  PartyPopper,
  Plug,
  Store,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { webApps, type WebApp } from "./apps";
import { services, type Service } from "./services";

/**
 * Necesidades del buscador guiado de la portada (components/NeedFinder.tsx).
 * Cada una lleva a una aplicación (content/apps.ts) o a un servicio (content/services.ts).
 */
interface NeedBase {
  label: string;
  icon: LucideIcon;
}

export type Need = NeedBase & ({ kind: "app"; app: WebApp } | { kind: "service"; service: Service });

function appNeed(label: string, icon: LucideIcon, id: string): Need {
  const app = webApps.find((item) => item.id === id);
  if (!app) throw new Error(`content/needs.ts: no existe la aplicación "${id}".`);
  return { label, icon, kind: "app", app };
}

function serviceNeed(label: string, icon: LucideIcon, id: string): Need {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`content/needs.ts: no existe el servicio "${id}".`);
  return { label, icon, kind: "service", service };
}

export const needs: Need[] = [
  appNeed("Hacer cotizaciones", Mic, "cotizavoz"),
  appNeed("Manejar mis arriendos", House, "arriendoclaro"),
  appNeed("Invitar a una fiesta", PartyPopper, "convite"),
  appNeed("Saber cuánto gano", Calculator, "costos-y-rentabilidad"),
  serviceNeed("Vender por internet", Store, "tiendas-virtuales"),
  serviceNeed("Evitar tareas a mano", Workflow, "automatizacion"),
  serviceNeed("Conectar mis sistemas", Plug, "integraciones"),
  serviceNeed("Software a mi medida", Blocks, "desarrollo-a-medida"),
];
