import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reto Revolut × BeLAE | Tec de Monterrey CDMX",
  description:
    "¿Cómo debería Revolut construir el futuro de los servicios financieros para jóvenes en México? Participa en el Reto Revolut × BeLAE.",
  openGraph: {
    title: "Reto Revolut × BeLAE",
    description:
      "Summit de innovación financiera para estudiantes del Tec de Monterrey CDMX.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
