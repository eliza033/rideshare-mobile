CREATE TABLE IF NOT EXISTS profilet (
  github_id TEXT PRIMARY KEY,
  emri TEXT NOT NULL,
  roli TEXT NOT NULL DEFAULT 'udhetar' CHECK (roli IN ('udhetar', 'shofer'))
);
ALTER TABLE udhetimet ADD COLUMN IF NOT EXISTS shofer_id TEXT REFERENCES profilet(github_id);
INSERT INTO profilet (github_id, emri, roli)
VALUES ('DEMO-SHOFER-2', 'Shoferi tjetër (demo)', 'shofer')
ON CONFLICT (github_id) DO NOTHING;
UPDATE udhetimet SET shofer_id = 'DEMO-SHOFER-2'
WHERE id = '1' AND shofer_id IS NULL;

-- Pas hyrjes së parë me GitHub, paneli tregon ID-në numerike të llogarisë.
-- Zëvendëso ID-në më poshtë me atë vlerë dhe ekzekuto dy komandat në Neon
-- për ta caktuar llogarinë tënde si shofer të udhëtimit 2:
-- UPDATE profilet SET roli = 'shofer' WHERE github_id = 'ID_JOTE_GITHUB';
-- UPDATE udhetimet SET shofer_id = 'ID_JOTE_GITHUB' WHERE id = '2';

SELECT id, ora, shofer_id FROM udhetimet ORDER BY id;
