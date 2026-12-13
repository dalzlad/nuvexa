"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, MessageCircle, Wrench } from "lucide-react";

import { isActivePath } from "@/components/NavLinks";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Inicio", href: "/", icon: House },
  { label: "Productos", href: "/productos", icon: LayoutGrid },
  { label: "Servicios", href: "/servicios", icon: Wrench },
  { label: "Contacto", href: "/contacto", icon: MessageCircle },
];

/**
 * Navegación inferior en móvil: las páginas principales siempre al alcance del pulgar.
 * El pie de página reserva su alto (ver Footer), definido en --tab-bar (globals.css).
 */
export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Accesos rápidos"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      style={{ viewTransitionName: "tab-bar" }}
    >
      <ul className="grid h-(--tab-bar) grid-cols-4">
        {tabs.map(({ label, href, icon: Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors focus-visible:-outline-offset-2",
                  active ? "text-primary" : "text-muted-foreground active:text-foreground",
                )}
              >
                <span className={cn("rounded-full px-4 py-1 transition-colors", active && "bg-brand-soft")}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
