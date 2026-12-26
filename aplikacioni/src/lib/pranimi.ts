import "server-only";
import { getSql } from "./db";
import { kerkesaIdELejuar, perktheRezultatinPranimit } from "./pranimi-rezultati.mjs";
import type { RezultatiPranimit } from "./pranimi-rezultati.mjs";

export async function pranoKerkeseSiPronar(
  kerkesaId: string,
  shoferId: string,
): Promise<RezultatiPranimit> {
  if (!kerkesaIdELejuar(kerkesaId)) return { kind: "invalid" };

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT rezultati, vende_mbetura
      FROM prano_kerkesen_java10(${kerkesaId}::BIGINT, ${shoferId})
    `;
    return perktheRezultatinPranimit(rows[0]);
  } catch {
    return { kind: "database_error" };
  }
}
