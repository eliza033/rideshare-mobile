-- Java 10: kërkesa për vend dhe gjendja e saj në server.
CREATE TABLE IF NOT EXISTS kerkesat_vende (
  id BIGSERIAL PRIMARY KEY,
  udhetim_id TEXT NOT NULL REFERENCES udhetimet(id) ON DELETE CASCADE,
  udhetar_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'ne_pritje'
    CHECK (status IN ('ne_pritje', 'e_pranuar')),
  krijuar_me TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (udhetim_id, udhetar_id)
);

-- Pranimi, ulja e vendeve dhe ndryshimi i statusit bëhen atomikisht.
CREATE OR REPLACE FUNCTION prano_kerkesen_java10(
  p_kerkesa_id BIGINT,
  p_shofer_id TEXT
)
RETURNS TABLE (rezultati TEXT, vende_mbetura INTEGER)
LANGUAGE plpgsql
AS $function$
DECLARE
  v_udhetim_id TEXT;
  v_vende INTEGER;
  v_status TEXT;
BEGIN
  SELECT k.udhetim_id, u.vende
  INTO v_udhetim_id, v_vende
  FROM kerkesat_vende AS k
  JOIN udhetimet AS u ON u.id = k.udhetim_id
  WHERE k.id = p_kerkesa_id
    AND k.status = 'ne_pritje'
    AND u.shofer_id = p_shofer_id
  FOR UPDATE OF k, u;

  IF NOT FOUND THEN
    SELECT k.status, u.vende
    INTO v_status, v_vende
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

  RETURN QUERY SELECT 'e_pranuar'::TEXT, v_vende;
END;
$function$;
