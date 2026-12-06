import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "DOMONP | Central de Mezclas Oncológicas",
  description:
    "DOMONP: Dosificación de Mezclas Oncológicas y Nutrición Parenteral en Farmacia Hospitalaria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
