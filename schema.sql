-- ============================================================
--  MoinWP D1 Database Schema
--  Apply with: wrangler d1 execute moinwp-db --file=./schema.sql
-- ============================================================

-- ---- Users ----
CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT NOT NULL UNIQUE,
  name        TEXT,
  password    TEXT,                    -- hashed (Phase 5)
  role        TEXT DEFAULT 'user',     -- 'user' | 'admin'
  verified    INTEGER DEFAULT 0,       -- email verified flag
  created_at  TEXT DEFAULT (datetime('now')),
  last_login  TEXT
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ---- OTP Codes (short-lived; also mirrored in KV) ----
CREATE TABLE IF NOT EXISTS otp_codes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT NOT NULL,
  code        TEXT NOT NULL,
  purpose     TEXT DEFAULT 'login',    -- 'login' | 'register' | 'admin'
  expires_at  TEXT NOT NULL,
  consumed    INTEGER DEFAULT 0,
  created_at  TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_otp_email ON otp_codes(email);

-- ---- Projects (Portfolio) ----
CREATE TABLE IF NOT EXISTS projects (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  cat         TEXT NOT NULL,           -- wordpress|elementor|coding|python|logo
  title_fa    TEXT NOT NULL,
  title_en    TEXT,
  description TEXT,
  image_url   TEXT,
  gradient    TEXT,
  views       INTEGER DEFAULT 0,
  likes       INTEGER DEFAULT 0,
  date        TEXT,
  status      TEXT DEFAULT 'published',-- published|draft
  created_at  TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_projects_cat ON projects(cat);

-- ---- Likes (one per user per project) ----
CREATE TABLE IF NOT EXISTS likes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL,
  project_id  INTEGER NOT NULL,
  value       INTEGER DEFAULT 1,       -- 1=like, -1=dislike
  created_at  TEXT DEFAULT (datetime('now')),
  UNIQUE(user_id, project_id),
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(project_id) REFERENCES projects(id)
);

-- ---- View tracking (dedup by IP+session) ----
CREATE TABLE IF NOT EXISTS views (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id  INTEGER NOT NULL,
  ip_hash     TEXT,
  session_id  TEXT,
  created_at  TEXT DEFAULT (datetime('now')),
  FOREIGN KEY(project_id) REFERENCES projects(id)
);
CREATE INDEX IF NOT EXISTS idx_views_project ON views(project_id);

-- ---- Comments ----
CREATE TABLE IF NOT EXISTS comments (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id  INTEGER NOT NULL,
  user_id     INTEGER NOT NULL,
  body        TEXT NOT NULL,
  status      TEXT DEFAULT 'approved', -- approved|pending|spam
  created_at  TEXT DEFAULT (datetime('now')),
  FOREIGN KEY(project_id) REFERENCES projects(id),
  FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_comments_project ON comments(project_id);

-- ---- Contact / Orders ----
CREATE TABLE IF NOT EXISTS contact_messages (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  service     TEXT,
  budget      TEXT,
  message     TEXT NOT NULL,
  lang        TEXT DEFAULT 'fa',
  status      TEXT DEFAULT 'new',      -- new|read|replied|archived
  created_at  TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_messages(status);

-- ---- Tutorials (Education) ----
CREATE TABLE IF NOT EXISTS tutorials (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  cat         TEXT NOT NULL,           -- html|wordpress|seo
  title_fa    TEXT NOT NULL,
  title_en    TEXT,
  description TEXT,
  video_url   TEXT,
  duration    TEXT,
  views       INTEGER DEFAULT 0,
  date        TEXT,
  status      TEXT DEFAULT 'published',
  created_at  TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_tutorials_cat ON tutorials(cat);

-- ---- Icons (Library) ----
CREATE TABLE IF NOT EXISTS icons (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  type        TEXT NOT NULL,           -- svg|png
  content     TEXT,                    -- SVG markup or png data url
  category    TEXT,
  created_at  TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_icons_type ON icons(type);

-- ---- Default admin seed (change email + set password hash) ----
INSERT OR IGNORE INTO users (email, name, role, verified)
VALUES ('admin@moinwp.ir', 'Admin', 'admin', 1);
