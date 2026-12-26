import { lexoProfilin } from "@/lib/lejet";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";
const privat = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return Response.json({ error: "Njoftimi nuk u gjet." }, { status: 404, headers: privat });
  }

  try {
    const profili = await lexoProfilin();
    if (!profili) {
      return Response.json({ error: "Hyr në llogari për njoftimet." }, { status: 401, headers: privat });
    }
    const sql = getSql();
    const rows = await sql`
      UPDATE njoftimet
      SET read_at = COALESCE(read_at, NOW())
      WHERE id = ${id} AND marresi_id = ${profili.id}
      RETURNING read_at
    `;
    if (!rows[0]) {
      return Response.json({ error: "Njoftimi nuk u gjet." }, { status: 404, headers: privat });
    }
    return Response.json({ readAt: new Date(String(rows[0].read_at)).toISOString() }, { headers: privat });
  } catch {
    return Response.json({ error: "Njoftimi nuk u shënua si i lexuar." }, { status: 503, headers: privat });
  }
}
