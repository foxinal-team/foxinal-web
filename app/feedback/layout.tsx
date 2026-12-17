import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Feedback & feature requests",
  description:
    "Suggest features, report bugs, and upvote community requests for Foxinal — the local-first SSH and SFTP desktop client.",
  alternates: {
    canonical: absoluteUrl("/feedback"),
  },
  openGraph: {
    title: `Feedback & feature requests — ${siteConfig.name}`,
    description:
      "Share ideas and bug reports for Foxinal. Vote on what the community wants next.",
    url: absoluteUrl("/feedback"),
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Feedback — ${siteConfig.name}`,
    description: "Suggest features and report bugs for Foxinal.",
  },
};

export default function FeedbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
