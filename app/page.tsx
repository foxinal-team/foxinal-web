import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { FeatureSections } from "@/components/landing/FeatureSections";
import { LocalFirst } from "@/components/landing/LocalFirst";
import { DownloadCTA } from "@/components/landing/DownloadCTA";
import { SectionDivider } from "@/components/landing/SectionDivider";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    url: absoluteUrl("/"),
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col pb-8 sm:pb-12">
      <Hero />
      <SectionDivider />
      <FeatureSections />
      <SectionDivider />
      <LocalFirst />
      <SectionDivider />

      <section className="fox-section relative pb-14 sm:pb-16 md:pb-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-5">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-orange-300/90">
            deploy → local machine
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Get Foxinal
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Free desktop builds for macOS and Linux. No account. No credit card.
          </p>
          <div className="pt-1 flex justify-center">
            <DownloadCTA size="lg" layout="stack" />
          </div>
        </div>
      </section>
    </div>
  );
}
