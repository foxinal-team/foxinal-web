-- 1. CHANGELOGS TABLE
CREATE TABLE IF NOT EXISTS changelogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version TEXT NOT NULL UNIQUE,          -- e.g. "0.2.0"
  release_date DATE NOT NULL DEFAULT CURRENT_DATE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content_markdown TEXT NOT NULL,
  download_urls JSONB DEFAULT '{
    "mac_arm": "https://github.com/foxinal-team/foxinal-app/releases/latest",
    "mac_intel": "https://github.com/foxinal-team/foxinal-app/releases/latest",
    "win_x64": "https://github.com/foxinal-team/foxinal-app/releases/latest",
    "linux_appimage": "https://github.com/foxinal-team/foxinal-app/releases/latest"
  }'::jsonb,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. FEEDBACK & BUG REPORTS TABLE
DO $$ BEGIN
  CREATE TYPE feedback_type AS ENUM ('feature', 'bug');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE feedback_status AS ENUM ('under_review', 'planned', 'in_progress', 'completed', 'declined');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type feedback_type NOT NULL DEFAULT 'feature',
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  author_name TEXT DEFAULT 'Anonymous',
  author_email TEXT,
  status feedback_status DEFAULT 'under_review',
  upvotes INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. FEEDBACK UPVOTE DEDUPLICATION
CREATE TABLE IF NOT EXISTS feedback_upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feedback_id UUID REFERENCES feedback(id) ON DELETE CASCADE,
  client_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(feedback_id, client_hash)
);

-- 4. PHASE 2: ZERO-KNOWLEDGE ENCRYPTED VAULT SYNC
CREATE TABLE IF NOT EXISTS user_vault_sync (
  user_id UUID PRIMARY KEY,
  encrypted_payload TEXT NOT NULL,       -- Base64 ciphertext (Server never holds keys)
  nonce TEXT NOT NULL,
  vault_version INTEGER DEFAULT 1,
  client_timestamp TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 5. ROW LEVEL SECURITY (RLS)
ALTER TABLE changelogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback_upvotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_vault_sync ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read published changelogs" ON changelogs FOR SELECT USING (is_published = true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public read feedback" ON feedback FOR SELECT USING (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public create feedback" ON feedback FOR INSERT WITH CHECK (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public read feedback_upvotes" ON feedback_upvotes FOR SELECT USING (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public insert feedback_upvotes" ON feedback_upvotes FOR INSERT WITH CHECK (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public delete feedback_upvotes" ON feedback_upvotes FOR DELETE USING (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE POLICY "Public update feedback upvotes" ON feedback FOR UPDATE USING (true) WITH CHECK (true);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Seed initial release note
INSERT INTO changelogs (version, release_date, title, summary, content_markdown)
VALUES (
  '0.2.0',
  CURRENT_DATE,
  'File Properties Inspector & Built-in SFTP Image Viewer',
  'Introduces visual Unix permission management, octal calculator, and built-in image viewer for remote and local files.',
  '### Highlights\n- **SFTP Image Viewer**: View remote server images directly without downloading to temporary directories.\n- **File Properties Modal**: Inspect POSIX permissions, calculate octal masks, and toggle read/write/execute bits.\n- **Rust Engine**: High-throughput file transfers powered by ssh2 async streams.'
) ON CONFLICT (version) DO NOTHING;
