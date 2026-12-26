import { lexoProfilin } from "@/lib/lejet";
import { pranoKerkeseSiPronar } from "@/lib/pranimi";

export const dynamic = "force-dynamic";
const privat = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    if (!origin || !host || new URL(origin).host !== host) {
      return Response.json({ error: "Kërkesa nuk lejohet nga kjo faqe." }, { status: 403, headers: privat });
    }
  } catch {
    return Response.json({ error: "Origjina e kërkesës është e pavlefshme." }, { status: 403, headers: privat });
  }

  const { id } = await params;
  try {
    const profili = await lexoProfilin();
    if (!profili) {
      return Response.json({ error: "Hyr në llogari për të pranuar kërkesën." }, { status: 401, headers: privat });
    }

    const result = await pranoKerkeseSiPronar(id, profili.id);
    if (result.kind === "invalid") {
      return Response.json({ error: "ID-ja e kërkesës është e pavlefshme." }, { status: 400, headers: privat });
    }
    if (result.kind === "forbidden") {
      return Response.json({ error: "Pranimi lejohet vetëm për shoferin pronar." }, { status: 403, headers: privat });
    }
    if (result.kind === "no_seats") {
      return Response.json({ error: "Nuk ka vende të lira." }, { status: 409, headers: privat });
    }
    if (result.kind === "database_error") {
      return Response.json({ error: "Pranimi nuk u ruajt. Provo përsëri." }, { status: 503, headers: privat });
    }

    return Response.json({ ok: true, vende: result.vende }, { headers: privat });
  } catch {
    return Response.json({ error: "Pranimi nuk u ruajt. Provo përsëri." }, { status: 503, headers: privat });
  }
}
