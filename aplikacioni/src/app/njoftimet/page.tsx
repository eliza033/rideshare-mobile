import Link from "next/link";
import Njoftimet from "@/components/Njoftimet";

export const dynamic = "force-dynamic";

export default function NjoftimetPage() {
  return (
    <main>
      <Link href="/">← Kthehu te udhëtimet</Link>
      <h1>Njoftimet e mia</h1>
      <p>Njoftimet lidhen me përgjigjen e shoferit për kërkesën tënde.</p>
      <Njoftimet />
    </main>
  );
}
