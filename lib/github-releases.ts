import type { Changelog, DownloadUrls } from "./types";

const RELEASES_API =
  "https://api.github.com/repos/foxinal-team/foxinal-app/releases?per_page=30";

type GitHubAsset = {
  name: string;
  browser_download_url: string;
};

type GitHubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  html_url: string;
  assets: GitHubAsset[];
};

function pickAsset(assets: GitHubAsset[], match: (name: string) => boolean): string {
  const hit = assets.find((a) => match(a.name));
  return hit?.browser_download_url || "";
}

function assetsToDownloadUrls(assets: GitHubAsset[]): DownloadUrls {
  return {
    mac_arm: pickAsset(
      assets,
      (n) => n.endsWith("_aarch64.dmg") || n.endsWith("aarch64.dmg"),
    ),
    mac_intel: pickAsset(
      assets,
      (n) => n.endsWith("_x64.dmg") || (n.includes("_x64") && n.endsWith(".dmg")),
    ),
    win_x64: pickAsset(assets, (n) => n.endsWith(".msi") || n.endsWith("_x64.exe")),
    linux_appimage: pickAsset(assets, (n) => n.endsWith(".AppImage")),
    linux_deb: pickAsset(assets, (n) => n.endsWith(".deb")),
  };
}

function summaryFromBody(body: string): string {
  const cleaned = body
    .replace(/^#+ .+$/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .trim();
  const first =
    cleaned
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .find((p) => p.length > 0) || "";
  if (!first) return "Release notes for this version.";
  return first.length > 220 ? `${first.slice(0, 217)}…` : first;
}

function mapRelease(release: GitHubRelease): Changelog {
  const version = release.tag_name.replace(/^v/i, "");
  const body = (release.body || "").trim();
  const published = release.published_at || release.created_at;
  const release_date = published.slice(0, 10);

  return {
    id: String(release.id),
    version,
    release_date,
    title: (release.name || "").trim() || `Foxinal ${version}`,
    summary: body ? summaryFromBody(body) : `Foxinal ${version} desktop release.`,
    content_markdown: body || `_No release notes. See [GitHub](${release.html_url})._`,
    download_urls: assetsToDownloadUrls(release.assets || []),
    is_published: true,
    created_at: published,
  };
}

/**
 * Changelog source of truth: GitHub Releases for foxinal-app.
 * No Supabase row required — publish a GitHub Release and the site picks it up.
 */
export async function getChangelogsFromGitHub(): Promise<Changelog[]> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "foxinal-web",
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(RELEASES_API, {
      headers,
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.warn("GitHub releases fetch failed:", res.status, await res.text());
      return [];
    }

    const data = (await res.json()) as GitHubRelease[];
    return data
      .filter((r) => !r.draft && !r.prerelease)
      .map(mapRelease);
  } catch (e) {
    console.warn("GitHub releases fetch failed:", e);
    return [];
  }
}
