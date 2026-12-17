"use client";

import React, { useEffect, useState } from "react";
import {
  IconDownload,
  IconBrandApple,
  IconBrandWindows,
  IconBrandUbuntu,
  IconChevronDown,
  IconCheck,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PlatformOption {
  id: string;
  name: string;
  os: "macos" | "windows" | "linux";
  arch: string;
  filename: string;
  format: string;
  url: string;
}

const PLATFORMS: PlatformOption[] = [
  {
    id: "mac_arm",
    name: "macOS (Apple Silicon M1/M2/M3/M4)",
    os: "macos",
    arch: "ARM64",
    filename: "Foxinal_0.2.0_aarch64.dmg",
    format: ".dmg",
    url: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_aarch64.dmg",
  },
  {
    id: "mac_intel",
    name: "macOS (Intel)",
    os: "macos",
    arch: "x64",
    filename: "Foxinal_0.2.0_x64.dmg",
    format: ".dmg",
    url: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_x64.dmg",
  },
  {
    id: "win_x64",
    name: "Windows (64-bit Installer)",
    os: "windows",
    arch: "x64",
    filename: "Foxinal_0.2.0_x64_en-US.msi",
    format: ".msi",
    url: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_x64_en-US.msi",
  },
  {
    id: "linux_appimage",
    name: "Linux (Universal AppImage)",
    os: "linux",
    arch: "x64",
    filename: "foxinal_0.2.0_amd64.AppImage",
    format: ".AppImage",
    url: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/foxinal_0.2.0_amd64.AppImage",
  },
  {
    id: "linux_deb",
    name: "Linux (.deb Debian/Ubuntu)",
    os: "linux",
    arch: "x64",
    filename: "foxinal_0.2.0_amd64.deb",
    format: ".deb",
    url: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/foxinal_0.2.0_amd64.deb",
  },
];

export function DownloadCTA({ size = "lg" }: { size?: "default" | "lg" }) {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformOption>(PLATFORMS[0]);
  const [detectedOS, setDetectedOS] = useState<string>("macOS");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const userAgent = window.navigator.userAgent.toLowerCase();
    const platform = window.navigator.platform?.toLowerCase() || "";

    if (userAgent.includes("win")) {
      setSelectedPlatform(PLATFORMS[2]); // Windows
      setDetectedOS("Windows");
    } else if (userAgent.includes("linux") && !userAgent.includes("android")) {
      setSelectedPlatform(PLATFORMS[3]); // Linux AppImage
      setDetectedOS("Linux");
    } else if (userAgent.includes("mac") || platform.includes("mac")) {
      // Check if ARM or Intel
      setSelectedPlatform(PLATFORMS[0]); // Apple Silicon default
      setDetectedOS("macOS (Apple Silicon)");
    }
  }, []);

  const getPlatformIcon = (os: string) => {
    switch (os) {
      case "macos":
        return <IconBrandApple size={18} stroke={1.75} />;
      case "windows":
        return <IconBrandWindows size={18} stroke={1.75} />;
      case "linux":
        return <IconBrandUbuntu size={18} stroke={1.75} />;
      default:
        return <IconDownload size={18} stroke={1.75} />;
    }
  };

  return (
    <div className="inline-flex flex-col sm:flex-row items-center gap-2" id="download">
      {/* Primary OS Download Button */}
      <div className="inline-flex rounded-xl p-0.5 shadow-xl shadow-orange-500/20 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700">
        <a
          href={selectedPlatform.url}
          className="flex items-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white font-semibold text-sm sm:text-base hover:from-orange-400 hover:to-orange-600 transition-all active:scale-[0.98]"
        >
          {getPlatformIcon(selectedPlatform.os)}
          <div className="flex flex-col text-left">
            <span className="leading-tight">Download for {selectedPlatform.os === "macos" ? "macOS" : selectedPlatform.os === "windows" ? "Windows" : "Linux"}</span>
            <span className="text-[11px] font-normal text-orange-100/80 font-mono">
              v0.2.0 • {selectedPlatform.arch} {selectedPlatform.format}
            </span>
          </div>
        </a>

        {/* Dropdown Toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex items-center justify-center px-3 border-l border-white/20 text-white hover:bg-white/10 rounded-r-[10px] transition-colors focus:outline-none"
              aria-label="Select OS platform"
            >
              <IconChevronDown size={18} stroke={2} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="text-neutral-400 text-xs">
              Select Architecture & OS
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {PLATFORMS.map((plat) => {
              const isSelected = selectedPlatform.id === plat.id;
              return (
                <DropdownMenuItem
                  key={plat.id}
                  onClick={() => setSelectedPlatform(plat)}
                  className="flex items-center justify-between py-2.5 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-orange-400">{getPlatformIcon(plat.os)}</span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-neutral-100">
                        {plat.name}
                      </span>
                      <span className="text-[11px] text-neutral-400 font-mono">
                        {plat.filename}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <IconCheck size={16} stroke={2} className="text-orange-400" />
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <a
        href="https://github.com/foxinal-team/foxinal-app/releases"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-3 text-xs text-neutral-400 hover:text-white transition-colors"
      >
        View all binaries on GitHub →
      </a>
    </div>
  );
}
