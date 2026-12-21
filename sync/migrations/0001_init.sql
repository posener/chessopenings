-- Sessions keep a hash of each sign-in token; progress keeps one record per lesson for each Google account.
CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, sub TEXT NOT NULL, made INTEGER NOT NULL, used INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_used ON sessions (used);
CREATE TABLE IF NOT EXISTS progress (sub TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, last INTEGER NOT NULL, PRIMARY KEY (sub, id));
