export interface DownloadUrls {
  mac_arm: string;
  mac_intel: string;
  win_x64: string;
  linux_appimage: string;
  linux_deb?: string;
}

export interface Changelog {
  id: string;
  version: string;
  release_date: string;
  title: string;
  summary: string;
  content_markdown: string;
  download_urls: DownloadUrls;
  is_published: boolean;
  created_at: string;
}

export type FeedbackType = "feature" | "bug";
export type FeedbackStatus = "under_review" | "planned" | "in_progress" | "completed" | "declined";

export interface Feedback {
  id: string;
  type: FeedbackType;
  title: string;
  description: string;
  author_name: string;
  author_email?: string | null;
  status: FeedbackStatus;
  upvotes: number;
  created_at: string;
  has_upvoted?: boolean;
}

export interface FeedbackUpvote {
  id: string;
  feedback_id: string;
  client_hash: string;
  created_at: string;
}

export interface UserVaultSync {
  user_id: string;
  encrypted_payload: string;
  nonce: string;
  vault_version: number;
  client_timestamp: string;
  updated_at: string;
}
