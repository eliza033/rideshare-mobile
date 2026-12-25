import "server-only";
import { getSql } from "./db";

export type KerkesaPamje = {
  id: string;
  status: "ne_pritje" | "e_pranuar";
  emri: string;
};

export type GjendjaUdhetimi = {
  roli: "shofer" | "udhetar";
  udhetim: {
    id: string;
    nisja: string;
    destinacioni: string;
    ora: string;
    vende: number;
  };
  kerkesaIme: KerkesaPamje | null;
  kerkesat: KerkesaPamje[];
};

export async function lexoGjendjenLive(
  udhetimId: string,
  githubId: string,
): Promise<GjendjaUdhetimi | null> {
  const sql = getSql();
  const udhetimet = await sql`
    SELECT id, nisja, destinacioni, ora, vende, shofer_id
    FROM udhetimet
    WHERE id = ${udhetimId}
  `;
  const udhetim = udhetimet[0];
  if (!udhetim) return null;

  const pamjaUdhetimit = {
    id: String(udhetim.id),
    nisja: String(udhetim.nisja),
    destinacioni: String(udhetim.destinacioni),
    ora: String(udhetim.ora),
    vende: Number(udhetim.vende),
  };

  if (udhetim.shofer_id === githubId) {
    const rows = await sql`
      SELECT k.id, k.status, p.emri
      FROM kerkesat_vende AS k
      JOIN profilet AS p ON p.github_id = k.udhetar_id
      WHERE k.udhetim_id = ${udhetimId}
      ORDER BY k.krijuar_me, k.id
    `;
    return {
      roli: "shofer",
      udhetim: pamjaUdhetimit,
      kerkesaIme: null,
      kerkesat: rows.map((row) => ({
        id: String(row.id),
        status: row.status as KerkesaPamje["status"],
        emri: String(row.emri),
      })),
    };
  }

  const rows = await sql`
    SELECT k.id, k.status, p.emri
    FROM kerkesat_vende AS k
    JOIN profilet AS p ON p.github_id = k.udhetar_id
    WHERE k.udhetim_id = ${udhetimId} AND k.udhetar_id = ${githubId}
    LIMIT 1
  `;
  const row = rows[0];
  return {
    roli: "udhetar",
    udhetim: pamjaUdhetimit,
    kerkesaIme: row
      ? {
          id: String(row.id),
          status: row.status as KerkesaPamje["status"],
          emri: String(row.emri),
        }
      : null,
    kerkesat: [],
  };
}
