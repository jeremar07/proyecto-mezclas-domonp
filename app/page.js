import Link from "next/link";

const flujos = [
  {
    numero: "01",
    titulo: "Prescripción Clínica",
    estado: "Módulo Activo",
    activo: true,
    descripcion:
      "Cálculo de superficie corporal (fórmula de Mosteller), ajuste de dosis y validación determinista de dosis máximas e incompatibilidades químicas.",
    href: "/prescripcion",
  },
  {
    numero: "02",
    titulo: "Farmacia Hospitalaria",
    estado: "En Desarrollo",
    activo: false,
    descripcion:
      "Validación farmacéutica, agrupación de tandas en cabina de flujo laminar, descuento de remanentes con esterilidad horaria y código de barras.",
  },
  {
    numero: "03",
    titulo: "Control en Sala Blanca",
    estado: "Próxima Fase",
    activo: false,
    descripcion:
      "Registro gravimétrico por componente dentro de tolerancia, fotografía de jeringas y liberación remota sin contaminar el área estéril.",
  },
  {
    numero: "04",
    titulo: "Administración en Enfermería",
    estado: "Próxima Fase",
    activo: false,
    descripcion:
      "Verificación de cadena de frío y protección lumínica en recepción, junto al cruce obligatorio entre pulsera del paciente y bolsa.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero clínico limpio */}
      <section className="domonp-hero text-[#EBF1F5] pt-14 pb-28 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-5">
            Control integral de{" "}
            <span className="text-[#14B8A6]">mezclas oncológicas</span> y
            nutrición parenteral
          </h1>

          <p className="text-base sm:text-lg text-[#EBF1F5]/85 max-w-2xl mx-auto leading-relaxed">
            Plataforma hospitalaria orientada a prevenir sobredosificaciones,
            incompatibilidades físico-químicas, merma de viales multidosis y
            riesgos en sala blanca e infusión.
          </p>
        </div>
      </section>

      {/* Sección inferior con fondo cuadriculado y tarjetas superpuestas */}
      <section className="domonp-grid-section flex-1 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-16 relative z-20 mb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white text-[#0F3864] border border-[#A7D8D1]/70 rounded-2xl p-6 shadow-xl transition-transform hover:-translate-y-1.5">
              <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/15 text-[#0F3864] flex items-center justify-center font-extrabold text-lg mb-3">
                1
              </div>
              <h3 className="text-lg font-extrabold mb-1.5">
                Cálculo Antropométrico
              </h3>
              <p className="text-sm text-[#2D3748]/85 leading-relaxed">
                Determina superficie corporal con la fórmula de Mosteller y
                dosis exacta en miligramos según peso y talla del día.
              </p>
            </div>

            <div className="bg-[#14B8A6] text-white rounded-2xl p-6 shadow-xl transition-transform hover:-translate-y-1.5">
              <div className="w-11 h-11 rounded-xl bg-[#0F3864]/20 text-white flex items-center justify-center font-extrabold text-lg mb-3">
                2
              </div>
              <h3 className="text-lg font-extrabold mb-1.5">
                Validación Determinista
              </h3>
              <p className="text-sm text-white/95 leading-relaxed">
                Bloqueo inmediato ante dosis superiores al máximo permitido o
                riesgo de precipitación entre fosfato y calcio.
              </p>
            </div>

            <div className="bg-[#0F3864] text-[#EBF1F5] border border-white/15 rounded-2xl p-6 shadow-xl transition-transform hover:-translate-y-1.5">
              <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/25 text-[#A7D8D1] flex items-center justify-center font-extrabold text-lg mb-3">
                3
              </div>
              <h3 className="text-lg font-extrabold mb-1.5">
                Trazabilidad Completa
              </h3>
              <p className="text-sm text-[#EBF1F5]/85 leading-relaxed">
                Seguimiento auditado desde la prescripción médica y pesaje en
                cabina hasta la verificación pulsera-bolsa en enfermería.
              </p>
            </div>
          </div>
        </div>

        <div id="flujos" className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#14B8A6] mb-2">
              Arquitectura Operativa
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Flujos de la Central de Mezclas
            </h2>
            <p className="text-sm text-[#EBF1F5]/80">
              Cada etapa clínica cuenta con controles estrictos de seguridad y
              registros auditables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {flujos.map((flujo) => (
              <div
                key={flujo.titulo}
                className="bg-white/[0.06] backdrop-blur-md border border-white/15 hover:border-[#14B8A6] rounded-2xl p-6 transition-all hover:-translate-y-1 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#14B8A6] text-[#09223E] font-extrabold text-sm flex items-center justify-center">
                        {flujo.numero}
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {flujo.titulo}
                      </h3>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-bold ${
                        flujo.activo
                          ? "bg-[#14B8A6]/20 text-[#A7D8D1] border border-[#14B8A6]/50"
                          : "bg-white/10 text-[#EBF1F5]/75"
                      }`}
                    >
                      {flujo.estado}
                    </span>
                  </div>
                  <p className="text-sm text-[#EBF1F5]/80 leading-relaxed">
                    {flujo.descripcion}
                  </p>
                </div>

                {flujo.activo && (
                  <div>
                    <Link
                      href={flujo.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14B8A6] hover:text-[#A7D8D1] transition-colors"
                    >
                      Abrir módulo de Prescripción →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#A7D8D1]/75">
            Datos simulados · No utilizar en pacientes reales
          </p>
        </div>
      </section>
    </div>
  );
}
