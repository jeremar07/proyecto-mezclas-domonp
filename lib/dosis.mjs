/**
 * Calcula la superficie corporal en m² usando la fórmula de Mosteller.
 * Función pura: ante iguales entradas devuelve siempre el mismo resultado.
 * @param {number} pesoKg - Peso del paciente en kilogramos (> 0).
 * @param {number} tallaCm - Talla del paciente en centímetros (> 0).
 * @returns {number} Superficie corporal redondeada a 2 decimales.
 */
export function calcularSuperficieCorporal(pesoKg, tallaCm) {
  if (
    typeof pesoKg !== "number" ||
    typeof tallaCm !== "number" ||
    !Number.isFinite(pesoKg) ||
    !Number.isFinite(tallaCm) ||
    pesoKg <= 0 ||
    tallaCm <= 0
  ) {
    throw new Error("El peso y la talla deben ser números mayores que 0.");
  }

  const superficie = Math.sqrt((tallaCm * pesoKg) / 3600);
  return Number(superficie.toFixed(2));
}

/**
 * Calcula la dosis total en miligramos y verifica si supera el límite máximo.
 * @param {number} superficieM2 - Superficie corporal en m² (> 0).
 * @param {number} dosisPorM2 - Dosis indicada en mg/m² (> 0).
 * @param {number} maximoMg - Límite máximo permitido en mg (> 0).
 * @returns {{ dosisMg: number, superaMaximo: boolean }} Resultado del cálculo.
 */
export function calcularDosis(superficieM2, dosisPorM2, maximoMg) {
  if (
    typeof superficieM2 !== "number" ||
    typeof dosisPorM2 !== "number" ||
    typeof maximoMg !== "number" ||
    !Number.isFinite(superficieM2) ||
    !Number.isFinite(dosisPorM2) ||
    !Number.isFinite(maximoMg) ||
    superficieM2 <= 0 ||
    dosisPorM2 <= 0 ||
    maximoMg <= 0
  ) {
    throw new Error(
      "La superficie, la dosis por m² y el máximo deben ser números mayores que 0."
    );
  }

  const dosisMg = Number((superficieM2 * dosisPorM2).toFixed(1));
  const superaMaximo = dosisMg > maximoMg;

  return { dosisMg, superaMaximo };
}

/**
 * Valida reglas básicas de incompatibilidad físico-química (ej. fosfato y calcio).
 * @param {string[]} componentes - Lista de identificadores de componentes seleccionados.
 * @returns {{ compatible: boolean, motivo: string | null }} Resultado de validación.
 */
export function validarCompatibilidad(componentes = []) {
  if (!Array.isArray(componentes)) {
    throw new Error("La lista de componentes debe ser un arreglo.");
  }

  const normalizados = componentes.map((item) => String(item).toLowerCase());
  const tieneFosfato = normalizados.includes("fosfato");
  const tieneCalcio = normalizados.includes("calcio");

  if (tieneFosfato && tieneCalcio) {
    return {
      compatible: false,
      motivo:
        "Riesgo de precipitación físico-química al combinar Fosfato y Calcio en la misma mezcla.",
    };
  }

  return { compatible: true, motivo: null };
}
