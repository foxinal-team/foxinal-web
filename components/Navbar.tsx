"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  IconBrandGithub,
  IconDownload,
  IconMenu2,
  IconX,
  IconSparkles,
  IconTerminal2,
  IconHistory,
  IconMessageReport,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Features", href: "/#features", icon: IconTerminal2 },
    { label: "Preview", href: "/#showcase", icon: IconSparkles },
    { label: "Changelog", href: "/changelog", icon: IconHistory },
    { label: "Feedback", href: "/feedback", icon: IconMessageReport },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0B0B10]/70 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/logo.svg"
            alt="Foxinal Logo"
            width={32}
            height={32}
            className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-white font-sans">
              Foxinal
            </span>
            <Badge variant="fox" className="text-[10px] px-2 py-0.5">
              v0.2.0
            </Badge>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive =
              item.href.startsWith("/#")
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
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

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/foxinal-team/foxinal-app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-neutral-300 transition-all hover:bg-white/10 hover:text-white hover:border-white/20"
          >
            <IconBrandGithub size={16} stroke={1.75} />
            <span>GitHub</span>
            <span className="ml-1 rounded-full bg-white/10 px-1.5 py-0.2 text-[10px] text-neutral-300 font-mono">
              ★ Star
            </span>
          </a>

          <Button asChild size="sm" className="btn-fox-primary h-9 px-4">
            <Link href="/#download" className="flex items-center gap-1.5">
              <IconDownload size={16} stroke={1.75} />
              <span>Download</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-neutral-300 hover:text-white hover:bg-white/10"
          >
            {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#14141e]/95 px-4 py-4 backdrop-blur-2xl animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-200 hover:bg-white/10 hover:text-white"
              >
                <item.icon size={18} stroke={1.75} className="text-orange-400" />
                {item.label}
              </Link>
            ))}

            <div className="my-2 h-px bg-white/10" />

            <div className="flex flex-col gap-2 pt-1">
              <a
                href="https://github.com/foxinal-team/foxinal-app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-neutral-200 hover:bg-white/10"
              >
                <IconBrandGithub size={18} stroke={1.75} />
                <span>GitHub Repository</span>
              </a>

              <Button asChild className="btn-fox-primary w-full py-2.5">
                <Link href="/#download" onClick={() => setMobileOpen(false)}>
                  <IconDownload size={18} stroke={1.75} className="mr-2" />
                  Download Foxinal
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
