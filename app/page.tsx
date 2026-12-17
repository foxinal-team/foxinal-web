import React from "react";
import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { AppShowcase } from "@/components/landing/AppShowcase";
import { BentoGrid } from "@/components/landing/BentoGrid";
import { SupportSection } from "@/components/landing/SupportSection";
import { DownloadCTA } from "@/components/landing/DownloadCTA";
import { Badge } from "@/components/ui/badge";
import {
  IconBrandGithub,
  IconShieldLock,
  IconCheck,
  IconX,
  IconSparkles,
  IconRocket,
} from "@tabler/icons-react";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 sm:gap-20 pb-20">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Interactive Desktop Preview */}
      <AppShowcase />

      {/* 3. Features Bento Grid */}
      <BentoGrid />

      {/* 4. Comparison Section: Foxinal vs Electron Alternatives */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
            <Badge variant="fox" className="px-3 py-1 text-xs">
              Performance Benchmark
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Engineered from the ground up for speed
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              Why settle for clunky multi-hundred megabyte Electron clients when you can have native performance?
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-neutral-400">
                    <th className="py-4 px-6 font-semibold">Feature / Metric</th>
                    <th className="py-4 px-6 font-bold text-orange-400">🦊 Foxinal (Rust + Tauri)</th>
                    <th className="py-4 px-6 font-medium text-neutral-400">Traditional Electron Clients</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono text-xs sm:text-sm">
                  <tr className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-sans text-neutral-300 font-medium">
                      Baseline Memory Usage (RAM)
                    </td>
                    <td className="py-4 px-6 font-semibold text-emerald-400">~45 MB</td>
                    <td className="py-4 px-6 text-neutral-400">380 MB – 650 MB</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-sans text-neutral-300 font-medium">
                      App Installer Size
                    </td>
                    <td className="py-4 px-6 font-semibold text-emerald-400">~12 MB</td>
                    <td className="py-4 px-6 text-neutral-400">95 MB – 140 MB</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-sans text-neutral-300 font-medium">
                      Cold Startup Time
                    </td>
                    <td className="py-4 px-6 font-semibold text-emerald-400">&lt; 250 ms</td>
                    <td className="py-4 px-6 text-neutral-400">1.8s – 3.5s</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-sans text-neutral-300 font-medium">
                      Zero-Knowledge Master Vault
                    </td>
                    <td className="py-4 px-6 font-semibold text-emerald-400">
                      <div className="flex items-center gap-1 text-emerald-400">
                        <IconCheck size={16} stroke={2.5} />
                        <span>AES-256-GCM Local</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-neutral-400">Cloud Account Required</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-sans text-neutral-300 font-medium">
                      Telemetry & Tracking
                    </td>
                    <td className="py-4 px-6 font-semibold text-emerald-400">
                      <div className="flex items-center gap-1 text-emerald-400">
                        <IconCheck size={16} stroke={2.5} />
                        <span>Zero Telemetry (100% Private)</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-neutral-400">Opt-out Analytics</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Support / Buy Me a Coffee Section */}
      <SupportSection />

      {/* 6. Big Download CTA Banner */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl border border-orange-500/30 bg-gradient-to-b from-[#14141e]/90 to-[#0e0e16]/90 p-8 sm:p-14 text-center shadow-2xl backdrop-blur-2xl overflow-hidden">
            {/* Glow accent */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-orange-500/25 blur-3xl rounded-full" />

            <div className="relative space-y-6 max-w-2xl mx-auto">
              <Badge variant="fox" className="px-3.5 py-1 text-xs">
                Free & Open Source Core
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
                Ready for a Faster SSH & SFTP Workflow?
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                Download Foxinal today for macOS, Windows, and Linux. No account or credit card required.
              </p>

              <div className="pt-4 flex flex-col items-center justify-center gap-4">
                <DownloadCTA size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
