import Link from "next/link";
import Image from "next/image";
import { IconBrandGithub, IconHeart, IconShieldLock, IconCpu } from "@tabler/icons-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[color-mix(in_srgb,var(--background)_90%,transparent)] backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <Image
                src="/logo.svg"
                alt="Foxinal"
                width={32}
                height={32}
                className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                Foxinal
              </span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              SSH connections, organized. Local-first inventory, terminals, and
              SFTP — built with Tauri and Rust.
            </p>
            <a
              href="https://github.com/foxinal-team/foxinal-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              <IconBrandGithub size={18} stroke={1.75} />
            </a>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#local-first" className="hover:text-white transition-colors">
                  Local-first privacy
                </Link>
              </li>
              <li>
                <Link href="/#download" className="hover:text-white transition-colors">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-white transition-colors">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link href="/feedback" className="hover:text-white transition-colors">
                  Feedback & voting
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
                  href="https://github.com/foxinal-team/foxinal-app/blob/main/docs/roadmap.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              Security
            </h4>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Zero cloud telemetry</span>
              </div>
              <p className="text-xs text-neutral-400 leading-normal">
                Optional AES-GCM vault keeps inventory encrypted on your machine.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-neutral-400 font-mono">
                <IconCpu size={14} className="text-orange-400" />
                <span>Rust · Tauri v2</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex flex-wrap items-center gap-1">
            <span>© {new Date().getFullYear()} Foxinal Team.</span>
            <span className="inline-flex items-center gap-1">
              Built with
              <IconHeart size={12} className="text-orange-500 fill-orange-500" />
              for people who live in terminals.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <IconShieldLock size={14} className="text-emerald-400" />
              Local-first
            </span>
            <a
              href="https://github.com/foxinal-team/foxinal-app/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              License
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
