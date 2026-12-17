import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconBrandGithub,
  IconBrandX,
  IconBrandDiscord,
  IconHeart,
  IconShieldLock,
  IconCpu,
} from "@tabler/icons-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0B0B10]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <Image
                src="/logo.svg"
                alt="Foxinal Logo"
                width={32}
                height={32}
                className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                Foxinal
              </span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              The modern, local-first SSH & SFTP desktop client for developers.
              Engineered with Tauri, Rust, React, and Liquid Glass UI.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/foxinal-team/foxinal-app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <IconBrandGithub size={18} stroke={1.75} />
              </a>
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Discord"
              >
                <IconBrandDiscord size={18} stroke={1.75} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Twitter / X"
              >
                <IconBrandX size={18} stroke={1.75} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Features & Architecture
                </Link>
              </li>
              <li>
                <Link href="/#showcase" className="hover:text-white transition-colors">
                  Interactive Showcase
                </Link>
              </li>
              <li>
                <Link href="/#download" className="hover:text-white transition-colors">
                  Download Binaries
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-white transition-colors">
                  Release Changelog
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Feedback */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Community
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/#support" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-amber-400/90 font-medium">
                  <span>☕ Buy us a Coffee</span>
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="hover:text-white transition-colors">
                  Feature Requests & Voting
                </Link>
              </li>
              <li>
                <Link href="/feedback?type=bug" className="hover:text-white transition-colors">
                  Report a Bug
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/foxinal-team/foxinal-app/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub Issues
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/foxinal-team/foxinal-app/blob/main/ROADMAP.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Public Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Security & System */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Security & Engine
            </h4>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Zero Cloud Telemetry</span>
              </div>
              <p className="text-xs text-neutral-400 leading-normal">
                Credentials & master vaults are AES-256-GCM encrypted locally on your machine.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-neutral-400 font-mono">
                <IconCpu size={14} className="text-orange-400" />
                <span>Rust 1.80+ • Tauri v2</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} Foxinal Team. Built with</span>
            <IconHeart size={14} className="text-orange-500 fill-orange-500" />
            <span>for developers & sysadmins.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-neutral-400">
              <IconShieldLock size={14} className="text-emerald-400" />
              <span>Local-First & Private</span>
            </span>
            <a
              href="https://github.com/foxinal-team/foxinal-app/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              License (MIT)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
