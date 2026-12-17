import type { Metadata } from "next";
import { Atmosphere } from "@/components/Atmosphere";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://foxinal.dev"),
  title: "Foxinal — SSH connections, organized.",
  description:
    "Local-first SSH & SFTP desktop client. Nested host groups, multi-tab terminals, dual-pane files, and an optional encrypted vault. Built with Tauri and Rust.",
  keywords: [
    "SSH client",
    "SFTP client",
    "Tauri",
    "Rust",
    "Terminal",
    "local-first",
    "developer tools",
    "sysadmin",
  ],
  authors: [{ name: "Foxinal Team" }],
  icons: {
    icon: "/logo.svg",
    apple: "/app-icon.png",
  },
  openGraph: {
    title: "Foxinal — SSH connections, organized.",
    description:
      "Local-first SSH & SFTP for macOS and Linux. Nested groups, terminals, dual-pane SFTP, optional vault.",
    url: "https://foxinal.dev",
    siteName: "Foxinal",
    images: [
      {
        url: "/app-icon.png",
        width: 1024,
        height: 1024,
        alt: "Foxinal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Foxinal — SSH connections, organized.",
    description:
      "Local-first SSH & SFTP for macOS and Linux. Nested groups, terminals, dual-pane SFTP, optional vault.",
    images: ["/app-icon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[var(--background)] text-[var(--foreground)] antialiased selection:bg-orange-500/30 selection:text-[var(--submit-fg)]">
        <Atmosphere />
        <Navbar />
        <main className="flex-1 w-full min-w-0">{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors theme="dark" />
      </body>
    </html>
  );
}
