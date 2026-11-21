-- migrations/0004_photo_releases.sql
-- Standalone photo/video release, signed online outside of any event
-- registration (photo-release.html).

CREATE TABLE photo_releases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  parent_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  child_names TEXT NOT NULL,
  consent TEXT NOT NULL CHECK (consent IN ('granted', 'declined')),
  use_website INTEGER NOT NULL DEFAULT 0,
  use_social INTEGER NOT NULL DEFAULT 0,
  use_print INTEGER NOT NULL DEFAULT 0,
  use_press INTEGER NOT NULL DEFAULT 0,
  name_usage TEXT NOT NULL CHECK (name_usage IN ('first_name', 'none')),
  guardian_confirmed INTEGER NOT NULL,
  signature_name TEXT NOT NULL,
  signed_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
