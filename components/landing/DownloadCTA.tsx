"use client";

import { useEffect, useMemo, useState } from "react";
import {
  IconDownload,
  IconBrandApple,
  IconBrandUbuntu,
  IconChevronDown,
  IconCheck,
  IconLoader2,
} from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type PlatformId = "mac_arm" | "mac_intel" | "linux_appimage" | "linux_deb" | "linux_rpm";

type PlatformOption = {
  id: PlatformId;
  name: string;
  os: "macos" | "linux";
  arch: string;
  format: string;
  match: (assetName: string) => boolean;
};

const PLATFORM_DEFS: PlatformOption[] = [
  {
    id: "mac_arm",
    name: "macOS (Apple Silicon)",
    os: "macos",
    arch: "ARM64",
    format: ".dmg",
    match: (n) => n.endsWith("_aarch64.dmg") || n.endsWith("aarch64.dmg"),
  },
  {
    id: "mac_intel",
    name: "macOS (Intel)",
    os: "macos",
    arch: "x64",
    format: ".dmg",
    match: (n) => n.endsWith("_x64.dmg") || (n.includes("_x64") && n.endsWith(".dmg")),
  },
  {
    id: "linux_appimage",
    name: "Linux (AppImage)",
    os: "linux",
    arch: "x64",
    format: ".AppImage",
    match: (n) => n.endsWith(".AppImage"),
  },
  {
    id: "linux_deb",
    name: "Linux (Debian / Ubuntu)",
    os: "linux",
    arch: "x64",
    format: ".deb",
    match: (n) => n.endsWith(".deb"),
  },
  {
    id: "linux_rpm",
    name: "Linux (Fedora / RHEL)",
    os: "linux",
    arch: "x64",
    format: ".rpm",
    match: (n) => n.endsWith(".rpm"),
  },
];

const RELEASES_PAGE = "https://github.com/foxinal-team/foxinal-app/releases/latest";
const RELEASES_API =
  "https://api.github.com/repos/foxinal-team/foxinal-app/releases/latest";

type ResolvedPlatform = PlatformOption & {
  filename: string;
  url: string;
};

function pickDefaultId(userAgent: string, platform: string): PlatformId {
  const ua = userAgent.toLowerCase();
  const p = platform.toLowerCase();
  if (ua.includes("linux") && !ua.includes("android")) return "linux_appimage";
  if (ua.includes("mac") || p.includes("mac")) return "mac_arm";
  return "mac_arm";
}

function platformIcon(os: "macos" | "linux") {
  if (os === "macos") return <IconBrandApple size={18} stroke={1.75} />;
  return <IconBrandUbuntu size={18} stroke={1.75} />;
}

export function DownloadCTA({
  size = "lg",
  layout = "inline",
}: {
  size?: "default" | "lg";
  /** stack = button + GitHub link centered column (hero); inline = side-by-side on sm+ */
  layout?: "inline" | "stack";
}) {
  const [version, setVersion] = useState<string | null>(null);
  const [options, setOptions] = useState<ResolvedPlatform[]>([]);
  const [selectedId, setSelectedId] = useState<PlatformId>("mac_arm");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(RELEASES_API, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) throw new Error("release fetch failed");
        const data = (await res.json()) as {
          tag_name?: string;
          assets?: { name: string; browser_download_url: string }[];
        };
        if (cancelled) return;

        const tag = (data.tag_name || "").replace(/^v/, "");
        const assets = data.assets || [];
        const resolved: ResolvedPlatform[] = [];

        for (const def of PLATFORM_DEFS) {
          const asset = assets.find((a) => def.match(a.name));
          if (!asset) continue;
          resolved.push({
            ...def,
            filename: asset.name,
            url: asset.browser_download_url,
          });
        }

        setVersion(tag || null);
        setOptions(resolved);

        const preferred = pickDefaultId(
          window.navigator.userAgent,
          window.navigator.platform || "",
        );
        if (resolved.some((o) => o.id === preferred)) {
          setSelectedId(preferred);
        } else if (resolved[0]) {
          setSelectedId(resolved[0].id);
        }
      } catch {
        if (!cancelled) {
          setOptions([]);
          setVersion(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const selected = useMemo(
    () => options.find((o) => o.id === selectedId) ?? options[0] ?? null,
    [options, selectedId],
  );

  const pad = size === "lg" ? "px-5 py-3.5 sm:px-6" : "px-4 py-3";

  if (loading) {
    return (
      <div className="inline-flex min-h-[52px] items-center gap-2 text-sm text-neutral-400">
        <IconLoader2 size={16} className="animate-spin" />
        Checking latest release…
      </div>
    );
  }

  if (!selected) {
    return (
      <a
        href={RELEASES_PAGE}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl ${pad} btn-fox-primary text-sm sm:text-base`}
      >
        <IconDownload size={18} stroke={1.75} />
        Download from GitHub
      </a>
    );
  }

  const stack = layout === "stack";

  return (
    <div
      className={
        stack
          ? "flex w-full flex-col items-center gap-2.5"
          : "flex w-full max-w-md sm:max-w-none flex-col sm:inline-flex sm:w-auto sm:flex-row items-stretch sm:items-center gap-3"
      }
    >
      <div className="inline-flex w-full sm:w-auto justify-center rounded-xl p-0.5 shadow-xl shadow-orange-500/25 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700">
        <a
          href={selected.url}
          className={`flex flex-1 items-center gap-2.5 ${pad} rounded-[10px] bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white font-semibold text-sm sm:text-base hover:from-orange-400 hover:to-orange-600 transition-all active:scale-[0.98]`}
        >
          {platformIcon(selected.os)}
          <div className="flex min-w-0 flex-col text-left">
            <span className="leading-tight truncate">
              Download for {selected.os === "macos" ? "macOS" : "Linux"}
            </span>
            <span className="text-[11px] font-normal text-orange-100/80 font-mono">
              {version ? `v${version}` : "latest"} · {selected.arch} {selected.format}
            </span>
          </div>
        </a>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex shrink-0 items-center justify-center px-3.5 border-l border-white/20 text-white hover:bg-white/10 rounded-r-[10px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              aria-label="Select platform"
            >
              <IconChevronDown size={18} stroke={2} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[min(20rem,calc(100vw-2rem))]">
            <DropdownMenuLabel className="text-neutral-400 text-xs">
              macOS & Linux builds
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {options.map((plat) => {
              const isSelected = selected.id === plat.id;
              return (
                <DropdownMenuItem
                  key={plat.id}
                  onClick={() => setSelectedId(plat.id)}
                  className="flex items-center justify-between py-2.5 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-orange-400 shrink-0">{platformIcon(plat.os)}</span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-neutral-100">{plat.name}</span>
                      <span className="text-[11px] text-neutral-400 font-mono truncate">
                        {plat.filename}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <IconCheck size={16} stroke={2} className="text-orange-400 shrink-0 ml-2" />
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <a
        href={RELEASES_PAGE}
        target="_blank"
        rel="noopener noreferrer"
        className="px-2 py-1 text-center text-xs text-neutral-500 hover:text-orange-300 transition-colors"
      >
        All releases on GitHub →
      </a>
    </div>
  );
}
