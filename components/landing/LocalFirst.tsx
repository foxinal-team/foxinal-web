import { IconBrandGithub, IconLock, IconCpu, IconCloudOff } from "@tabler/icons-react";

const POINTS = [
  {
    icon: IconCloudOff,
    title: "No account required",
    body: "Inventory lives on your device. There is no Foxinal cloud sync for hosts or credentials.",
    code: "MODE=local",
  },
  {
    icon: IconLock,
    title: "Optional encrypted vault",
    body: "Turn on a master password when you want AES-GCM encryption at rest — key material stays in memory while unlocked.",
    code: "vault=AES-GCM",
  },
  {
    icon: IconCpu,
    title: "Native Tauri shell",
    body: "Rust backend, real PTY, and a lightweight installer — closer to a native tool than an Electron bundle.",
    code: "engine=tauri+rust",
  },
];

export function LocalFirst() {
  return (
    <section id="local-first" className="fox-section-anchor fox-section relative py-10 sm:py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10 md:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400/90 mb-3 font-mono">
            // privacy
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Private by default
          </h2>
          <p className="mt-3 sm:mt-4 text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            Foxinal keeps your connection inventory on the machine you trust. Open
            source core, notify-only update checks against GitHub releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="fox-panel fox-hud-corners rounded-2xl p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/25 bg-orange-500/10">
                    <Icon size={20} stroke={1.75} className="text-orange-400" />
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-emerald-400/80 uppercase">
                    {point.code}
                  </span>
                </div>
                <h3 className="font-sans text-lg font-semibold text-white">{point.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{point.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10">
          <a
            href="https://github.com/foxinal-team/foxinal-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition-colors min-h-11 font-mono"
          >
            <IconBrandGithub size={18} stroke={1.75} />
            github.com/foxinal-team/foxinal-app
          </a>
        </div>
      </div>
    </section>
  );
}
