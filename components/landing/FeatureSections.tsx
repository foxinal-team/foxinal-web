import {
  IconFolder,
  IconTerminal2,
  IconArrowsLeftRight,
  IconShieldLock,
  IconCommand,
  IconWindowMaximize,
  IconSearch,
  IconKey,
} from "@tabler/icons-react";

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  icon: typeof IconFolder;
  accent: string;
};

const FEATURES: Feature[] = [
  {
    id: "inventory",
    eyebrow: "Inventory",
    title: "Hosts grouped the way you think",
    body: "Build a nested tree of groups and SSH hosts. Search across folders, switch list or grid, drag to rearrange, and import or export JSON when you need a backup.",
    points: [
      "Nested groups with drag, cut/paste, and Move to…",
      "Password or private-key auth per host",
      "Command palette (⌘/Ctrl+K) to jump anywhere",
    ],
    icon: IconFolder,
    accent: "text-orange-400 bg-orange-500/10 border-orange-500/25",
  },
  {
    id: "terminal",
    eyebrow: "Terminals",
    title: "Sessions that stay open while you switch",
    body: "Local shells and SSH tabs keep running in the background. Split panes, search scrollback, pop a tab into its own window, and reconnect when a ready session drops.",
    points: [
      "Multi-tab local + SSH with xterm.js and a real PTY",
      "Horizontal / vertical splits and pop-out windows",
      "Keep-alive, auto-reconnect, and scrollback search",
    ],
    icon: IconTerminal2,
    accent: "text-amber-300 bg-amber-500/10 border-amber-500/25",
  },
  {
    id: "sftp",
    eyebrow: "SFTP",
    title: "Files beside your shells",
    body: "Dual-pane local and remote browsing with drag-and-drop transfers, an in-app editor with syntax highlighting, permissions inspector, and remote image preview.",
    points: [
      "Create, rename, delete, and transfer with progress",
      "Edit remote configs without leaving Foxinal",
      "chmod / chown inspector and sudo transfer when needed",
    ],
    icon: IconArrowsLeftRight,
    accent: "text-sky-300 bg-sky-500/10 border-sky-500/25",
  },
  {
    id: "security",
    eyebrow: "Security",
    title: "Lock it when you need to",
    body: "Leave the vault open on a personal machine, or set a master password and encrypt inventory at rest. Manage trusted SSH host keys from Settings.",
    points: [
      "Optional AES-GCM vault with PBKDF2 derivation",
      "Idle lock and lock when the app is hidden",
      "Trusted hosts list with SHA-256 fingerprints",
    ],
    icon: IconShieldLock,
    accent: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
  },
];

const EXTRAS = [
  {
    icon: IconCommand,
    title: "Command palette",
    body: "Jump to hosts, sessions, and settings without digging through menus.",
  },
  {
    icon: IconWindowMaximize,
    title: "Pop-out windows",
    body: "Detach a terminal or SFTP tab into its own native frame, then reattach.",
  },
  {
    icon: IconSearch,
    title: "Deep search",
    body: "Find hosts across nested groups, or search inside terminal scrollback.",
  },
  {
    icon: IconKey,
    title: "Host key trust",
    body: "App-scoped known_hosts with trust-and-retry when a fingerprint changes.",
  },
];

