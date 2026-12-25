import { lexoProfilin } from "@/lib/lejet";
import { lexoGjendjenLive } from "@/lib/kerkesat";

export const dynamic = "force-dynamic";

const privat = { "Cache-Control": "private, no-store, max-age=0" };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const profili = await lexoProfilin();
    if (!profili) {
      return Response.json({ error: "Hyr në llogari për të parë gjendjen." }, { status: 401, headers: privat });
    }

    const { id } = await params;
    const gjendja = await lexoGjendjenLive(id, profili.id);
    if (!gjendja) {
      return Response.json({ error: "Udhëtimi nuk u gjet." }, { status: 404, headers: privat });
    }

    return Response.json(gjendja, { headers: privat });
  } catch {
    return Response.json({ error: "Gjendja nuk mund të lexohet tani." }, { status: 503, headers: privat });
  }
}
