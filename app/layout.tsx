import type { Metadata } from "next";
import { Atmosphere } from "@/components/Atmosphere";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://foxinal.dev"),
  title: "Foxinal — The Modern, Local-First SSH & SFTP Client for Developers",
  description:
    "Blazing-fast terminal, dual-pane remote file manager, inline file inspector, and zero-knowledge encrypted vault. Engineered with Rust and Tauri.",
  keywords: [
    "SSH client",
    "SFTP client",
    "Tauri",
    "Rust",
    "Terminal",
    "POSIX permissions",
    "developer tools",
    "sysadmin",
  ],
  authors: [{ name: "Foxinal Team" }],
  icons: {
    icon: "/logo.svg",
    apple: "/app-icon.png",
  },
  openGraph: {
    title: "Foxinal — Modern Local-First SSH & SFTP Client",
    description:
      "Blazing-fast terminal, dual-pane remote file manager, inline POSIX inspector, and zero-knowledge encrypted vault.",
    url: "https://foxinal.dev",
    siteName: "Foxinal",
    images: [
      {
        url: "/app-icon.png",
        width: 1024,
        height: 1024,
        alt: "Foxinal Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Foxinal — Modern Local-First SSH & SFTP Client",
    description:
      "Blazing-fast terminal, dual-pane remote file manager, inline POSIX inspector, and zero-knowledge encrypted vault.",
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
      <body className="min-h-screen flex flex-col font-sans bg-[#0B0B10] text-[#F5F5F7] antialiased selection:bg-orange-500/30 selection:text-white">
        <Atmosphere />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors theme="dark" />
      </body>
    </html>
  );
}
