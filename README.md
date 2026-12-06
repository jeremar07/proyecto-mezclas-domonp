# DOMONP — Central de Mezclas Oncológicas y Nutrición Parenteral

**DOMONP** (*Dosificación de Mezclas Oncológicas y Nutrición Parenteral*) es una plataforma clínica y de producción estéril en farmacia hospitalaria para Ingeniería del Software I (UNEG, Semestre VI / Sección 1).

> **Aviso:** Este prototipo inicial opera exclusivamente con datos simulados. No utilizar para prescripción ni uso clínico real.

## Integrantes (Grupo 07)
- Bueno Davalillo, Nelson Jesús
- García Rojas, José Daniel
- Martínez Escribano, Ángel Jeremías
- Rodríguez Rojas, Joan Elohim

## Flujos del sistema
1. **Prescripción clínica (implementado en prototipo):** cálculo de superficie corporal (fórmula de Mosteller), dosis total y validación determinista de dosis máxima e incompatibilidades (fosfato-calcio).
2. **Planificación farmacéutica (Sprint 1–2):** validación de órdenes, agrupación de tandas en cabina de flujo laminar, descuento de remanentes con esterilidad horaria y etiquetas con código de barras.
3. **Control en sala blanca (Sprint 2):** pesaje gravimétrico con tolerancias estrictas, fotografía de jeringas y liberación remota por el supervisor.
4. **Administración en enfermería (Sprint 3):** verificación de cadena de frío, protección lumínica y cruce pulsera-bolsa antes de la infusión.

## Stack tecnológico
- **Frontend:** Next.js (App Router, JavaScript) + Tailwind CSS
- **Backend / BD (próximos sprints):** Node.js + PostgreSQL (esquema inicial en `BD.sql`)
- **Automatización e IA (Sprint 3):** n8n (alertas, reportes y monitoreo de tokens)
- **Pruebas:** `node:test` + `node:assert/strict` (TDD y valores límite)
- **Control de versiones y deploy:** Git / GitHub y Vercel

## Estructura del proyecto
```text
├── app/
│   ├── prescripcion/page.js   # Pantalla de prescripción y cálculo de dosis
│   ├── globals.css
│   ├── icon.png               # Isotipo DOMONP para la pestaña del navegador
│   ├── layout.js
│   └── page.js                # Vista general de los 4 flujos
├── components/
│   └── Navbar.js              # Barra de navegación con logotipo DOMONP
├── lib/
│   └── dosis.mjs              # Funciones puras de dosificación e incompatibilidad
├── public/
│   ├── logo.png               # Logotipo horizontal
│   └── logo2.png              # Logotipo vertical
├── tests/
│   └── dosis.test.mjs         # Suite de pruebas unitarias (7 casos)
├── docs/
│   ├── diagramas/             # Diagramas UML en HTML y PNG
│   ├── evidencias/            # Capturas del tablero, prototipo y pruebas
│   ├── registro-ia.txt        # Registro de consultas de apoyo con IA
│   └── Avance-Proyecto-Mezclas.docx
├── BD.sql                     # Esquema inicial PostgreSQL (3FN + auditoría)
├── .env.local.example         # Plantilla de variables de entorno
└── package.json
```

## Ejecución local y pruebas
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Abrir [http://localhost:3000/prescripcion](http://localhost:3000/prescripcion).
3. Ejecutar pruebas unitarias automáticas:
   ```bash
   node --test
   ```
