import Link from "next/link";
import { lexoUdhetimet, type Udhetim } from "@/lib/udhetimet";
import ListaUdhetimesh from "@/components/ListaUdhetimesh";
import { profiliIm } from "@/lib/lejet";
import { lexoPreferimet } from "@/lib/preferimet";

// Lexo bazën përsëri në çdo kërkesë për këtë faqe.
export const dynamic = "force-dynamic";

export default async function Home() {
  let udhetimet: Udhetim[];
  try {
    udhetimet = await lexoUdhetimet();
  } catch {
    return (
      <main>
        <h1>RideShare</h1>
      <p><Link href="/panel">Hyr / Paneli im</Link></p>
        <p role="alert">Nuk u lidhëm me databazën. Provo përsëri.</p>
        <a className="action" href="/">Provo përsëri</a>
      </main>
    );
  }

  let profili = null;
  let preferimet: string[] = [];
  let preferimetDisponueshme = true;
  try {
    profili = await profiliIm();
    if (profili) preferimet = await lexoPreferimet(profili.id);
  } catch {
    preferimetDisponueshme = false;
  }

  return (
    <main>
      <h1>RideShare · Udhëtimet për AAB</h1>
      <p><Link href="/panel">Hyr / Paneli im</Link></p>
      <p>Burimi: Neon · të dhëna fiktive për ushtrime</p>
      {udhetimet.length === 0 ? (
        <p>Nuk ka udhëtime për momentin.</p>
      ) : (
        <ListaUdhetimesh
          udhetimet={udhetimet}
          preferimetFillestare={preferimet}
          hyrje={Boolean(profili)}
          preferimetDisponueshme={preferimetDisponueshme}
        />
      )}
    </main>
  );
}
