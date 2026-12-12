/**
 * Aplicaciones web publicadas que se usan directamente en su propio sitio.
 *
 * Para agregar una basta con añadir una entrada aquí: aparece en la portada, en /productos
 * (ancla #<id>) y en el pie de página.
 *
 * Regla de contenido: describir solo funcionalidades que existan. Los precios se consultan
 * en cada aplicación, para no repetir aquí cifras que pueden cambiar.
 */

import { Calculator, House, Mic, PartyPopper, type LucideIcon } from "lucide-react";

export interface WebApp {
  /** Se usa como ancla: /productos#<id> */
  id: string;
  name: string;
  category: string;
  /** Qué resuelve, en una frase. */
  headline: string;
  /** Para quién es. */
  audience: string;
  features: string[];
  icon: LucideIcon;
  /** Acceso principal a la aplicación. */
  action: { label: string; href: string };
  /** Algo que se puede probar sin crear una cuenta. */
  preview?: { label: string; href: string };
}

export const webApps: WebApp[] = [
  {
    id: "cotizavoz",
    name: "CotizaVoz",
    category: "Cotizaciones",
    headline: "Dicta el trabajo y envía la cotización por WhatsApp antes de salir de la visita.",
    audience: "Maestros de obra, pintores, electricistas, plomeros y carpinteros",
    features: [
      "PDF con tu logo, tus datos y tus condiciones",
      "Enlace para que el cliente acepte con su nombre",
      "Aviso de quién ya vio la cotización",
    ],
    icon: Mic,
    action: { label: "Ir a CotizaVoz", href: "https://cotizavoz-pi.vercel.app/" },
  },
  {
    id: "arriendoclaro",
    name: "ArriendoClaro",
    category: "Arriendos",
    headline: "Lleva los pagos, los recibos y el aumento anual de tus arriendos desde el celular.",
    audience: "Dueños de apartamentos, casas y locales que arriendan sin inmobiliaria",
    features: [
      "Quién está al día, quién debe y cuánto",
      "Recibos de pago listos para enviar",
      "Aumento según el IPC, con la carta para el inquilino",
    ],
    icon: House,
    action: { label: "Ir a ArriendoClaro", href: "https://arriendo-claro.vercel.app/" },
    preview: { label: "Calcular un aumento", href: "https://arriendo-claro.vercel.app/calculadora" },
  },
  {
    id: "convite",
    name: "Convite",
    category: "Invitaciones digitales",
    headline: "Crea invitaciones que se abren, suenan y reciben las confirmaciones de tus invitados.",
    audience: "Quienes organizan quinces, cumpleaños, grados y otras fiestas",
    features: [
      "Diseños animados que se envían por WhatsApp",
      "Confirmación con un toque, sin descargar nada",
      "Panel con quién va y quién falta por responder",
    ],
    icon: PartyPopper,
    action: { label: "Ir a Convite", href: "https://invitaciones-digitales-gamma.vercel.app/" },
    preview: { label: "Ver un ejemplo", href: "https://invitaciones-digitales-gamma.vercel.app/muestra/pinata" },
  },
  {
    id: "costos-y-rentabilidad",
    name: "Costos y Rentabilidad",
    category: "Gestión financiera",
    headline: "Calcula costos y analiza la rentabilidad de tu negocio para decidir con más claridad.",
    audience: "Negocios que venden productos y quieren conocer su margen",
    features: [
      "Productos y costos en un solo lugar",
      "Historial de tu negocio",
      "Espacio privado con tu propia cuenta",
    ],
    icon: Calculator,
    action: { label: "Ir a Costos y Rentabilidad", href: "https://costosrentabilidad.vercel.app/" },
  },
];
