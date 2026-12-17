import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getChangelogs } from "@/lib/supabase";
import { formatDate } from "@/lib/utils";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  IconBrandApple,
  IconBrandWindows,
  IconBrandUbuntu,
  IconCalendar,
  IconRocket,
} from "@tabler/icons-react";

export const metadata: Metadata = {
  title: "Changelog & releases",
  description:
    "Release notes, new features, and fixes for the Foxinal SSH & SFTP desktop client. Download macOS and Linux builds for every version.",
  alternates: {
    canonical: absoluteUrl("/changelog"),
  },
  openGraph: {
    title: `Changelog & releases — ${siteConfig.name}`,
    description:
      "Release notes and downloads for Foxinal on macOS and Linux.",
    url: absoluteUrl("/changelog"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Changelog — ${siteConfig.name}`,
    description: "Release notes and desktop builds for Foxinal.",
  },
};

export const revalidate = 60; // Revalidate every minute

export default async function ChangelogPage() {
  const changelogs = await getChangelogs();

  return (
    <div className="py-10 sm:py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-14 md:mb-16">
          <Badge variant="fox" className="px-3 py-1 text-xs">
            Release history
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Changelog
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Major releases, features, and fixes for the Foxinal desktop client.
          </p>
        </div>

        {changelogs.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center space-y-2">
            <h2 className="text-lg font-semibold text-white">No releases yet</h2>
            <p className="text-sm text-neutral-400 max-w-md mx-auto">
              Published GitHub Releases from{" "}
              <span className="font-mono text-neutral-300">foxinal-app</span> show
              up here automatically.
            </p>
          </div>
        ) : (
        <div className="space-y-8 sm:space-y-12 relative before:absolute before:inset-y-0 before:left-3.5 sm:before:left-5 before:w-px before:bg-white/10">
          {changelogs.map((item, index) => {
            const isLatest = index === 0;

            return (
              <article
                key={item.id}
                className="relative pl-10 sm:pl-14 space-y-4 sm:space-y-6 group"
              >
                <div
                  className={`absolute left-0 top-1.5 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border ${
                    isLatest
                      ? "border-orange-500 bg-orange-500/20 text-orange-400 shadow-lg shadow-orange-500/30"
                      : "border-white/20 bg-neutral-900 text-neutral-400"
                  }`}
                >
                  <IconRocket size={16} stroke={1.75} />
                </div>

                <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <span className="text-2xl sm:text-3xl font-bold font-mono text-white">
                        v{item.version}
                      </span>
                      {isLatest && (
                        <Badge variant="fox" className="text-xs px-2.5 py-0.5 font-semibold">
                          Latest
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                      <IconCalendar size={14} />
                      <span>{formatDate(item.release_date)}</span>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">
                      {item.title}
                    </h2>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  {/* Rendered Markdown Body */}
                  <div className="prose prose-invert prose-orange max-w-none text-sm leading-relaxed text-neutral-300 prose-headings:text-white prose-headings:font-sans prose-headings:font-bold prose-h3:text-base prose-h3:mt-4 prose-h3:mb-2 prose-p:my-2 prose-ul:my-2 prose-li:my-1 prose-code:bg-white/10 prose-code:text-orange-300 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-xs">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {item.content_markdown}
                    </ReactMarkdown>
                  </div>

                  {/* Direct Build Downloads for this release */}
                  {item.download_urls && (
                    <div className="pt-4 border-t border-white/10 space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Download v{item.version} Builds:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.download_urls.mac_arm && (
                          <Button
                            asChild
                            variant="secondary"
                            size="sm"
                            className="h-8 text-xs font-mono"
                          >
                            <a
                              href={item.download_urls.mac_arm}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <IconBrandApple size={14} className="text-orange-400 mr-1" />
                              macOS (Apple Silicon)
                            </a>
                          </Button>
                        )}
                        {item.download_urls.mac_intel && (
                          <Button
                            asChild
                            variant="secondary"
                            size="sm"
                            className="h-8 text-xs font-mono"
                          >
                            <a
                              href={item.download_urls.mac_intel}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <IconBrandApple size={14} className="text-neutral-400 mr-1" />
                              macOS (Intel)
                            </a>
                          </Button>
                        )}
                        {item.download_urls.win_x64 && (
                          <Button
                            asChild
                            variant="secondary"
                            size="sm"
                            className="h-8 text-xs font-mono"
                          >
                            <a
                              href={item.download_urls.win_x64}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <IconBrandWindows size={14} className="text-blue-400 mr-1" />
                              Windows (x64)
                            </a>
                          </Button>
                        )}
                        {item.download_urls.linux_appimage && (
                          <Button
                            asChild
                            variant="secondary"
                            size="sm"
                            className="h-9 sm:h-8 text-xs font-mono"
                          >
                            <a
                              href={item.download_urls.linux_appimage}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <IconBrandUbuntu size={14} className="text-amber-400 mr-1" />
                              Linux (AppImage)
                            </a>
                          </Button>
                        )}
                        {item.download_urls.linux_deb && (
                          <Button
                            asChild
                            variant="secondary"
                            size="sm"
                            className="h-9 sm:h-8 text-xs font-mono"
                          >
                            <a
                              href={item.download_urls.linux_deb}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <IconBrandUbuntu size={14} className="text-amber-400 mr-1" />
                              Linux (.deb)
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}
