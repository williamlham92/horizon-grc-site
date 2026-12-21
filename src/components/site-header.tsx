"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconClose, IconMenu, IconMoon, IconSun } from "@/components/icons";
import { HorizonLogo } from "@/components/logo";
import { nav } from "@/lib/site";

function normalize(path: string) {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  const current = normalize(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-[var(--header)] shadow-[0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl">
      <span className="horizon-scroll-progress" aria-hidden="true">
        <span />
      </span>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="shrink-0" aria-label="Horizon GRC home">
          <HorizonLogo />
        </Link>
        <nav className="hidden items-center gap-4 xl:gap-5 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = current === item.href || (item.href !== "/" && current.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-deep dark:text-sky" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:bg-paper-2"
            aria-label="Toggle color theme"
          >
            <IconSun className="hidden h-5 w-5 dark:block" />
            <IconMoon className="h-5 w-5 dark:hidden" />
          </button>
          <Link
            href="/contact/"
            className="hidden rounded-full bg-deep px-4 py-2 text-sm font-semibold text-white hover:bg-primary sm:inline-flex"
          >
            Schedule a consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 text-base font-medium">
                {item.label}
              </Link>
            ))}
            <Link href="/privacy-checklist/" className="py-1 text-base font-medium text-deep">
              Privacy readiness assessment
            </Link>
            <Link
              href="/contact/"
              className="mt-2 inline-flex w-fit rounded-full bg-deep px-4 py-2 text-sm font-semibold text-white"
            >
              Schedule a consultation
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
