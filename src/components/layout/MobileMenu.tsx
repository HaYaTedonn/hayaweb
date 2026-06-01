"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useLocalizedHref } from "@/lib/i18n";

const navItems = [
  { href: "/about", label: "About", no: "01" },
  { href: "/works", label: "Works", no: "02" },
  { href: "/services", label: "Services", no: "03" },
  { href: "/contact", label: "Contact", no: "04" },
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const localize = useLocalizedHref();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        className="md:hidden relative h-10 w-10 -mr-2 flex items-center justify-center"
      >
        <span className="sr-only">{open ? "Close" : "Menu"}</span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-px w-6 bg-foreground transition-transform duration-300 ease-[var(--ease-out-expo)]",
            open ? "rotate-45" : "-translate-y-1.5",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-px w-6 bg-foreground transition-transform duration-300 ease-[var(--ease-out-expo)]",
            open ? "-rotate-45" : "translate-y-1.5",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-background"
            role="dialog"
            aria-modal="true"
            aria-label="ナビゲーション"
          >
            <nav className="flex h-full flex-col px-6 pt-24 pb-12">
              <ul className="flex flex-1 flex-col justify-center gap-1">
                {navItems.map((item, i) => {
                  const href = localize(item.href);
                  const active = pathname === href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.1 + i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={href}
                        className="group flex items-baseline gap-4 border-b border-subtle py-5"
                        onClick={() => setOpen(false)}
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                          / {item.no}
                        </span>
                        <span
                          className={cn(
                            "text-3xl font-medium tracking-tight transition-opacity",
                            active ? "opacity-100" : "opacity-90",
                          )}
                        >
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="ml-auto text-faint transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center justify-between pt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
              >
                <a href="mailto:h.suzuki.works77@gmail.com">Email</a>
                <a href="https://x.com/hayatedonda" target="_blank" rel="noreferrer">
                  X / @hayatedonda
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
