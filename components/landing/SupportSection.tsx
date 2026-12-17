"use client";

import React, { useState } from "react";
import {
  IconCoffee,
  IconHeart,
  IconSparkles,
  IconBrandGithub,
  IconBolt,
  IconCheck,
  IconArrowUpRight,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TIERS = [
  {
    id: "1-coffee",
    count: "1 Coffee",
    amount: "$5",
    description: "Fuel an evening of bug fixing & performance tuning.",
    popular: false,
    url: "https://buymeacoffee.com/foxinal",
  },
  {
    id: "3-coffees",
    count: "3 Coffees",
    amount: "$15",
    description: "Power the development of new SFTP & terminal features.",
    popular: true,
    url: "https://buymeacoffee.com/foxinal",
  },
  {
    id: "supporter",
    count: "Monthly Sponsor",
    amount: "$25/mo",
    description: "Get listed in release notes and access private Discord channels.",
    popular: false,
    url: "https://github.com/sponsors/foxinal-team",
  },
];

export function SupportSection() {
  const [selectedTier, setSelectedTier] = useState("3-coffees");

  return (
    <section id="support" className="relative py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-amber-500/25 bg-gradient-to-b from-[#14141e]/90 to-[#0e0e16]/90 p-8 sm:p-12 shadow-2xl backdrop-blur-2xl">
          {/* Subtle Ambient Glow */}
          <div className="pointer-events-none absolute -top-20 right-1/4 w-72 h-72 bg-amber-500/15 blur-3xl rounded-full" />
          <div className="pointer-events-none absolute -bottom-20 left-1/4 w-72 h-72 bg-orange-500/15 blur-3xl rounded-full" />

          {/* Section Heading */}
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-10">
            <Badge variant="fox" className="px-3 py-1 text-xs gap-1.5 border-amber-500/30 bg-amber-500/10 text-amber-400">
              <IconCoffee size={14} className="text-amber-400" />
              <span>Independent & Open Source</span>
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Fuel the Next Release of Foxinal
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              Foxinal is built by independent developers with 100% local-first privacy, zero telemetry, and no venture capital. If Foxinal saves you time every day, consider buying us a coffee!
            </p>
          </div>

          {/* Coffee Tiers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {TIERS.map((tier) => {
              const isSelected = selectedTier === tier.id;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`relative cursor-pointer rounded-2xl p-5 border transition-all ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-500/50 shadow-lg shadow-amber-500/10 scale-[1.02]"
                      : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div className="space-y-2 text-center pt-1">
                    <div className="flex items-center justify-center gap-1.5 text-amber-400">
                      <IconCoffee size={20} stroke={2} />
                      <span className="text-sm font-semibold text-white">
                        {tier.count}
                      </span>
                    </div>

                    <div className="text-2xl font-bold text-white font-mono">
                      {tier.amount}
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed min-h-[36px]">
                      {tier.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold shadow-lg shadow-amber-500/20 h-11 px-7 gap-2 rounded-xl"
            >
              <a
                href={
                  TIERS.find((t) => t.id === selectedTier)?.url ||
                  "https://buymeacoffee.com/foxinal"
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconCoffee size={18} stroke={2} />
                <span>
                  Buy us a Coffee (
                  {TIERS.find((t) => t.id === selectedTier)?.amount || "$5"})
                </span>
                <IconArrowUpRight size={16} />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/15 bg-white/5 hover:bg-white/10 text-neutral-200 h-11 px-5 gap-2 rounded-xl"
            >
              <a
                href="https://github.com/sponsors/foxinal-team"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandGithub size={18} />
                <span>Sponsor on GitHub</span>
              </a>
            </Button>
          </div>

          {/* Supporter perks */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-neutral-400">
            <div className="flex items-center gap-1.5">
              <IconCheck size={14} className="text-amber-400" />
              <span>Direct access to roadmap voting</span>
            </div>
            <div className="flex items-center gap-1.5">
              <IconCheck size={14} className="text-amber-400" />
              <span>Backer badge on GitHub & Discord</span>
            </div>
            <div className="flex items-center gap-1.5">
              <IconCheck size={14} className="text-amber-400" />
              <span>100% reinvested into Foxinal development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
