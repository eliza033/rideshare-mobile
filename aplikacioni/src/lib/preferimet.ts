import "server-only";
import { getSql } from "./db";

export async function lexoPreferimet(githubId: string): Promise<string[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT udhetim_id
    FROM udhetimet_e_preferuara
    WHERE github_id = ${githubId}
    ORDER BY krijuar_me, udhetim_id
  `;
  return rows.map((row) => String(row.udhetim_id));
}
