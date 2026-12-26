import { lexoProfilin } from "@/lib/lejet";
import { lexoNjoftimet } from "@/lib/njoftimet";

export const dynamic = "force-dynamic";
const privat = { "Cache-Control": "private, no-store, max-age=0" };

export async function GET() {
  try {
    const profili = await lexoProfilin();
    if (!profili) {
      return Response.json({ error: "Hyr në llogari për njoftimet." }, { status: 401, headers: privat });
    }
    return Response.json(await lexoNjoftimet(profili.id), { headers: privat });
  } catch {
    return Response.json({ error: "Njoftimet nuk mund të lexohen tani." }, { status: 503, headers: privat });
  }
}
