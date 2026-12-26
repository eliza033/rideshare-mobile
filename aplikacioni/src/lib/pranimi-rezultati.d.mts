export type RezultatiPranimit =
  | { kind: "accepted"; vende: number }
  | { kind: "invalid" }
  | { kind: "forbidden" }
  | { kind: "no_seats" }
  | { kind: "database_error" };

export function kerkesaIdELejuar(id: string): boolean;
export function perktheRezultatinPranimit(result: {
  rezultati?: unknown;
  vende_mbetura?: unknown;
} | undefined): RezultatiPranimit;
