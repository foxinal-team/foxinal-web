"use client";

export function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[var(--background)]" />

      {/* Primary warm fox glow — DESIGN.md */}
      <div
        className="absolute -top-[22%] left-1/2 h-[620px] w-[980px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
        style={{
          background: "radial-gradient(circle, #ea580c 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-[28%] -right-[12%] h-[420px] w-[420px] rounded-full opacity-[0.12] blur-[120px] fox-atmosphere-drift"
        style={{
          background: "radial-gradient(circle, #f97316 0%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-[12%] -left-[10%] h-[360px] w-[360px] rounded-full opacity-[0.08] blur-[110px] fox-atmosphere-drift-alt"
        style={{
          background: "radial-gradient(circle, #34d399 0%, transparent 72%)",
        }}
      />

      <div className="fox-stars absolute inset-0 opacity-70" aria-hidden />

      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 20%, transparent 30%, color-mix(in srgb, var(--background) 55%, transparent) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--background)_60%,transparent)] to-[var(--background)]" />
      <div className="fox-scanline opacity-[0.08]" aria-hidden />
    </div>
  );
}
