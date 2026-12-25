-- Java 9: një preferim për secilin çift përdorues–udhëtim.
-- Ekzekutoje në Neon SQL Editor pasi schema-java05.sql dhe schema.sql janë aplikuar.
CREATE TABLE IF NOT EXISTS udhetimet_e_preferuara (
  github_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  udhetim_id TEXT NOT NULL REFERENCES udhetimet(id) ON DELETE CASCADE,
  krijuar_me TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (github_id, udhetim_id)
);
