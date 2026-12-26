import "server-only";
import { getSql } from "./db";

export type NjoftimPamje = {
  id: string;
  kerkesaId: string;
  udhetimId: string;
  lloji: "kerkesa_pranuar";
  createdAt: string;
  readAt: string | null;
  status: "ne_pritje" | "e_pranuar";
  nisja: string;
  destinacioni: string;
  ora: string;
};

export async function lexoNjoftimet(marresiId: string): Promise<NjoftimPamje[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT n.id, n.kerkesa_id, k.udhetim_id, n.lloji, n.created_at, n.read_at,
           k.status, u.nisja, u.destinacioni, u.ora
    FROM njoftimet AS n
    JOIN kerkesat_vende AS k ON k.id = n.kerkesa_id
    JOIN udhetimet AS u ON u.id = k.udhetim_id
    WHERE n.marresi_id = ${marresiId}
    ORDER BY n.created_at DESC, n.id DESC
  `;
  return rows.map((row) => ({
    id: String(row.id),
    kerkesaId: String(row.kerkesa_id),
    udhetimId: String(row.udhetim_id),
    lloji: row.lloji as NjoftimPamje["lloji"],
    createdAt: new Date(String(row.created_at)).toISOString(),
    readAt: row.read_at ? new Date(String(row.read_at)).toISOString() : null,
    status: row.status as NjoftimPamje["status"],
    nisja: String(row.nisja),
    destinacioni: String(row.destinacioni),
    ora: String(row.ora),
  }));
}

export async function lexoNjoftimin(id: string, marresiId: string) {
  const sql = getSql();
  const rows = await sql`
    SELECT n.id, n.kerkesa_id, n.created_at, n.read_at, n.lloji,
           k.udhetim_id, k.status, u.nisja, u.destinacioni, u.ora, u.vende
    FROM njoftimet AS n
    JOIN kerkesat_vende AS k ON k.id = n.kerkesa_id
    JOIN udhetimet AS u ON u.id = k.udhetim_id
    WHERE n.id = ${id} AND n.marresi_id = ${marresiId}
    LIMIT 1
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    kerkesaId: String(row.kerkesa_id),
    udhetimId: String(row.udhetim_id),
    lloji: row.lloji as NjoftimPamje["lloji"],
    createdAt: new Date(String(row.created_at)).toISOString(),
    readAt: row.read_at ? new Date(String(row.read_at)).toISOString() : null,
    status: row.status as NjoftimPamje["status"],
    nisja: String(row.nisja),
    destinacioni: String(row.destinacioni),
    ora: String(row.ora),
    vende: Number(row.vende),
  };
}
