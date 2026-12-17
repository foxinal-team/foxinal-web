import React from "react";
import {
  IconTerminal2,
  IconFolder,
  IconPhoto,
  IconShieldLock,
  IconBolt,
  IconArrowsLeftRight,
  IconKey,
  IconCpu,
  IconCheck,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";

export function BentoGrid() {
  return (
    <section id="features" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-14">
          <Badge variant="fox" className="px-3 py-1 text-xs">
            Engineered for Power & Speed
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Everything You Need in One Unified Client
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            No more switching between separate SSH terminals, FTP clients, and permission calculators.
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-5">
          {/* Card 1: Terminal (Col span 7) */}
          <div className="md:col-span-3 lg:col-span-7 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400">
                <IconTerminal2 size={24} stroke={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
                  High-Throughput PTY Terminal
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Low-latency terminal powered by xterm.js and native Rust pseudo-terminal bridges. Supports 24-bit TrueColor, custom color themes, and instantaneous scrollback buffering.
                </p>
              </div>
            </div>

            {/* Terminal Preview Widget */}
            <div className="mt-6 rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs text-neutral-300 space-y-1.5">
              <div className="flex items-center justify-between pb-2 border-b border-white/10 text-neutral-500 text-[11px]">
                <span>session: prod-cluster-01</span>
                <span className="text-emerald-400">PTY 0.2ms latency</span>
              </div>
              <p className="text-neutral-400">$ ssh-add ~/.ssh/id_ed25519_vault</p>
              <p className="text-emerald-400">Identity added: /Users/danial/.ssh/id_ed25519_vault</p>
              <p className="text-orange-400">$ foxinal tunnel --forward 5432:localhost:5432</p>
              <p className="text-neutral-300">✓ Secure tunnel established via 10.0.4.15</p>
            </div>
          </div>

          {/* Card 2: Zero-Knowledge Vault (Col span 5) */}
          <div className="md:col-span-3 lg:col-span-5 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <IconShieldLock size={24} stroke={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
                  Zero-Knowledge Master Vault
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Your credentials and private keys are encrypted locally using AES-256-GCM. We never see, store, or transmit your master keys.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
              <div className="flex items-center gap-2 text-neutral-300">
                <IconCheck size={16} className="text-emerald-400" />
                <span>AES-256-GCM authenticated cipher</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-300">
                <IconCheck size={16} className="text-emerald-400" />
                <span>PBKDF2 key derivation with 600k rounds</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-300">
                <IconCheck size={16} className="text-emerald-400" />
                <span>Zero cloud lock-in or telemetry</span>
              </div>
            </div>
          </div>

          {/* Card 3: Dual-Pane SFTP Explorer (Col span 4) */}
          <div className="md:col-span-3 lg:col-span-4 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                <IconArrowsLeftRight size={24} stroke={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-sans">
                  Dual-Pane SFTP Explorer
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Side-by-side local and remote navigation with background resumable queues and drag-and-drop file transfers.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-neutral-400 flex items-center justify-between">
              <span>Async \`ssh2\` streaming</span>
              <span className="text-indigo-400 font-medium">Fast Transfers</span>
            </div>
          </div>

          {/* Card 4: POSIX Inspector & Image Viewer (Col span 4) */}
          <div className="md:col-span-3 lg:col-span-4 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400">
                <IconPhoto size={24} stroke={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-sans">
                  Inspector & Image Viewer
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Inspect POSIX bits, calculate octal masks in real-time, and preview remote images without temporary downloads.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-neutral-400 flex items-center justify-between">
              <span>Octal mask: 0755</span>
              <span className="text-orange-400 font-medium">Inline Preview</span>
            </div>
          </div>

          {/* Card 5: Native Rust & Tauri Architecture (Col span 4) */}
          <div className="md:col-span-3 lg:col-span-4 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <IconCpu size={24} stroke={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-sans">
                  Rust & Tauri Lightweight Engine
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Say goodbye to 500MB Electron instances. Foxinal consumes only ~45MB of RAM with instant startup times.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-neutral-400 flex items-center justify-between">
              <span>RAM: ~45MB baseline</span>
              <span className="text-amber-400 font-medium">90% Less Memory</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
