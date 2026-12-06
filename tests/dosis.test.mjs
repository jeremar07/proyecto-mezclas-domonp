import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calcularSuperficieCorporal,
  calcularDosis,
  validarCompatibilidad,
} from "../lib/dosis.mjs";

describe("Módulo de dosificación antropométrica y validación clínica", () => {
  it("(a) calcula la superficie corporal de 70 kg y 170 cm como 1.82 m²", () => {
    const sc = calcularSuperficieCorporal(70, 170);
    assert.equal(sc, 1.82);
  });

  it("(b) lanza un Error cuando el peso es 0 o inválido", () => {
    assert.throws(() => calcularSuperficieCorporal(0, 170), Error);
    assert.throws(() => calcularSuperficieCorporal(-5, 170), Error);
    assert.throws(() => calcularSuperficieCorporal(NaN, 170), Error);
  });

  it("(c) con superficie 1.82, dosis 75 y máximo 200 retorna 136.5 mg y superaMaximo false", () => {
    const resultado = calcularDosis(1.82, 75, 200);
    assert.deepEqual(resultado, { dosisMg: 136.5, superaMaximo: false });
  });

  it("(d) con superficie 2.2, dosis 100 y máximo 200 retorna 220 mg y superaMaximo true", () => {
    const resultado = calcularDosis(2.2, 100, 200);
    assert.deepEqual(resultado, { dosisMg: 220, superaMaximo: true });
  });

  it("(e) valor frontera: con superficie 2.0, dosis 100 y máximo 200 retorna 200 mg y superaMaximo false", () => {
    const resultado = calcularDosis(2.0, 100, 200);
    assert.deepEqual(resultado, { dosisMg: 200, superaMaximo: false });
  });

  it("(f) bloquea mezcla incompatible de fosfato y calcio", () => {
    const validacion = validarCompatibilidad(["fosfato", "calcio"]);
    assert.equal(validacion.compatible, false);
    assert.ok(validacion.motivo);
  });

  it("(g) aprueba mezcla sin incompatibilidad cruzada", () => {
    const validacion = validarCompatibilidad(["fosfato"]);
    assert.deepEqual(validacion, { compatible: true, motivo: null });
  });
});
