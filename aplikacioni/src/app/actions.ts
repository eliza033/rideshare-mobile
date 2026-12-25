"use server";

import { revalidatePath } from "next/cache";
import { profiliIm } from "@/lib/lejet";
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
