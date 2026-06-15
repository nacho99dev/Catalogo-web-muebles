import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WB Tapizados | Sillones y Sofás en Cipolletti",
  description: "Catálogo de sillones, sofás, respaldos y pie de cama en Cipolletti. Tapizados a medida, múltiples colores y entrega en toda la región.",
  keywords: "sillones, sofás, tapizados, respaldos, pie de cama, Cipolletti, muebles, tapicería",
  openGraph: {
    title: "WB Tapizados | Sillones y Sofás en Cipolletti",
    description: "Encontrá el mueble perfecto para tu espacio. Tapizados a medida y entrega en toda la región.",
    type: "website",
    locale: "es_AR",
  },
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={geist.className}>
        {children}
      </body>
    </html>
  );
}