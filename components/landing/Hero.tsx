import React from "react";
import Link from "next/link";
import {
  IconCpu,
  IconShieldLock,
  IconBrandRust,
  IconSparkles,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";
import { DownloadCTA } from "./DownloadCTA";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          {/* Release Announcement Pill */}
          <Link
            href="/changelog"
            className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1.5 text-xs font-medium text-orange-300 transition-all hover:bg-orange-500/20 hover:border-orange-500/50 hover:scale-[1.02]"
          >
            <span className="flex h-2 w-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="font-semibold text-white">v0.2.0 is live:</span>
            <span>SFTP Image Viewer & POSIX Octal Inspector</span>
            <IconArrowRight size={14} stroke={2} className="text-orange-400" />
          </Link>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-sans leading-[1.08]">
            The Modern,{" "}
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
              Local-First
            </span>{" "}
            SSH & SFTP Client
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl leading-relaxed font-normal">
            Blazing-fast terminal, dual-pane remote file manager, inline POSIX
            file inspector, and zero-knowledge encrypted vault. Engineered with
            native Rust and Tauri.
          </p>

          {/* OS Download Selector */}
          <div className="pt-2">
            <DownloadCTA size="lg" />
          </div>

          {/* Trust Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-y-3 gap-x-6 text-xs text-neutral-400">
            <div className="flex items-center gap-1.5">
              <IconCheck size={16} stroke={2.5} className="text-emerald-400" />
              <span>Native Rust & Tauri v2</span>
            </div>
            <div className="flex items-center gap-1.5">
              <IconCheck size={16} stroke={2.5} className="text-emerald-400" />
              <span>Zero Cloud Telemetry</span>
            </div>
            <div className="flex items-center gap-1.5">
              <IconCheck size={16} stroke={2.5} className="text-emerald-400" />
              <span>AES-256-GCM Vault</span>
            </div>
            <div className="flex items-center gap-1.5">
              <IconCheck size={16} stroke={2.5} className="text-emerald-400" />
              <span>~45MB Baseline RAM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
