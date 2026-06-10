"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CommandPaletteTrigger } from "@/components/layout/CommandPalette";
import { LocaleToggle } from "@/components/layout/LocaleToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLocale, useLocalizedHref } from "@/lib/i18n";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useLocale();
  const localize = useLocalizedHref();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: localize("/about"), label: t.nav.about },
    { href: localize("/works"), label: t.nav.works },
    { href: localize("/services"), label: t.nav.services },
    { href: localize("/contact"), label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pointer-events-none transition-all duration-500 ease-[var(--ease-out-expo)]",
        scrolled
          ? "glass-strong [border-left:0] [border-right:0] [border-top:0]"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between pointer-events-auto transition-[padding] duration-500 ease-[var(--ease-out-expo)]",
          scrolled ? "py-3 md:py-4" : "py-6 md:py-7",
        )}
      >
        <Link
          href={localize("/")}
          className="font-mono text-[13px] font-medium tracking-tight transition-opacity hover:opacity-60"
          aria-label="hayaweb home"
          style={{ viewTransitionName: "site-wordmark" }}
        >
          hayaweb<span className="text-muted">.jp</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-7">
          <nav aria-label="Primary">
            <ul className="hidden md:flex items-center gap-7 lg:gap-9">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative text-[13px] font-medium tracking-tight transition-opacity duration-300",
                        active ? "opacity-100" : "opacity-70 hover:opacity-100",
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -bottom-1.5 left-0 right-0 h-px origin-left bg-foreground transition-transform duration-500 ease-[var(--ease-out-expo)]",
                          active ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <LocaleToggle />
            <CommandPaletteTrigger />
            <ThemeToggle />
          </div>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
