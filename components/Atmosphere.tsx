"use client";

export function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      {/* Primary Warm Fox Glow (Top Center) */}
      <div
        className="absolute -top-[25%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #ea580c 0%, transparent 70%)",
        }}
      />

      {/* Secondary Cool Indigo Glow (Middle Right) */}
      <div
        className="absolute top-[35%] -right-[10%] w-[600px] h-[600px] rounded-full opacity-15 blur-[140px]"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
        }}
      />

      {/* Subtle Warm Glow (Bottom Left) */}
      <div
        className="absolute bottom-[5%] -left-[10%] w-[500px] h-[500px] rounded-full opacity-10 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #f97316 0%, transparent 70%)",
        }}
      />

      {/* Deep Obsidian Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0B10]/60 to-[#0B0B10]" />
    </div>
  );
}
