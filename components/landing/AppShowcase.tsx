"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  IconTerminal2,
  IconFolder,
  IconPhoto,
  IconShieldLock,
  IconSettings,
  IconArrowRight,
  IconArrowLeft,
  IconRefresh,
  IconFileCode,
  IconFileText,
  IconEye,
  IconCheck,
  IconServer,
  IconLock,
  IconDeviceFloppy,
  IconInfoCircle,
  IconArrowsLeftRight,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AppShowcase() {
  const [activeTab, setActiveTab] = useState<"sftp" | "terminal" | "viewer">("sftp");

  // State for interactive POSIX permissions inspector in demo
  const [permReadUser, setPermReadUser] = useState(true);
  const [permWriteUser, setPermWriteUser] = useState(true);
  const [permExecUser, setPermExecUser] = useState(true);
  const [permReadGroup, setPermReadGroup] = useState(true);
  const [permWriteGroup, setPermWriteGroup] = useState(false);
  const [permExecGroup, setPermExecGroup] = useState(true);
  const [permReadOther, setPermReadOther] = useState(true);
  const [permWriteOther, setPermWriteOther] = useState(false);
  const [permExecOther, setPermExecOther] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(true);

  // Compute octal
  const u = (permReadUser ? 4 : 0) + (permWriteUser ? 2 : 0) + (permExecUser ? 1 : 0);
  const g = (permReadGroup ? 4 : 0) + (permWriteGroup ? 2 : 0) + (permExecGroup ? 1 : 0);
  const o = (permReadOther ? 4 : 0) + (permWriteOther ? 2 : 0) + (permExecOther ? 1 : 0);
  const octal = `${u}${g}${o}`;

  return (
    <section id="showcase" className="relative py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-10">
          <Badge variant="fox" className="px-3 py-1 text-xs">
            Interactive Desktop Preview
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Crafted for Daily Developer Workflows
          </h2>
          <p className="text-neutral-400 max-w-xl text-sm sm:text-base">
            Experience the dual-pane file system, visual permission inspector, and instant terminal — click the tabs below to test drive the interface.
          </p>

          {/* Interactive Mode Selector Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900/80 border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab("sftp")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === "sftp"
                  ? "bg-[#ea580c] text-white shadow-md shadow-orange-500/25"
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <IconFolder size={16} stroke={1.75} />
              <span>Dual-Pane SFTP & Inspector</span>
            </button>
            <button
              onClick={() => setActiveTab("terminal")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === "terminal"
                  ? "bg-[#ea580c] text-white shadow-md shadow-orange-500/25"
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <IconTerminal2 size={16} stroke={1.75} />
              <span>Rust PTY Terminal</span>
            </button>
            <button
              onClick={() => setActiveTab("viewer")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === "viewer"
                  ? "bg-[#ea580c] text-white shadow-md shadow-orange-500/25"
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <IconPhoto size={16} stroke={1.75} />
              <span>Remote Media Viewer</span>
            </button>
          </div>
        </div>

        {/* The Desktop Application Window Mockup */}
        <div className="relative mx-auto max-w-5xl rounded-2xl border border-white/15 bg-[#0e0e16]/95 shadow-2xl shadow-black/80 backdrop-blur-2xl overflow-hidden">
          {/* Window Titlebar */}
          <div className="flex h-11 items-center justify-between border-b border-white/10 bg-[#14141e]/90 px-4 select-none">
            {/* macOS Traffic Lights */}
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90 inline-block shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-amber-500/90 inline-block shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/90 inline-block shadow-sm" />
            </div>

            {/* Window Central Title / Host Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-orange-400 font-semibold">prod-api-01</span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-400">10.0.4.15 (ssh-ed25519)</span>
              <span className="text-neutral-500">•</span>
              <span className="text-emerald-400 font-mono text-[11px]">SFTP Active</span>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Badge variant="secondary" className="text-[10px] py-0 px-2 font-mono">
                Latency: 14ms
              </Badge>
            </div>
          </div>

          {/* Window Body with Sidebar + Main Area */}
          <div className="grid grid-cols-12 min-h-[460px]">
            {/* Left Desktop Sidebar */}
            <div className="col-span-3 sm:col-span-2 border-r border-white/10 bg-[#0B0B10]/80 p-2 sm:p-3 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Workspace
                </div>
                <button
                  onClick={() => setActiveTab("sftp")}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left ${
                    activeTab === "sftp"
                      ? "bg-white/10 text-white font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <IconFolder size={16} stroke={1.75} className="text-orange-400" />
                  <span className="truncate">SFTP Explorer</span>
                </button>
                <button
                  onClick={() => setActiveTab("terminal")}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left ${
                    activeTab === "terminal"
                      ? "bg-white/10 text-white font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <IconTerminal2 size={16} stroke={1.75} className="text-emerald-400" />
                  <span className="truncate">Terminal</span>
                </button>
                <button
                  onClick={() => setActiveTab("viewer")}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left ${
                    activeTab === "viewer"
                      ? "bg-white/10 text-white font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <IconPhoto size={16} stroke={1.75} className="text-indigo-400" />
                  <span className="truncate">Media Viewer</span>
                </button>

                <div className="pt-4 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Saved Hosts
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2 px-2.5 py-1 text-orange-300 bg-orange-500/10 rounded-md">
                    <IconServer size={14} className="text-orange-400" />
                    <span className="truncate font-mono">prod-api-01</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1 text-neutral-400 hover:text-neutral-200">
                    <IconServer size={14} />
                    <span className="truncate font-mono">db-cluster-02</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1 text-neutral-400 hover:text-neutral-200">
                    <IconServer size={14} />
                    <span className="truncate font-mono">staging-worker</span>
                  </div>
                </div>
              </div>

              {/* Bottom Sidebar Vault Status */}
              <div className="pt-2 border-t border-white/10 text-[11px] text-neutral-400 flex items-center gap-1.5 px-1">
                <IconShieldLock size={14} className="text-emerald-400" />
                <span className="truncate font-mono">Vault Locked</span>
              </div>
            </div>

            {/* Main Active Panel */}
            <div className="col-span-9 sm:col-span-10 bg-[#0e0e16] p-4 flex flex-col justify-between relative overflow-hidden">
              {/* TAB 1: DUAL PANE SFTP WITH POPUP INSPECTOR */}
              {activeTab === "sftp" && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  {/* Top Action Bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-500 font-mono">Path:</span>
                      <span className="font-mono bg-white/5 px-2 py-0.5 rounded text-neutral-200 border border-white/10">
                        /var/www/production/releases/v0.2.0
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setInspectorOpen(!inspectorOpen)}
                        className="flex items-center gap-1 bg-orange-500/20 text-orange-300 hover:bg-orange-500/30 border border-orange-500/30 px-2.5 py-1 rounded-lg transition-colors font-medium"
                      >
                        <IconEye size={14} />
                        <span>{inspectorOpen ? "Hide Inspector" : "Inspect Permissions"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Dual Panes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Left Pane: Local Files */}
                    <div className="rounded-xl border border-white/10 bg-neutral-950/60 p-3">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-neutral-400 pb-2 border-b border-white/5">
                        <span>Local (MacBook Pro)</span>
                        <span className="text-neutral-500 font-mono">~/projects/build</span>
                      </div>
                      <div className="space-y-1.5 pt-2 text-xs font-mono">
                        <div className="flex items-center justify-between py-1 px-2 rounded hover:bg-white/5 text-neutral-300">
                          <span className="flex items-center gap-2">
                            <IconFolder size={14} className="text-amber-400" />
                            <span>bin/</span>
                          </span>
                          <span className="text-neutral-500 text-[10px]">DIR</span>
                        </div>
                        <div className="flex items-center justify-between py-1 px-2 rounded hover:bg-white/5 text-neutral-300">
                          <span className="flex items-center gap-2">
                            <IconFileCode size={14} className="text-blue-400" />
                            <span>server.bin</span>
                          </span>
                          <span className="text-neutral-500 text-[10px]">14.2 MB</span>
                        </div>
                        <div className="flex items-center justify-between py-1 px-2 rounded hover:bg-white/5 text-neutral-300">
                          <span className="flex items-center gap-2">
                            <IconFileText size={14} className="text-emerald-400" />
                            <span>deploy.sh</span>
                          </span>
                          <span className="text-neutral-500 text-[10px]">1.8 KB</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Pane: Remote SFTP Files */}
                    <div className="rounded-xl border border-orange-500/20 bg-neutral-950/60 p-3">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-orange-300 pb-2 border-b border-white/5">
                        <span>Remote (prod-api-01)</span>
                        <span className="text-neutral-400 font-mono">/var/www/production</span>
                      </div>
                      <div className="space-y-1.5 pt-2 text-xs font-mono">
                        <div
                          onClick={() => setInspectorOpen(true)}
                          className="flex items-center justify-between py-1 px-2 rounded bg-orange-500/15 border border-orange-500/30 text-orange-200 cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <IconFileCode size={14} className="text-orange-400" />
                            <span className="font-semibold">foxinal-engine</span>
                          </span>
                          <span className="text-orange-300 text-[10px] font-bold">
                            {octal} (rwxr-xr--)
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-1 px-2 rounded hover:bg-white/5 text-neutral-300">
                          <span className="flex items-center gap-2">
                            <IconPhoto size={14} className="text-indigo-400" />
                            <span>banner_hero.webp</span>
                          </span>
                          <span className="text-neutral-500 text-[10px]">420 KB (644)</span>
                        </div>
                        <div className="flex items-center justify-between py-1 px-2 rounded hover:bg-white/5 text-neutral-300">
                          <span className="flex items-center gap-2">
                            <IconFileText size={14} className="text-neutral-400" />
                            <span>config.toml</span>
                          </span>
                          <span className="text-neutral-500 text-[10px]">3.1 KB (600)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive POSIX Inspector Modal Overlay */}
                  {inspectorOpen && (
                    <div className="rounded-xl border border-white/15 bg-[#14141e]/95 p-4 shadow-xl backdrop-blur-xl animate-in zoom-in-95 duration-150">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <IconInfoCircle size={16} className="text-orange-400" />
                          <span className="text-xs font-semibold text-white">
                            File Properties Inspector: <span className="font-mono text-orange-300">foxinal-engine</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="text-neutral-400">Octal Mode:</span>
                          <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">
                            {octal}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 pt-3 text-xs">
                        {/* Owner / User */}
                        <div className="space-y-1.5 p-2 rounded-lg bg-white/5 border border-white/5">
                          <div className="font-semibold text-neutral-200">Owner (User)</div>
                          <div className="space-y-1 text-neutral-300">
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permReadUser}
                                onChange={(e) => setPermReadUser(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Read (r)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permWriteUser}
                                onChange={(e) => setPermWriteUser(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Write (w)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permExecUser}
                                onChange={(e) => setPermExecUser(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Execute (x)</span>
                            </label>
                          </div>
                        </div>

                        {/* Group */}
                        <div className="space-y-1.5 p-2 rounded-lg bg-white/5 border border-white/5">
                          <div className="font-semibold text-neutral-200">Group</div>
                          <div className="space-y-1 text-neutral-300">
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permReadGroup}
                                onChange={(e) => setPermReadGroup(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Read (r)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permWriteGroup}
                                onChange={(e) => setPermWriteGroup(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Write (w)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permExecGroup}
                                onChange={(e) => setPermExecGroup(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Execute (x)</span>
                            </label>
                          </div>
                        </div>

                        {/* Public / Others */}
                        <div className="space-y-1.5 p-2 rounded-lg bg-white/5 border border-white/5">
                          <div className="font-semibold text-neutral-200">Others</div>
                          <div className="space-y-1 text-neutral-300">
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permReadOther}
                                onChange={(e) => setPermReadOther(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Read (r)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permWriteOther}
                                onChange={(e) => setPermWriteOther(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Write (w)</span>
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={permExecOther}
                                onChange={(e) => setPermExecOther(e.target.checked)}
                                className="accent-orange-500 rounded"
                              />
                              <span>Execute (x)</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: TERMINAL */}
              {activeTab === "terminal" && (
                <div className="space-y-3 font-mono text-xs animate-in fade-in duration-200">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-neutral-400">
                    <span className="text-emerald-400 font-bold">root@prod-api-01:</span>
                    <span className="text-neutral-300">~# cargo --version && uname -a</span>
                  </div>
                  <div className="space-y-1 text-neutral-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
                    <p className="text-neutral-400">
                      cargo 1.81.0 (2dbb164 2026-08-10)
                    </p>
                    <p className="text-neutral-400">
                      Linux prod-api-01 6.8.0-40-generic #40-Ubuntu SMP PREEMPT_DYNAMIC aarch64
                    </p>
                    <p className="text-orange-400 pt-2">
                      ⚡ Starting Foxinal High-Throughput Async SFTP Daemon on port 2222...
                    </p>
                    <p className="text-emerald-400">
                      [OK] PTY pseudo-terminal bridge initialized with 0.4ms latency.
                    </p>
                    <p className="text-neutral-300">
                      [OK] Master vault key verified with SHA-256 PBKDF2 HMAC.
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-neutral-100">
                      <span className="text-emerald-400 font-bold">danial@prod-api-01:~$</span>
                      <span className="inline-block w-2 h-4 bg-orange-500 animate-pulse" />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: MEDIA VIEWER */}
              {activeTab === "viewer" && (
                <div className="flex flex-col items-center justify-center space-y-4 py-4 text-center animate-in fade-in duration-200">
                  <div className="relative w-48 h-32 rounded-xl overflow-hidden border border-white/20 shadow-xl bg-gradient-to-br from-orange-500/20 to-indigo-500/20 flex items-center justify-center">
                    <Image
                      src="/logo.svg"
                      alt="Remote Preview"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                    <div className="absolute bottom-1 right-2 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-mono text-neutral-300">
                      1024 x 1024 • SVG
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-white">
                      Built-in SFTP Image & Asset Previewer
                    </div>
                    <p className="text-xs text-neutral-400 max-w-md">
                      Stream and inspect PNG, JPG, WebP, SVG, and binary properties directly from remote servers without saving copies to local cache directories.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
