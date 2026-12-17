import { Changelog, Feedback } from "./types";

export const MOCK_CHANGELOGS: Changelog[] = [
  {
    id: "c1a0248a-7c98-4c8d-8a21-998811223344",
    version: "0.2.0",
    release_date: "2026-08-30",
    title: "File Properties Inspector & Built-in SFTP Image Viewer",
    summary:
      "Introduces visual Unix permission management, octal calculator, and built-in image viewer for remote and local files.",
    content_markdown: `### 🌟 Highlights

- **SFTP Image Viewer**: View remote server images directly without downloading to temporary directories.
- **File Properties Modal**: Inspect POSIX permissions, calculate octal masks in real-time, and toggle read/write/execute bits with single clicks.
- **Rust SFTP Engine**: High-throughput file transfers powered by \`ssh2\` asynchronous streaming channels.

### 🚀 Improvements
- Added thumbnail caching for remote media assets.
- Responsive dual-pane layout with adjustable split ratios.
- Streamlined connection manager with instant reconnect on sleep wake.

### 🐛 Bug Fixes
- Fixed path normalization on Windows when navigating nested SFTP symlinks.
- Corrected terminal viewport scroll jump when selecting multiple lines of output.`,
    download_urls: {
      mac_arm: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_aarch64.dmg",
      mac_intel: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_x64.dmg",
      win_x64: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/Foxinal_0.2.0_x64_en-US.msi",
      linux_appimage: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/foxinal_0.2.0_amd64.AppImage",
      linux_deb: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.2.0/foxinal_0.2.0_amd64.deb",
    },
    is_published: true,
    created_at: "2026-08-30T00:00:00Z",
  },
  {
    id: "b2b1359b-8d09-5d9e-9b32-112233445566",
    version: "0.1.5",
    release_date: "2026-08-15",
    title: "Dual-Pane File Manager & Transfer Queue",
    summary:
      "Full dual-pane remote/local file browser with background transfer queue and drag-and-drop support.",
    content_markdown: `### 🌟 Highlights

- **Dual-Pane File Manager**: Side-by-side exploration between local disk and remote SSH servers.
- **Background Transfer Queue**: Resumable multi-file and directory uploads with real-time transfer progress bars.
- **xterm.js Integration**: Low-latency terminal with custom color schemes and 24-bit TrueColor rendering.

### 🚀 Improvements
- Added support for custom SSH identity files (\`id_ed25519\`, \`id_rsa\`).
- Smooth mouse scrolling and copy/paste keybinding parity across macOS, Windows, and Linux.`,
    download_urls: {
      mac_arm: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.5/Foxinal_0.1.5_aarch64.dmg",
      mac_intel: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.5/Foxinal_0.1.5_x64.dmg",
      win_x64: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.5/Foxinal_0.1.5_x64_en-US.msi",
      linux_appimage: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.5/foxinal_0.1.5_amd64.AppImage",
      linux_deb: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.5/foxinal_0.1.5_amd64.deb",
    },
    is_published: true,
    created_at: "2026-08-15T00:00:00Z",
  },
  {
    id: "a3c2460c-9e10-6e0f-0c43-223344556677",
    version: "0.1.0",
    release_date: "2026-07-28",
    title: "Foxinal Initial Public Preview",
    summary:
      "First public release of Foxinal — high-performance Tauri & Rust SSH terminal and encrypted vault.",
    content_markdown: `### 🌟 Welcome to Foxinal

Foxinal is designed from the ground up to replace heavy Electron SSH clients with a blazing-fast, secure desktop experience:

- **Local-First Zero-Knowledge Vault**: Master password encryption with AES-256-GCM.
- **Native Rust PTY Engine**: Minimal RAM consumption (~45MB baseline) with immediate startup.
- **Liquid Glass Design**: Dark-first UI engineered for developers and sysadmins.`,
    download_urls: {
      mac_arm: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.0/Foxinal_0.1.0_aarch64.dmg",
      mac_intel: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.0/Foxinal_0.1.0_x64.dmg",
      win_x64: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.0/Foxinal_0.1.0_x64_en-US.msi",
      linux_appimage: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.0/foxinal_0.1.0_amd64.AppImage",
      linux_deb: "https://github.com/foxinal-team/foxinal-app/releases/download/v0.1.0/foxinal_0.1.0_amd64.deb",
    },
    is_published: true,
    created_at: "2026-07-28T00:00:00Z",
  },
];

export const MOCK_FEEDBACK: Feedback[] = [
  {
    id: "f111-2222-3333-4444",
    type: "feature",
    title: "SSH Certificate Authority & Hardware Key (YubiKey) Support",
    description:
      "Allow authenticating to remote hosts using FIDO2 / PKCS#11 hardware security keys (e.g. YubiKey 5 series) and OpenSSH certificates.",
    author_name: "Alex Rivera",
    author_email: "alex@example.com",
    status: "in_progress",
    upvotes: 42,
    created_at: "2026-08-25T14:20:00Z",
  },
  {
    id: "f222-3333-4444-5555",
    type: "feature",
    title: "Multi-Tab Split Panes (Grid Terminal View)",
    description:
      "Support splitting a single workspace into horizontal and vertical terminal tiles for monitoring multiple servers side-by-side.",
    author_name: "Elena Rostova",
    author_email: "elena@example.com",
    status: "planned",
    upvotes: 35,
    created_at: "2026-08-26T09:12:00Z",
  },
  {
    id: "f333-4444-5555-6666",
    type: "bug",
    title: "SFTP Symlink Directory Depth Loop Warning",
    description:
      "When expanding recursive symlink structures on remote Linux servers, add a recursion guard to prevent infinite traversal.",
    author_name: "Marcus Chen",
    author_email: "marcus@example.com",
    status: "completed",
    upvotes: 19,
    created_at: "2026-08-24T18:45:00Z",
  },
  {
    id: "f444-5555-6666-7777",
    type: "feature",
    title: "Port Forwarding & SOCKS5 Tunnel Manager",
    description:
      "A visual manager to configure and toggle local, remote, and dynamic (SOCKS5) port forward tunnels with status indicators.",
    author_name: "Sarah Jenkins",
    author_email: "sarah@example.com",
    status: "under_review",
    upvotes: 28,
    created_at: "2026-08-28T11:30:00Z",
  },
  {
    id: "f555-6666-7777-8888",
    type: "bug",
    title: "xterm font kerning glitch with Nerd Fonts ligatures on Wayland",
    description:
      "Some powerline glyphs were rendered with slight right-clipping when custom subpixel anti-aliasing is enabled.",
    author_name: "Devon K.",
    author_email: "devon@example.com",
    status: "under_review",
    upvotes: 11,
    created_at: "2026-08-29T16:05:00Z",
  },
];
