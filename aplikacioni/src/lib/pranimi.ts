import "server-only";
import { getSql } from "./db";

export type RezultatiPranimit =
  | { kind: "accepted"; vende: number }
  | { kind: "invalid" }
  | { kind: "forbidden" }
  | { kind: "no_seats" }
  | { kind: "database_error" };

const BIGINT_MAX = "9223372036854775807";

function idILejuar(id: string) {
  if (!/^[0-9]{1,19}$/.test(id)) return false;
  const paZeroNeFillim = id.replace(/^0+/, "");
  if (!paZeroNeFillim) return false;
  return paZeroNeFillim.length < BIGINT_MAX.length
    || (paZeroNeFillim.length === BIGINT_MAX.length && paZeroNeFillim <= BIGINT_MAX);
}

export async function pranoKerkeseSiPronar(
  kerkesaId: string,
  shoferId: string,
): Promise<RezultatiPranimit> {
  if (!idILejuar(kerkesaId)) return { kind: "invalid" };

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT rezultati, vende_mbetura
      FROM prano_kerkesen_java10(${kerkesaId}::BIGINT, ${shoferId})
    `;
    const result = rows[0];
    if (result?.rezultati === "e_pranuar") {
      return { kind: "accepted", vende: Number(result.vende_mbetura) };
    }
    if (result?.rezultati === "pa_vende") return { kind: "no_seats" };
    return { kind: "forbidden" };
  } catch {
    return { kind: "database_error" };
  }
}
