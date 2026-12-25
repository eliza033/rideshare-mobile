import "./globals.css";
import Pwa from "@/components/Pwa";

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
        {children}
      </body>
    </html>
  );
}
