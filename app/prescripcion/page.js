"use client";

import { useState } from "react";
import {
  calcularSuperficieCorporal,
  calcularDosis,
  validarCompatibilidad,
} from "../../lib/dosis.mjs";

export default function PrescripcionPage() {
  const [paciente, setPaciente] = useState("Paciente Simulado #01");
  const [pesoKg, setPesoKg] = useState("");
  const [tallaCm, setTallaCm] = useState("");
  const [dosisPorM2, setDosisPorM2] = useState("");
  const [maximoMg, setMaximoMg] = useState("");
  const [incluyeFosfato, setIncluyeFosfato] = useState(false);
  const [incluyeCalcio, setIncluyeCalcio] = useState(false);

  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  function manejarCalculo(evento) {
    evento.preventDefault();
    setError("");
    setResultado(null);

    try {
      if (
        pesoKg.trim() === "" ||
        tallaCm.trim() === "" ||
        dosisPorM2.trim() === "" ||
        maximoMg.trim() === ""
      ) {
        throw new Error("Todos los campos numéricos son obligatorios.");
      }

      const peso = Number(pesoKg);
      const talla = Number(tallaCm);
      const dosisM2 = Number(dosisPorM2);
      const maximo = Number(maximoMg);

      const superficieM2 = calcularSuperficieCorporal(peso, talla);
      const calculo = calcularDosis(superficieM2, dosisM2, maximo);

      const componentes = [];
      if (incluyeFosfato) componentes.push("fosfato");
      if (incluyeCalcio) componentes.push("calcio");
      const compatibilidad = validarCompatibilidad(componentes);

      setResultado({
        superficieM2,
        dosisMg: calculo.dosisMg,
        superaMaximo: calculo.superaMaximo,
        compatible: compatibilidad.compatible,
        motivoIncompatibilidad: compatibilidad.motivo,
      });
    } catch (err) {
      setError(err.message || "Ocurrió un error al validar los datos.");
    }
  }

  function limpiarFormulario() {
    setPesoKg("");
    setTallaCm("");
    setDosisPorM2("");
    setMaximoMg("");
    setIncluyeFosfato(false);
    setIncluyeCalcio(false);
    setResultado(null);
    setError("");
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Cabecera compacta clínica */}
      <section className="domonp-hero text-[#EBF1F5] pt-8 pb-16 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Prescripción y Cálculo{" "}
            <span className="text-[#14B8A6]">Antropométrico</span> de Dosis
          </h1>
          <p className="text-sm sm:text-base text-[#EBF1F5]/85 mt-1.5 max-w-2xl">
            Cálculo de superficie corporal mediante la fórmula de Mosteller y
            validación determinista de dosis máxima e incompatibilidades.
          </p>
        </div>
      </section>

      {/* Banda clara con cuadrícula sutil estilo SIGI */}
      <section className="domonp-light-band flex-1 pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-9 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Tarjeta principal del formulario */}
            <div className="lg:col-span-2 bg-white border border-[#A7D8D1]/80 rounded-2xl p-6 sm:p-7 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBF1F5] pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0F3864]">
                    Orden de Dosificación
                  </h2>
                  <p className="text-xs text-[#2D3748]/75">
                    Completa los parámetros antropométricos y el esquema indicado.
                  </p>
                </div>
                <span className="bg-amber-50 border border-amber-300 text-amber-900 px-3 py-1 rounded-full text-xs font-semibold">
                  Datos simulados, no usar en pacientes reales
                </span>
              </div>

              <form onSubmit={manejarCalculo} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-[#0F3864] mb-1.5">
                    Identificador de paciente (simulado)
                  </label>
                  <input
                    type="text"
                    value={paciente}
                    onChange={(e) => setPaciente(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#2D3748] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0F3864] mb-1.5">
                      Peso (kg)
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Ej: 70"
                      value={pesoKg}
                      onChange={(e) => setPesoKg(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#2D3748] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0F3864] mb-1.5">
                      Talla (cm)
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Ej: 170"
                      value={tallaCm}
                      onChange={(e) => setTallaCm(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#2D3748] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0F3864] mb-1.5">
                      Dosis por m² (mg/m²)
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Ej: 75"
                      value={dosisPorM2}
                      onChange={(e) => setDosisPorM2(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#2D3748] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0F3864] mb-1.5">
                      Dosis máxima permitida (mg)
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Ej: 200"
                      value={maximoMg}
                      onChange={(e) => setMaximoMg(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#2D3748] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6] transition-all"
                    />
                  </div>
                </div>

                <div className="bg-[#EBF1F5]/80 border border-[#A7D8D1]/70 rounded-xl p-4 space-y-2.5">
                  <p className="text-xs font-extrabold text-[#0F3864] uppercase tracking-wide">
                    Componentes electrolíticos adicionales (opcional)
                  </p>
                  <div className="flex flex-wrap gap-6 text-sm text-[#2D3748] font-medium">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={incluyeFosfato}
                        onChange={(e) => setIncluyeFosfato(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 accent-[#0F3864]"
                      />
                      Fosfato de potasio
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={incluyeCalcio}
                        onChange={(e) => setIncluyeCalcio(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 accent-[#0F3864]"
                      />
                      Gluconato de calcio
                    </label>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-[#0F3864] hover:bg-[#14B8A6] text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
                  >
                    Calcular
                  </button>
                  <button
                    type="button"
                    onClick={limpiarFormulario}
                    className="bg-[#EBF1F5] hover:bg-[#A7D8D1]/50 text-[#0F3864] text-sm font-bold px-5 py-2.5 rounded-full transition-all cursor-pointer"
                  >
                    Limpiar
                  </button>
                </div>
              </form>

              {/* Mensaje de error de entrada */}
              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-xl text-sm font-semibold"
                >
                  Error: {error}
                </div>
              )}

              {/* Resultados del cálculo */}
              {resultado && (
                <div className="border-t border-[#EBF1F5] pt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#EBF1F5] border border-[#A7D8D1] rounded-xl p-4">
                      <p className="text-xs font-bold text-[#0F3864]/75 uppercase">
                        Superficie corporal (Mosteller)
                      </p>
                      <p className="text-2xl font-extrabold text-[#0F3864] mt-1">
                        {resultado.superficieM2} m²
                      </p>
                    </div>

                    <div className="bg-[#EBF1F5] border border-[#A7D8D1] rounded-xl p-4">
                      <p className="text-xs font-bold text-[#0F3864]/75 uppercase">
                        Dosis calculada
                      </p>
                      <p className="text-2xl font-extrabold text-[#0F3864] mt-1">
                        {resultado.dosisMg} mg
                      </p>
                    </div>
                  </div>

                  {resultado.superaMaximo && (
                    <div
                      role="alert"
                      className="bg-red-50 border border-red-400 text-red-800 px-4 py-3 rounded-xl text-sm font-bold"
                    >
                      La dosis supera el máximo permitido, no se puede guardar la
                      orden
                    </div>
                  )}

                  {!resultado.compatible && (
                    <div
                      role="alert"
                      className="bg-red-50 border border-red-400 text-red-800 px-4 py-3 rounded-xl text-sm font-bold"
                    >
                      Incompatibilidad química:{" "}
                      {resultado.motivoIncompatibilidad} No se puede guardar la
                      orden.
                    </div>
                  )}

                  {!resultado.superaMaximo && resultado.compatible && (
                    <div className="bg-[#A7D8D1]/25 border border-[#14B8A6] text-[#0F3864] px-4 py-3 rounded-xl text-sm font-semibold">
                      Validación aprobada para {paciente}: la dosis está dentro
                      del límite permitido y no hay incompatibilidades
                      detectadas. Orden lista para pasar a estado Prescrita.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Panel lateral de referencia clínica */}
            <aside className="space-y-4">
              <div className="bg-[#0F3864] text-[#EBF1F5] rounded-2xl p-5 shadow-lg space-y-3">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#14B8A6]">
                  Motor Determinista
                </span>
                <h3 className="text-base font-extrabold">
                  Criterios de Validación Activos
                </h3>
                <div className="bg-white/10 rounded-xl p-3 text-xs space-y-1.5">
                  <p className="font-bold text-[#A7D8D1]">Fórmula de Mosteller</p>
                  <p className="font-mono text-[11px] text-white/90">
                    SC (m²) = √((Talla cm × Peso kg) / 3600)
                  </p>
                </div>
                <ul className="text-xs text-[#EBF1F5]/85 space-y-2 list-disc pl-4">
                  <li>
                    Bloqueo automático si la dosis calculada supera el máximo
                    permitido.
                  </li>
                  <li>
                    Detección de precipitación físico-química al combinar
                    fosfato y calcio.
                  </li>
                  <li>
                    Rechazo controlado ante campos vacíos o valores menores o
                    iguales a cero.
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-[#A7D8D1]/80 rounded-2xl p-5 shadow-md space-y-2">
                <h4 className="text-sm font-extrabold text-[#0F3864]">
                  Trazabilidad de la Orden
                </h4>
                <p className="text-xs text-[#2D3748]/80 leading-relaxed">
                  Al superar las validaciones clínicas, la orden pasa a estado{" "}
                  <strong className="text-[#0F3864]">Prescrita</strong> para su
                  revisión farmacéutica y planificación de tanda en cabina de
                  flujo laminar.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
