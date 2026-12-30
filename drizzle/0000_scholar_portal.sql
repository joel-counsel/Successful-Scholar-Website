CREATE TABLE IF NOT EXISTS tutoring_requests (
 id TEXT PRIMARY KEY, created_at TEXT NOT NULL, parent_name TEXT NOT NULL,
 email TEXT NOT NULL, phone TEXT NOT NULL, grade TEXT NOT NULL,
 subjects TEXT NOT NULL, availability TEXT NOT NULL, notes TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'New'
);
CREATE TABLE IF NOT EXISTS tutor_applications (
 id TEXT PRIMARY KEY, created_at TEXT NOT NULL, name TEXT NOT NULL,
 email TEXT NOT NULL, phone TEXT NOT NULL, education TEXT NOT NULL,
 experience TEXT NOT NULL, subjects TEXT NOT NULL, levels TEXT NOT NULL,
 availability TEXT NOT NULL, resume_key TEXT, resume_name TEXT,
 status TEXT NOT NULL DEFAULT 'Submitted', user_id TEXT,
 bio TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS tutor_applications_email ON tutor_applications(email);
CREATE INDEX IF NOT EXISTS tutor_applications_user ON tutor_applications(user_id);
CREATE TABLE IF NOT EXISTS submission_limits (
 bucket TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL
);
