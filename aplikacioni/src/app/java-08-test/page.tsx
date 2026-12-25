import Link from "next/link";
import Vendtakimi from "@/components/Vendtakimi";

export default function Java08Test() {
  return (
    <main>
      <Link href="/">← Kthehu te RideShare</Link>
      <h1>RideShare · provë Java 8</h1>
      <p>Udhëtimi fiktiv i Dritonit · ID 2</p>
      <p>Ferizaj → AAB · Nisja 08:15</p>
      <Vendtakimi />
      <p>Kjo faqe përdor të dhëna lokale dhe nuk lidhet me login ose Neon.</p>
    </main>
  );
}
