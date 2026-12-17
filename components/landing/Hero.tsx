"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconBrandApple, IconBrandUbuntu } from "@tabler/icons-react";
import { DownloadCTA } from "./DownloadCTA";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-12 md:pb-14">
      <div className="pointer-events-none absolute inset-0 fox-hero-mesh" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-[6%] h-[50vw] max-h-[360px] w-[115%] -translate-x-1/2 fox-hero-grid"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-5 sm:gap-6 md:gap-7">
          <div className="fox-rise">
            <span className="fox-status-chip">Local-first · Online</span>
          </div>

          <div className="fox-rise fox-rise-delay-1 relative flex flex-col items-center gap-3.5 sm:gap-4">
            <div className="relative flex items-center justify-center">
              <Image
                src="/logo.svg"
                alt="Foxinal"
                width={96}
                height={96}
                priority
                className="fox-brand-glow h-16 w-16 sm:h-[4.75rem] sm:w-[4.75rem] md:h-20 md:w-20"
              />
            </div>

            <h1 className="fox-text-shimmer font-sans text-[2.4rem] leading-none sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Foxinal
            </h1>

            <div
              className="fox-hud-frame hidden sm:flex items-center gap-3.5 rounded-lg px-3.5 py-1.5"
              aria-hidden
            >
              <span className="fox-telemetry">ssh · ready</span>
              <span className="h-3 w-px bg-white/15" />
              <span className="fox-telemetry">sftp · dual</span>
              <span className="h-3 w-px bg-white/15" />
              <span className="fox-telemetry text-emerald-400/80">vault · local</span>
            </div>
          </div>

          <div className="fox-rise fox-rise-delay-2 space-y-2 max-w-xl sm:max-w-2xl px-1">
            <p className="text-base sm:text-xl md:text-2xl text-neutral-100 font-medium tracking-tight">
              SSH connections,{" "}
              <span className="text-orange-300">organized.</span>
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Nested groups, multi-tab terminals, and dual-pane SFTP — private by
              default. Your hosts stay on your machine.
            </p>
          </div>

          <div
            id="download"
            className="fox-rise fox-rise-delay-3 flex w-full max-w-md flex-col items-center gap-3 scroll-mt-24"
          >
            <DownloadCTA size="lg" layout="stack" />
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-neutral-500 font-mono tracking-wide">
              <span className="inline-flex items-center gap-1.5">
                <IconBrandApple size={14} stroke={1.75} />
                macOS
              </span>
              <span className="text-neutral-700">/</span>
              <span className="inline-flex items-center gap-1.5">
                <IconBrandUbuntu size={14} stroke={1.75} />
                Linux
              </span>
              <span className="text-neutral-700">/</span>
              <Link
                href="/changelog"
                className="inline-flex items-center gap-1 text-neutral-400 hover:text-orange-300 transition-colors"
              >
                Changelog
                <IconArrowRight size={14} stroke={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
