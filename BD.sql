-- Esquema relacional base (PostgreSQL) — Central de Mezclas Oncológicas
-- Normalizado (3FN) y preparado para trazabilidad inalterable (Sprints 1–3)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS pacientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo_historia VARCHAR(40) UNIQUE NOT NULL,
  nombre_completo VARCHAR(150) NOT NULL,
  codigo_pulsera VARCHAR(80) UNIQUE NOT NULL,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ordenes_mezcla (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id UUID NOT NULL REFERENCES pacientes(id),
  peso_kg NUMERIC(6,2) NOT NULL CHECK (peso_kg > 0),
  talla_cm NUMERIC(6,2) NOT NULL CHECK (talla_cm > 0),
  superficie_m2 NUMERIC(4,2) NOT NULL CHECK (superficie_m2 > 0),
  dosis_mg NUMERIC(10,2) NOT NULL CHECK (dosis_mg > 0),
  maximo_mg NUMERIC(10,2) NOT NULL CHECK (maximo_mg > 0),
  estado VARCHAR(30) NOT NULL CHECK (
    estado IN (
      'Prescrita', 'Rechazada', 'Validada', 'Planificada',
      'En preparacion', 'Retenida', 'Pesada',
      'Liberada', 'Descartada', 'Recibida', 'Administrada'
    )
  ),
  prescrito_por VARCHAR(120) NOT NULL,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS auditoria_trazabilidad (
  id BIGSERIAL PRIMARY KEY,
  orden_id UUID NOT NULL REFERENCES ordenes_mezcla(id),
  estado_anterior VARCHAR(30),
  estado_nuevo VARCHAR(30) NOT NULL,
  actor_rol VARCHAR(60) NOT NULL,
  observacion TEXT,
  hash_anterior VARCHAR(64) NOT NULL,
  hash_actual VARCHAR(64) NOT NULL,
  registrado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);
