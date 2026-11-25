"use client";

import { useEffect, useState } from "react";
import { cn, motion, site } from "@/lib/design";
import { mainNav } from "@/lib/navigation";
import { Button } from "@/components/primitives/Button";
import { Logo } from "@/components/primitives/Logo";
import { ChevronDown, Close, Menu, Phone } from "@/components/primitives/icons";
import { Container } from "@/components/layout/Container";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Bandeau d'annonce */}
      <div className="hidden bg-vert text-white lg:block">
        <Container size="wide" className="flex h-9 items-center justify-between text-[0.75rem]">
          <p className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-pill bg-mint-300" />
            Nouveau : encaissez directement à table avec Hopla-pad Pay+
          </p>
          <div className="flex items-center gap-5">
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75">
              <Phone className="size-3.5" />
              {site.phone}
            </a>
            <a href={site.loginHref} className="transition-opacity hover:opacity-75">
              Mon compte client
            </a>
          </div>
        </Container>
      </div>

      {/* Barre principale */}
      <div
        className={cn(
          motion.smooth,
          scrolled
            ? "border-b border-line bg-white/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container size="wide" className="flex h-[4.5rem] items-center gap-4">
          <a href="/" aria-label={`${site.name} — accueil`} className="shrink-0">
            <Logo />
          </a>

          {/* Navigation desktop */}
          <nav aria-label="Navigation principale" className="ml-2 hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const isOpen = openMenu === item.label;
              if (!item.children) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-pill px-3 py-2 text-[0.875rem] font-semibold whitespace-nowrap text-ink-700 transition-colors hover:bg-ink-900/5 hover:text-ink-900"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(isOpen ? null : item.label)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-pill px-3 py-2 text-[0.875rem] font-semibold whitespace-nowrap transition-colors",
                      isOpen ? "bg-ink-900/5 text-ink-900" : "text-ink-700 hover:text-ink-900",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-3.5 transition-transform duration-300", isOpen && "rotate-180")}
                    />
                  </button>

                  {/* Panneau déroulant */}
                  <div
                    className={cn(
                      "absolute left-1/2 top-full w-[30rem] -translate-x-1/2 pt-3",
                      motion.smooth,
                      isOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-1 opacity-0",
                    )}
                  >
                    <div className="glass-strong grid grid-cols-2 gap-1 rounded-card p-2.5">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="group rounded-tile p-3 transition-colors hover:bg-white/70"
                        >
                          <span className="block text-[0.8125rem] font-bold text-ink-900">
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className="mt-0.5 block text-[0.75rem] leading-snug text-ink-500">
                              {child.description}
                            </span>
                          ) : null}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-pill px-3 py-2 text-[0.8125rem] font-semibold text-ink-700 transition-colors hover:bg-ink-900/5 xl:inline-flex"
            >
              <Phone className="size-4 text-lilac-400" />
              {site.phone}
            </a>

            {/* Wrappers responsives : le display est porté par un élément neutre,
                car `hidden` serait sinon neutralisé par l'`inline-flex` du bouton. */}
            <span className="hidden lg:inline-flex">
              <Button href={site.demoHref} size="sm" variant="outline">
                Je veux un devis
              </Button>
            </span>
            <span className="hidden sm:inline-flex">
              <Button href={site.demoHref} size="sm" withChip>
                Obtenir une démo
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              className="grid size-10 place-items-center rounded-pill border border-line-strong bg-white/70 text-ink-900 backdrop-blur-md lg:hidden"
            >
              {mobileOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </Container>
      </div>

      {/* Panneau mobile */}
      <div
        className={cn(
          "fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-canvas/95 backdrop-blur-xl lg:hidden",
          motion.smooth,
          mobileOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
        )}
      >
        <Container className="space-y-2 py-6">
          {mainNav.map((item) => (
            <div key={item.label} className="border-b border-line pb-2">
              <a
                href={item.href}
                className="block py-2.5 font-display text-lg font-bold text-ink-900"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
              {item.children ? (
                <div className="grid grid-cols-1 gap-1 pb-2">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-tile bg-white/70 px-3 py-2 text-[0.8125rem] font-semibold text-ink-700"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          <div className="flex flex-col gap-3 pt-4">
            <Button href={site.demoHref} size="lg" withChip className="w-full">
              Obtenir une démo
            </Button>
            <Button href={site.loginHref} size="lg" variant="outline" className="w-full">
              Me connecter
            </Button>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-ink-700"
            >
              <Phone className="size-4 text-lilac-400" />
              {site.phone}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
