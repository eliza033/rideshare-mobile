-- Java 11: njoftim i qëndrueshëm për përgjigjen e shoferit.
CREATE TABLE IF NOT EXISTS njoftimet (
  id BIGSERIAL PRIMARY KEY,
  kerkesa_id BIGINT NOT NULL REFERENCES kerkesat_vende(id) ON DELETE CASCADE,
  marresi_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  lloji TEXT NOT NULL CHECK (lloji IN ('kerkesa_pranuar')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read_at TIMESTAMPTZ,
  UNIQUE (kerkesa_id, lloji)
);

CREATE INDEX IF NOT EXISTS njoftimet_marresi_created_idx
  ON njoftimet (marresi_id, created_at DESC);

-- Pranimi, ulja e vendeve dhe njoftimi ruhen në të njëjtin funksion atomik.
CREATE OR REPLACE FUNCTION prano_kerkesen_java10(
  p_kerkesa_id BIGINT,
  p_shofer_id TEXT
)
RETURNS TABLE (rezultati TEXT, vende_mbetura INTEGER)
LANGUAGE plpgsql
AS $function$
DECLARE
  v_udhetim_id TEXT;
  v_udhetar_id TEXT;
  v_vende INTEGER;
  v_status TEXT;
BEGIN
  SELECT k.udhetim_id, k.udhetar_id, u.vende
  INTO v_udhetim_id, v_udhetar_id, v_vende
  FROM kerkesat_vende AS k
  JOIN udhetimet AS u ON u.id = k.udhetim_id
  WHERE k.id = p_kerkesa_id
    AND k.status = 'ne_pritje'
    AND u.shofer_id = p_shofer_id
  FOR UPDATE OF k, u;

  IF NOT FOUND THEN
    SELECT k.status, k.udhetar_id, u.vende
    INTO v_status, v_udhetar_id, v_vende
    FROM kerkesat_vende AS k
    JOIN udhetimet AS u ON u.id = k.udhetim_id
    WHERE k.id = p_kerkesa_id
      AND u.shofer_id = p_shofer_id
    FOR UPDATE OF k, u;

    IF NOT FOUND THEN
      RETURN QUERY SELECT 'nuk_lejohet'::TEXT, NULL::INTEGER;
      RETURN;
    END IF;

    IF v_status = 'e_pranuar' THEN
      INSERT INTO njoftimet (kerkesa_id, marresi_id, lloji)
      VALUES (p_kerkesa_id, v_udhetar_id, 'kerkesa_pranuar')
      ON CONFLICT (kerkesa_id, lloji) DO NOTHING;
      RETURN QUERY SELECT 'e_pranuar'::TEXT, v_vende;
      RETURN;
    END IF;

    RETURN QUERY SELECT 'nuk_lejohet'::TEXT, v_vende;
    RETURN;
  END IF;

  IF v_vende <= 0 THEN
    RETURN QUERY SELECT 'pa_vende'::TEXT, v_vende;
    RETURN;
  END IF;

  UPDATE udhetimet AS u
  SET vende = u.vende - 1
  WHERE u.id = v_udhetim_id
  RETURNING u.vende INTO v_vende;

  UPDATE kerkesat_vende AS k
  SET status = 'e_pranuar'
  WHERE k.id = p_kerkesa_id AND k.status = 'ne_pritje';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Kërkesa ndryshoi gjatë pranimit.';
  END IF;

  INSERT INTO njoftimet (kerkesa_id, marresi_id, lloji)
  VALUES (p_kerkesa_id, v_udhetar_id, 'kerkesa_pranuar')
  ON CONFLICT (kerkesa_id, lloji) DO NOTHING;

  RETURN QUERY SELECT 'e_pranuar'::TEXT, v_vende;
END;
$function$;
