"use server";

import { revalidatePath } from "next/cache";
import { lexoProfilin, profiliIm } from "@/lib/lejet";
import { getSql } from "@/lib/db";

export async function ruajPreferimin(udhetimId: string) {
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(udhetimId)) {
    return { ok: false, mesazhi: "Udhëtimi nuk u gjet. Provo përsëri." };
  }

  try {
    const profili = await profiliIm();
    if (!profili) return { ok: false, mesazhi: "Hyr në llogari për ta ruajtur udhëtimin." };

    const sql = getSql();
    await sql`
      INSERT INTO udhetimet_e_preferuara (github_id, udhetim_id)
      VALUES (${profili.id}, ${udhetimId})
      ON CONFLICT (github_id, udhetim_id) DO NOTHING
    `;
    revalidatePath("/");
    return { ok: true, mesazhi: "U ruajt te të preferuarat." };
  } catch {
    return { ok: false, mesazhi: "Nuk u ruajt. Provo përsëri." };
  }
}

export async function kerkoVend(udhetimId: string) {
  try {
    const profili = await lexoProfilin();
    if (!profili) return { ok: false, mesazhi: "Hyr në llogari para se të kërkosh vend." };

    const sql = getSql();
    const udhetimet = await sql`
      SELECT vende, shofer_id FROM udhetimet WHERE id = ${udhetimId}
    `;
    const udhetim = udhetimet[0];
    if (!udhetim) return { ok: false, mesazhi: "Udhëtimi nuk u gjet." };
    if (udhetim.shofer_id === profili.id) {
      return { ok: false, mesazhi: "Nuk mund të kërkosh vend në udhëtimin tënd." };
    }

    const ekzistuese = await sql`
      SELECT id, status FROM kerkesat_vende
      WHERE udhetim_id = ${udhetimId} AND udhetar_id = ${profili.id}
      LIMIT 1
    `;
    if (ekzistuese[0]) {
      return {
        ok: true,
        kerkesaId: String(ekzistuese[0].id),
        status: String(ekzistuese[0].status),
        mesazhi: "Kërkesa ekziston tashmë.",
      };
    }
    if (Number(udhetim.vende) <= 0) {
      return { ok: false, mesazhi: "Nuk ka vende të lira." };
    }

    const krijuar = await sql`
      INSERT INTO kerkesat_vende (udhetim_id, udhetar_id)
      VALUES (${udhetimId}, ${profili.id})
      ON CONFLICT (udhetim_id, udhetar_id) DO NOTHING
      RETURNING id, status
    `;
    const kerkesa = krijuar[0] ?? (await sql`
      SELECT id, status FROM kerkesat_vende
      WHERE udhetim_id = ${udhetimId} AND udhetar_id = ${profili.id}
      LIMIT 1
    `)[0];
    if (!kerkesa) return { ok: false, mesazhi: "Kërkesa nuk u ruajt. Provo përsëri." };

    return {
      ok: true,
      kerkesaId: String(kerkesa.id),
      status: String(kerkesa.status),
      mesazhi: "Kërkesa u ruajt. Shoferi mund ta shohë pas leximit të radhës.",
    };
  } catch {
    return { ok: false, mesazhi: "Kërkesa nuk u ruajt. Provo përsëri." };
  }
}

export async function pranoKerkesen(kerkesaId: string) {
  if (!/^\d+$/.test(kerkesaId)) {
    return { ok: false, mesazhi: "Kërkesa nuk u gjet." };
  }

  try {
    const profili = await lexoProfilin();
    if (!profili) return { ok: false, mesazhi: "Hyr në llogari para se të pranosh kërkesën." };
    const sql = getSql();
    const rows = await sql`
      SELECT rezultati, vende_mbetura
      FROM prano_kerkesen_java10(${kerkesaId}::BIGINT, ${profili.id})
    `;
    const result = rows[0];
    if (!result || result.rezultati !== "e_pranuar") {
      return {
        ok: false,
        mesazhi: result?.rezultati === "pa_vende"
          ? "Nuk ka vende të lira. Kërkesa mbetet në pritje."
          : "Kërkesa nuk mund të pranohet nga kjo llogari.",
      };
    }
    return {
      ok: true,
      vende: Number(result.vende_mbetura),
      mesazhi: "Pranimi u ruajt.",
    };
  } catch {
    return { ok: false, mesazhi: "Pranimi nuk u ruajt. Provo përsëri." };
  }
}
