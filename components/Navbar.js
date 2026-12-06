"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const enInicio = pathname === "/";
  const enPrescripcion = pathname.startsWith("/prescripcion");

  return (
    <>
      <div className="bg-[#0F3864] h-3 border-b-[3px] border-[#14B8A6]" />

      <header className="bg-[#F5F7FA]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#A7D8D1]/60 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo.png"
              alt="Logo DOMONP"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                enInicio
                  ? "bg-[#0F3864] text-white shadow-sm"
                  : "text-[#0F3864] hover:bg-[#0F3864]/10"
              }`}
            >
              Inicio
            </Link>
            <Link
              href="/prescripcion"
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                enPrescripcion
                  ? "bg-[#0F3864] text-white shadow-sm"
                  : "text-[#0F3864] hover:bg-[#0F3864]/10"
              }`}
            >
              Prescripción
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
