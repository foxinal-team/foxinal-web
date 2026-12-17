export const siteConfig = {
  name: "Foxinal",
  tagline: "SSH connections, organized.",
  description:
    "Local-first SSH & SFTP desktop client for macOS and Linux. Nested host groups, multi-tab terminals, dual-pane files, and an optional encrypted vault. Built with Tauri and Rust.",
  shortDescription:
    "Local-first SSH & SFTP for macOS and Linux. Nested groups, terminals, dual-pane SFTP, optional vault.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://foxinal.vercel.app").replace(
    /\/$/,
    "",
  ),
  locale: "en_US",
  githubApp: "https://github.com/foxinal-team/foxinal-app",
  githubWeb: "https://github.com/foxinal-team/foxinal-web",
  ogImage: "/app-icon.png",
  keywords: [
    "SSH client",
    "SFTP client",
    "SSH terminal",
    "macOS SSH",
    "Linux SSH",
    "Tauri",
    "Rust",
    "local-first",
    "developer tools",
    "sysadmin",
    "remote server",
    "encrypted vault",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
