import "./globals.css";
import Pwa from "@/components/Pwa";
import Link from "next/link";

export const metadata = {
  title: "RideShare AAB",
  description: "Lista publike e udhëtimeve drejt AAB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq">
      <body>
        <Pwa />
        <nav className="app-nav" aria-label="Navigimi kryesor">
          <Link href="/">RideShare</Link>
          <Link href="/njoftimet">Njoftimet</Link>
          <Link href="/panel">Paneli im</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
