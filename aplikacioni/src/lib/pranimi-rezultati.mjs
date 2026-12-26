const BIGINT_MAX = "9223372036854775807";

export function kerkesaIdELejuar(id) {
  if (!/^[0-9]{1,19}$/.test(id)) return false;
  const paZeroNeFillim = id.replace(/^0+/, "");
  if (!paZeroNeFillim) return false;
  return paZeroNeFillim.length < BIGINT_MAX.length
    || (paZeroNeFillim.length === BIGINT_MAX.length && paZeroNeFillim <= BIGINT_MAX);
}

export function perktheRezultatinPranimit(result) {
  if (result?.rezultati === "e_pranuar") {
    const vende = Number(result.vende_mbetura);
    if (!Number.isSafeInteger(vende) || vende < 0) return { kind: "database_error" };
    return { kind: "accepted", vende };
  }
  if (result?.rezultati === "pa_vende") return { kind: "no_seats" };
  if (result?.rezultati === "nuk_lejohet") return { kind: "forbidden" };
  return { kind: "database_error" };
}
