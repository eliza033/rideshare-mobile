import Link from "next/link";
import { notFound } from "next/navigation";
import { lexoProfilin } from "@/lib/lejet";
import { lexoNjoftimin } from "@/lib/njoftimet";
import NjoftimHapur from "@/components/NjoftimHapur";

export const dynamic = "force-dynamic";

export default async function NjoftimDetajet({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const profili = await lexoProfilin();
  if (!profili) {
    return <main><h1>Njoftimet</h1><p>Hyr në llogari për ta hapur këtë njoftim.</p><Link href="/njoftimet">Kthehu te njoftimet</Link></main>;
  }

  let njoftim;
  try {
    njoftim = await lexoNjoftimin(id, profili.id);
  } catch {
    return <main><h1>Njoftimet</h1><p role="alert">Njoftimi nuk mund të lexohet tani.</p><Link href="/njoftimet">Provo përsëri</Link></main>;
  }
  if (!njoftim) notFound();

  return (
    <main>
      <Link href="/njoftimet">← Kthehu te njoftimet</Link>
      <h1>Kërkesa K-{njoftim.kerkesaId} · udhëtimi {njoftim.udhetimId}</h1>
      <p>{njoftim.nisja} → {njoftim.destinacioni} · {njoftim.ora}</p>
      <p>Statusi i kërkesës: <strong>{njoftim.status === "e_pranuar" ? "U pranua" : "Në pritje"}</strong></p>
      <p>Vende të lira: {njoftim.vende}</p>
      <NjoftimHapur id={njoftim.id} readAtFillestar={njoftim.readAt} />
    </main>
  );
}
