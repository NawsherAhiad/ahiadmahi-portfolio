CREATE TABLE IF NOT EXISTS portfolio_content (
  id integer PRIMARY KEY CHECK (id = 1),
  version integer NOT NULL,
  content jsonb NOT NULL
);
CREATE TABLE IF NOT EXISTS portfolio_files (
  id text PRIMARY KEY,
  bytes bytea NOT NULL
);
REVOKE ALL ON portfolio_content, portfolio_files FROM PUBLIC;