"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  IconBrandGithub,
  IconDownload,
  IconMenu2,
  IconX,
  IconTerminal2,
  IconHistory,
  IconMessageReport,
  IconShieldLock,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/repos/foxinal-team/foxinal-app/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.tag_name) return;
        setVersion(String(data.tag_name).replace(/^v/, ""));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: "Features", href: "/#features", icon: IconTerminal2 },
    { label: "Privacy", href: "/#local-first", icon: IconShieldLock },
    { label: "Changelog", href: "/changelog", icon: IconHistory },
    { label: "Feedback", href: "/feedback", icon: IconMessageReport },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[color-mix(in_srgb,var(--background)_92%,transparent)] backdrop-blur-2xl supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--background)_85%,transparent)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-500/45 to-transparent" />
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5 group">
          <Image
            src="/logo.svg"
            alt="Foxinal"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-white font-sans truncate">
              Foxinal
            </span>
            <Badge variant="fox" className="hidden xs:inline-flex sm:inline-flex text-[10px] px-2 py-0.5 font-mono shrink-0">
              {version ? `v${version}` : "local-first"}
            </Badge>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((item) => {
            const isActive =
              item.href.startsWith("/#")
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isActive && !item.href.startsWith("/#")
                    ? "text-white bg-white/10"
                    : "text-neutral-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={16} stroke={1.75} className="text-neutral-400" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href="https://github.com/foxinal-team/foxinal-app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-neutral-300 transition-all hover:bg-white/10 hover:text-white hover:border-white/20"
          >
            <IconBrandGithub size={16} stroke={1.75} />
            <span>GitHub</span>
          </a>

          <Button asChild size="sm" className="btn-fox-primary h-9 px-4">
            <Link href="/#download" className="flex items-center gap-1.5">
              <IconDownload size={16} stroke={1.75} />
              <span>Download</span>
            </Link>
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-1.5">
          <Button asChild variant="ghost" size="icon" className="text-neutral-300 hover:text-white hover:bg-white/10">
            <Link href="/#download" aria-label="Download">
              <IconDownload size={20} stroke={1.75} />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen((v) => !v)}
            className="text-neutral-300 hover:text-white hover:bg-white/10"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[color-mix(in_srgb,var(--surface-solid)_98%,transparent)] px-4 py-4 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-6xl flex-col gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-sm font-medium text-neutral-200 hover:bg-white/10 hover:text-white"
              >
                <item.icon size={18} stroke={1.75} className="text-orange-400" />
                {item.label}
              </Link>
            ))}

            <div className="my-2 h-px bg-white/10" />

            <a
              href="https://github.com/foxinal-team/foxinal-app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-neutral-200 hover:bg-white/10"
            >
              <IconBrandGithub size={18} stroke={1.75} />
              <span>GitHub</span>
            </a>

            <Button asChild className="btn-fox-primary w-full py-3 mt-1">
              <Link href="/#download" onClick={() => setMobileOpen(false)}>
                <IconDownload size={18} stroke={1.75} className="mr-2" />
                Download Foxinal
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