export function FeatureSections() {
  return (
    <section id="features" className="fox-section-anchor fox-section relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 md:space-y-20 py-10 sm:py-14 md:py-16">
        <div className="max-w-2xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400/90 mb-3 font-mono">
            // capabilities
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Built for the SSH work you already do
          </h2>
          <p className="mt-3 sm:mt-4 text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed">
            Inventory, terminals, and files in one desktop shell — not a cloud
            account with a thin client on top.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-16 md:space-y-20">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const flip = index % 2 === 1;
            return (
              <article
                key={feature.id}
                id={feature.id}
                className="fox-section-anchor grid gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 items-center"
              >
                <div
                  className={`lg:col-span-5 space-y-4 sm:space-y-5 order-1 ${
                    flip ? "lg:col-start-8 lg:order-2" : ""
                  }`}
                >
                  <div
                    className={`inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border ${feature.accent}`}
                  >
                    <Icon size={20} stroke={1.75} />
                  </div>
                  <div className="space-y-2.5 sm:space-y-3">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                      {feature.eyebrow}
                    </p>
                    <h3 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white text-balance">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                      {feature.body}
                    </p>
                  </div>
                  <ul className="space-y-2 sm:space-y-2.5 pt-1">
                    {feature.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-sm text-neutral-300 leading-snug"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-6 order-2 ${
                    flip
                      ? "lg:col-start-1 lg:row-start-1 lg:order-1"
                      : "lg:col-start-7"
                  }`}
                >
                  <FeaturePanel featureId={feature.id} title={feature.eyebrow} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-8 sm:pt-10 border-t border-white/10">
          {EXTRAS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="fox-extra-tile rounded-2xl p-4 sm:p-5 space-y-2.5"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10">
                  <Icon size={18} stroke={1.75} className="text-orange-400" />
                </div>
                <h3 className="font-sans text-base font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PanelChrome({ title, trailing }: { title: string; trailing?: string }) {
  return (
    <div className="flex items-center gap-3 text-neutral-500 pb-3 mb-3 border-b border-white/10">
      <div className="fox-window-dots" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <span className="truncate text-[11px] sm:text-xs">{title}</span>
      {trailing ? (
        <span className="ml-auto shrink-0 text-[11px] sm:text-xs text-orange-400/90">
          {trailing}
        </span>
      ) : null}
    </div>
  );
}

function FeaturePanel({ featureId, title }: { featureId: string; title: string }) {
  if (featureId === "inventory") {
    return (
      <div className="fox-panel fox-hud-corners rounded-2xl p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed">
        <PanelChrome title={title.toLowerCase()} trailing="search · nested" />
        <div className="space-y-2 text-neutral-300">
          <p className="text-neutral-500">▾ production</p>
          <p className="pl-3 sm:pl-4">▸ edge-gateway · 10.0.4.15</p>
          <p className="pl-3 sm:pl-4 flex items-center gap-2 text-white">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            api-01 · api.prod.internal
          </p>
          <p className="pl-3 sm:pl-4">▸ db-primary · 10.0.8.2</p>
          <p className="text-neutral-500 pt-2">▾ staging</p>
          <p className="pl-3 sm:pl-4">▸ web-blue · staging.example</p>
        </div>
        <p className="mt-4 pt-3 border-t border-white/10 text-[10px] sm:text-[11px] tracking-wider uppercase text-orange-400/70">
          ⌘K · jump anywhere
        </p>
      </div>
    );
  }

  if (featureId === "terminal") {
    return (
      <div className="fox-panel fox-hud-corners rounded-2xl p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed">
        <PanelChrome title="sessions" />
        <div className="flex flex-wrap items-center gap-2 text-neutral-500 pb-3 mb-3 -mt-1">
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-neutral-200">local</span>
          <span className="rounded-md bg-orange-500/20 px-2 py-0.5 text-orange-200 ring-1 ring-orange-400/30">
            api-01
          </span>
          <span className="rounded-md px-2 py-0.5 text-neutral-500">+</span>
          <span className="sm:ml-auto inline-flex items-center gap-1.5 text-emerald-400/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            connected
          </span>
        </div>
        <div className="space-y-1.5 text-neutral-300 break-all sm:break-normal">
          <p>
            <span className="text-orange-400">danial@api-01</span>
            <span className="text-neutral-500">:~$</span> systemctl status nginx
          </p>
          <p className="text-emerald-400/90">● nginx.service — active (running)</p>
          <p className="fox-cursor-blink text-neutral-400">
            <span className="text-orange-400">danial@api-01</span>
            <span className="text-neutral-500">:~$</span>
          </p>
        </div>
      </div>
    );
  }

  if (featureId === "sftp") {
    return (
      <div className="fox-panel fox-hud-corners rounded-2xl p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed">
        <PanelChrome title="sftp" trailing="dual-pane" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="min-w-0">
            <p className="text-neutral-500 pb-2 mb-2 border-b border-white/10">local</p>
            <p className="text-neutral-300 truncate">nginx.conf</p>
            <p className="text-neutral-300 truncate">.env.prod</p>
            <p className="text-white truncate">deploy.sh</p>
          </div>
          <div className="min-w-0">
            <p className="text-neutral-500 pb-2 mb-2 border-b border-white/10">remote</p>
            <p className="text-neutral-300 truncate">/etc/nginx/</p>
            <p className="text-orange-300 truncate">sites-available/</p>
            <p className="text-neutral-300 truncate">ssl/</p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 space-y-2">
          <div className="flex items-center justify-between text-[11px] sm:text-[12px] text-neutral-500">
            <span>deploy.sh → remote</span>
            <span className="text-orange-300/90">68%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fox-panel fox-hud-corners rounded-2xl p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed">
      <PanelChrome title="settings → security" trailing="vault on" />
      <div className="space-y-2.5 text-neutral-300">
        <p className="flex items-center justify-between gap-3">
          <span>master password</span>
          <span className="text-emerald-400/90">set</span>
        </p>
        <p className="flex items-center justify-between gap-3">
          <span>auto-lock</span>
          <span className="text-neutral-400">15 min idle</span>
        </p>
        <p className="flex items-center justify-between gap-3">
          <span>lock when hidden</span>
          <span className="text-emerald-400/90">on</span>
        </p>
        <p className="pt-2 text-neutral-500 border-t border-white/10">trusted hosts · 12 entries</p>
        <p className="text-neutral-400 break-all text-[11px] sm:text-[12px]">
          api.prod.internal · SHA256:Ab…
        </p>
      </div>
    </div>
  );
}
