---
alwaysApply: false
type: design
id: STORY-225
slug: STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo-design
title: "Design: story-analyze compacto y analyze.md ejecutivo"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-225
created: 2026-12-12
updated: 2026-12-13
related:
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-224-story-design-compacto-y-design-md-acotado
---

<!-- Referencias -->
[[STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-224-story-design-compacto-y-design-md-acotado]]

## Context

Compacta `skills/story-analyze/SKILL.md` (AC-1) y vuelve ejecutivo el `analyze.md` que produce (AC-2), sin cambiar conducta (Regla-1, AC-3). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 784 líneas, 39 246 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 27 472 bytes. Tiene `triggers:` (l. 8-16). La `description` mide 332 caracteres. Sin cambios desde `8ee60d0d` (2026-12-06); `2868f691` solo tocó `evals.json`.
- Redundancias medidas: Posicionamiento, Qué hace / Qué NO hace y Ciclo de vida (l. 23-66) repiten Objetivo y Paso 9; `## Entrada` y `## Precondiciones` (l. 70-101) repiten Pasos 2-4b y el gate de exclusión; el Paso 8 (l. 506-543) describe sección por sección lo que ya dice el fallback (l. 651-784, ~5 KB) y este, a su vez, la plantilla.
- `assets/analyze-report-template.md` (117 l., 3 851 B) no tiene `## Cobertura de ACs en Testcases`, `## Vía de Implementación Disponible` ni la fila de testcases del Resumen, que el Paso 8 y el fallback sí piden. Su salida real (STORY-224: 163 l., 7 844 B) detalla cada AC, tarea y componente aunque pasen y copia sus descripciones.
- `analyze.md` archivados (n = 136): mediana de 163 líneas, p90 de 196, máximo de 244; el 90 % tiene ≤ 4 `### INC-`.
- `assets/README.md` remite a `docs/templates/analyze-report-template.md`, que no existe y que el Paso 7 no lee.
- Solo dos consumidores leen `analyze.md`: `story-fix-plan` y `story-plan` (inventario; CR-001).
- `examples/output/analyze.md` usa el formato actual y lo valida el gate G-02 en modo reporte; ningún eval lo lee. Queda fuera, como en STORY-224.

Alcance: AC-1 a AC-3, Regla-1 a Regla-3, CNF-1 y CNF-2. Lo que queda fuera es lo de story.md § Fuera de alcance y `examples/`.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223, I-2).

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-plan.md`, sin `dod-story-checklist` | Test | `test/dod-story.test.js:554-582` |
| La palabra `APPROVED` en C-1 | Gate | `scripts/verify-validation-contract.js:277-279` (S-3) |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y bloque hasta el siguiente encabezado con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/` | Gate | `scripts/verify-fixed-layout.js:17-18`, `:140-146` |
| Ningún token legado ni frase de preflight automático: nunca «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:19`, `:71-77`, `:186` |
| `guardrails.dod.story.plan` entre comillas invertidas | Gate | `scripts/verify-config-contract.js:104-160` |
| Sin `APROBADA`, `Aprobada`, `review-status` ni `approved` tras `` ` ``, `:` o `=` | Gate | `scripts/verify-validation-contract.js:188-205` |
| C-2: un único `verdict:`; `## Veredicto` primer `##` tras el título; primera línea de contenido `**Veredicto:**` | Gate | `scripts/verify-validation-contract.js:14`, `:139-184` (G-01 a G-03) |
| Salida: `type: analyze`, `story:`, `Reporte de Coherencia`, `Resumen Ejecutivo`, `Inconsistencias Detectadas`, `Recomendaciones`, `Cumplimiento DoD`, `## Veredicto`, `PLAN/DONE`, `(verdict: APPROVED)` | Eval | `evals.json:17-32` (TC-001) |
| `design.md`, `story-design` en el rechazo sin design.md | Eval | `evals.json:54-57` (TC-002) |
| `testcases.md`, `tasks.md`, `story-testcases`, `story-tasking` en el rechazo del gate de exclusión | Eval | `evals.json:79-85` (TC-003) |
| `Tipo: A`, `ERROR`, `**Veredicto:** \`NEEDS-CHANGES\``, `ERROR de tipo A`, `(verdict: NEEDS-CHANGES)`; ausentes `Sin inconsistencias bloqueantes` y `Estado story.md: PLAN/DONE ✓` | Eval | `evals.json:107-128` (TC-004) |
| `Cobertura de ACs en Testcases`, `tasks.md no presente`, `story-implement`; ausente `story-implement-tasks` | Eval | `evals.json:142-155` (TC-005) |
| `WARNING de tipo C` (forma del motivo) | Eval | `evals.json:170-174` (TC-006) |
| `Alineación con la épica <parent>` (fila del Resumen); ausente `No se encontró epic.md` | Eval | `evals.json:194-200` (TC-007) |
| `Comando de Verificación por Tarea`, `kind: docs — testcases.md no aplica`, `**Tipo:** G`, `T002`, `No aplica — kind: feat` | Eval | `evals.json:217-275` (TC-008 a TC-010) |
| `❌ Análisis rechazado: una historia kind: docs requiere tasks.md` | Eval | `evals.json:290-292` (TC-011) |
| `❌` y el elemento excluido en Alineación con la Épica; título `Exclusiones`; `**Tipo:** D` | Eval | `evals.json:311-412` (TC-012 a TC-016) |
| Los 12 `##` de I-3, `### INC-001 [WARNING]`, las líneas de conteo `✓ 3/3: AC-1 →` y `✓ 20/20 tareas con diseño`; ausentes `<!--`, filas `\| AC-1 \|` y `\| T001 \|` y el texto de los AC de la fixture | Eval | `evals.json:415-456` (TC-017, CR-005) |
| Frontmatter `verdict`, `updated`; motivo tras `— ` en `**Veredicto:**` | Consumidor | `story-fix-plan/SKILL.md:135`, `story-plan/SKILL.md:350` |
| `## Inconsistencias Detectadas` con `### INC-NNN [ERROR\|WARNING]` y **Tipo**, **Descripción**, **Archivo afectado**, **Acción requerida** | Consumidor | `story-fix-plan/SKILL.md:149-153` |
| `## Recomendaciones` como lista; cada ítem que cite `INC-NNN` se adjunta a él | Consumidor | `story-fix-plan/SKILL.md:155`, `:194` |
| `## Cumplimiento DoD — Fase PLAN` con filas `⚠️`/`❌` (criterio, severidad, evidencia) | Consumidor | `story-fix-plan/SKILL.md:15`, `:156` |
| Numeración Paso 0-10, 1a-1d, 4b, 5a-5c, Correlaciones 1-7, tipos A-G, regla del motivo y todos los mensajes literales (avisos, rechazos, `✓ DoD PLAN cargado…`, `✓ Template:…`, `✓ Análisis guardado: … (verdict: <VALOR>)`, resumen del Paso 10) | Conducta (Regla-1) | Remisiones internas del skill; `git grep` no halla remisiones externas a sus pasos |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-analyze/SKILL.md` | AC-1, AC-3, Regla-1 |
| C-2 | Plantilla ejecutiva de analyze.md | modificar | `skills/story-analyze/assets/analyze-report-template.md` | AC-2, Regla-2, Regla-3 |
| C-3 | Remisión a la plantilla real | modificar (dos líneas) | `skills/story-analyze/assets/README.md` | AC-2 |
| C-4 | Registro de la referencia de SMOKE-2 | reutilizar; crear si falta | `changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` | CNF-2 |

Se reutilizan sin cambios `scripts/verify-validation-contract.js` (`--report`), `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Frontmatter de C-1 // satisface: AC-1

Solo `name` y `description`. La descripción actual (332 caracteres, con «analizar plan de historia», «auditar historia», «story-analyze», «inconsistencias de diseño» y «chequear story antes de implementar») se conserva; se elimina `triggers:`.

### I-2 — Estructura de C-1 // satisface: AC-1, AC-3, Regla-1

Orden: `# Skill` → `## Objetivo` (≤ 5 líneas: solo lectura, veredicto y transición a `PLAN/DONE`) → `## Parámetros` (tabla: `{story_id}`, `{story_path}`, `--output`, modos manual/Agent y artefactos de entrada con su obligatoriedad) → `## DoD aplicable` (literal) → `## Reglas` (una por línea; absorbe Restricciones y Precondiciones) → `## Flujo de ejecución` (Paso 0-10 con su numeración) → `### Manejo de errores` (tabla literal) → `## Salida` (artefacto, estado y fallback de D-04).

- Se eliminan Posicionamiento, Qué hace / Qué NO hace, Ciclo de vida, Entrada, Precondiciones y Dependencias; sus datos pasan a Objetivo, Parámetros o Reglas.
- El Paso 8 pasa de una lista por sección a remitir a I-3 y a las reglas de I-4.
- El Paso 10 conserva sus bloques literales; sus tres párrafos condicionales se funden en una tabla `Condición · Valor mostrado`.
- Los literales del inventario se copian byte a byte; las Correlaciones 1-7, la tabla de severidad y la tabla de Veredicto no cambian de contenido.

### I-3 — Contrato de analyze.md (C-2) // satisface: AC-2, Regla-2, Regla-3

Comentario de una línea justo tras el título: `<!-- Presupuesto: ≤ 100 líneas. Detallar solo lo que falla; remitir por ID (AC-n, T-NN, C-n); no copiar story.md, design.md ni tasks.md. -->`

| Sección (orden) | Forma |
|---|---|
| Frontmatter | Claves actuales: `type: analyze`, `id`, `slug`, `title`, `story`, `design`, `testcases`/`tasks` según presencia, `verdict`, `created`, `updated`, `related` |
| `[[<slug-historia>]]` y `# Reporte de Coherencia: <título>` | Una línea cada uno, seguidos del comentario de presupuesto |
| `## Veredicto` | `**Veredicto:** \`<VERDICT>\` — <motivo>` (regla del Paso 6, sin cambios) |
| `## Resumen Ejecutivo` | Tabla `Métrica · Estado · Detalle` de 7 filas (ACs en design, ACs en testcases, tareas → diseño, diseño → tareas, comando por tarea, `Alineación con la épica <parent>`, DoD). Es el único lugar donde se cuentan las comprobaciones superadas |
| `## Inconsistencias Detectadas` | `### INC-NNN [ERROR\|WARNING]` + 4 viñetas de una línea (**Tipo:**, **Descripción:**, **Archivo afectado:** archivo — sección "…" (línea), **Acción requerida:**), o `Sin inconsistencias detectadas.` |
| `## Recomendaciones` | Lista numerada; cada ítem cita `INC-NNN` y añade solo preferencia u orden entre alternativas, o `Sin recomendaciones adicionales: aplicar la Acción requerida de cada INC.` |
| `## Cumplimiento DoD — Fase PLAN` | `✓ <n>/<total> criterios cumplidos` y tabla `Criterio DoD · Estado · Severidad · Evidencia` solo con filas `⚠️`/`❌`; o el aviso de DoD no encontrado |
| `## Cobertura de Criterios de Aceptación` | `✓ <n>/<N>: AC-1 → C-1, I-2; AC-2 → …` (mapa por ID) y tabla `AC · Estado · Motivo` solo con filas `❌` |
| `## Alineación Tareas ↔ Diseño` | `✓ <n>/<N> tareas con diseño` y filas `❌`; o `⚠️ tasks.md no presente — análisis de tareas omitido` |
| `## Cobertura Diseño → Tareas` | `✓ <n>/<N> elementos con tarea` y filas `⚠️`; o la misma nota de tasks.md ausente |
| `## Comando de Verificación por Tarea` | `docs`: `✓ <n>/<N> tareas con comando` y filas `❌` (Tarea · Línea · Comando · Esperado · Estado); otro kind: `ℹ️ No aplica — kind: <kind>` |
| `## Cobertura de ACs en Testcases` | `✓ <n>/<N>` y filas `⚠️`; o `⚠️ testcases.md no presente — cobertura de pruebas no evaluada`; o `ℹ️ No aplica — kind: docs (ADR-0024)` |
| `## Alineación con la Épica` | `**Épica padre:** <parent>` y `✓ Listada, objetivo alineado y restricciones respetadas`; con algún `❌`, la tabla de 3 filas actual; sin épica, `⚠️ No se encontró epic.md para: <parent>` |
| `## Vía de Implementación Disponible` | Una línea por artefacto: presente → `<artefacto> ✓ → /<skill> <STORY-NNN>`; ausente → `<artefacto> no presente`. En `docs`, además `kind: docs — la evidencia son los comandos de tasks.md (ADR-0024)` |

### I-4 — Reglas de redacción de analyze.md en C-1 // satisface: AC-2, Regla-2

Van en `## Reglas` y en el Paso 8:

1. Presupuesto ≤ 100 líneas. Si el borrador lo supera, se acortan descripciones y detalles a una línea; nunca se omite un `INC-NNN` ni una fila `❌`/`⚠️`.
2. Detallar solo hallazgos y criterios incumplidos; lo superado, en la línea de conteo de su sección y en el Resumen.
3. Remitir por ID; no copiar la descripción de los AC, las tareas ni los componentes.
4. No copiar los comentarios ni los placeholders de la plantilla.
5. Conservar los encabezados, el orden y las claves de I-3.

## Flujos Clave

**Implementación:**

1. Si C-4 no existe, crearlo según STORY-224 I-5. Medir la línea base de C-1 y C-2: `wc -c`, `wc -l`, `git ls-files --eol`.
2. Reescribir C-2 (I-3) y C-3.
3. Compactar C-1 (I-1, I-2, I-4) sin tocar los literales del inventario.
4. Comprobar el inventario y medir (V-1 a V-4).
5. Ejecutar `npm test` y `npm run verify:repository`.
6. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`.
7. Copia efímera de D-06: `/story-analyze` sobre ella (V-5), con un hallazgo sembrado (V-6) y sin tasks.md (V-7); borrar la copia.
8. Correr los evals de CNF-1 que elija el humano (V-8).

**Rechazo (AC-3):** story.md y design.md sin testcases.md ni tasks.md → gate de exclusión del Paso 4b → `❌ Análisis rechazado: no se encontró ningún artefacto de implementación.` → fin sin escribir `analyze.md` ni tocar `story.md`. Mismo bloque y misma fila de `### Manejo de errores`.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Plantilla `assets/` ausente | Fallback interno con los mismos encabezados de I-3 (D-04) | AC-2, Regla-1 |
| Historia con muchos hallazgos | Se acortan textos (I-4.1); ningún hallazgo se omite | AC-2 |
| Un consumidor nuevo lee otra sección | Se añade a I-3 y al inventario | Regla-3 |
| C-1 queda por encima de 27 472 bytes | Recortar texto fuera del inventario; nunca un ancla | AC-1 |
| Épica padre de la copia archivada (EPIC-033) | `⚠️ No se encontró epic.md` es aviso de cobertura, no hallazgo: no altera ERROR ni veredicto | CNF-2 |

## Decisions

### D-01 — Presupuesto de 100 líneas para analyze.md // satisface: AC-2

Elegida: 100 líneas. Un reporte sin hallazgos ocupa ~55; con 7 `INC` (el máximo archivado) llega a ~100. Es el 61 % de la mediana (163).
- Alternativa: 150 líneas — Descartada porque casi no obliga a recortar.
- Alternativa: base más N líneas por hallazgo — Descartada porque R-1 de STORY-223 pide un número único en un comentario.

### D-02 — Conservar todos los encabezados y resumir dentro de cada sección // satisface: AC-2, Regla-3

Elegida: cada sección queda, con una línea de conteo y solo las filas que fallan (I-3).
- Alternativa: omitir las secciones que pasan — Descartada porque rompe literales de TC-001, TC-005 y TC-008.
- Alternativa: tablas completas con descripciones acortadas — Descartada porque sigue detallando lo superado (Regla-2).

### D-03 — Hallazgos antes que coberturas // satisface: AC-2

Elegida: tras el Resumen van Inconsistencias, Recomendaciones y DoD; luego las coberturas. `story-fix-plan` busca por título, no por orden.
- Alternativa: orden actual — Descartada porque deja los hallazgos tras cinco secciones de tablas.
- Alternativa: fundir Recomendaciones en cada INC — Descartada porque `story-fix-plan` lee la sección propia.

### D-04 — Fallback reducido a un esqueleto idéntico a C-2 // satisface: AC-1, AC-2, Regla-1

Elegida: el fallback de `## Salida` lista los encabezados y formas de I-3, sin texto de guía. Se conserva el anuncio `[externo | assets | fallback interno]`.
- Alternativa: eliminar el fallback — Descartada porque cambia la conducta.
- Alternativa: copiar la plantilla completa — Descartada porque duplica ~5 KB.

### D-05 — Plantilla completa con las secciones que hoy solo pide el fallback // satisface: AC-2, Regla-3

Elegida: C-2 incorpora `## Cobertura de ACs en Testcases`, `## Vía de Implementación Disponible` y la fila de testcases del Resumen, que el Paso 8 ya exige. Así plantilla, Paso 8 y fallback dicen lo mismo.
- Alternativa: quitarlas del Paso 8 — Descartada porque rompe TC-005 y la conducta.
- Alternativa: dejar la divergencia — Descartada porque el modelo resuelve la contradicción de forma distinta en cada corrida.

### D-06 — Referencia de SMOKE-2: STORY-219 con sus artefactos originales // satisface: CNF-2

Elegida: la referencia de C-4 (STORY-219, `d3a1a97d`: `analyze.md` 10 376 B / 175 l., `APPROVED` sin ERROR). La copia `changes/STORY-219-smoke-2-copia/` toma `story.md` de `d3a1a97d^` y `design.md` y `tasks.md` de `d3a1a97d`, con `slug` sufijado en los tres. Mismas entradas que la referencia: solo cambia el skill.
- Alternativa: regenerar design.md y tasks.md con los skills compactados — Descartada porque mezcla el efecto de STORY-224 (eso lo mide SMOKE-2).
- Alternativa: el planning de esta historia — Descartada porque lo escribe la sesión que conoce la meta (sesgo).

### D-07 — Verificar AC-2 y AC-3 con comprobaciones efímeras // satisface: AC-2, AC-3

Elegida: comandos `wc`/`grep`, `node scripts/verify-validation-contract.js --report` y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test nuevo en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: tres archivos Markdown y uno reutilizado. La tabla de I-3 fija forma y orden en una vista y sustituye a la plantilla con comentarios, que el modelo copiaba.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño de C-1 | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 27 472 | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; `description` ≤ 350 caracteres con `node`; las cinco frases de I-1 presentes | AC-1 |
| V-3 | Anclas | `grep -F` de cada literal del inventario en C-1 y C-2: todos presentes; `### Paso 0` … `### Paso 10`, `### Paso 4b` y `#### Correlación 1` … `7` presentes; `grep -cE 'invoca[^.]*skill-preflight'` = 0 | AC-1, AC-3, Regla-1 |
| V-4 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/` vacío; TC-001 a TC-016 de `skills/story-analyze/evals/evals.json` idénticos a `2868f691` (se admiten casos nuevos: CS-6 solo prohíbe cambiar o eliminar los existentes, CR-005) | AC-1 |
| V-5 | analyze.md más corto | `/story-analyze` sobre la copia de D-06: `wc -c` ≤ 7 263 (70 % de 10 376); `grep -c '^### INC-.*\[ERROR\]'` ≤ 0 (los ERROR de la referencia) | CNF-2 |
| V-6 | Reporte ejecutivo | TC-017 fija la forma como regresión (CR-005). En la copia, un componente `C-99` sin tarea (WARNING C) y nueva corrida: `wc -l` ≤ 100; `verify-validation-contract.js --report` exit 0; `INC-001 [WARNING]` con las 4 viñetas; los `##` de I-3 en orden; fuera de `## Resumen Ejecutivo`, ninguna fila `✓` en tablas; `grep -c '<!--'` = 0 | AC-2, Regla-2, Regla-3 |
| V-7 | Rechazo intacto | Sin `tasks.md` en la copia: la salida contiene `❌ Análisis rechazado`, `story-testcases` y `story-tasking`; `analyze.md` y `story.md` sin cambios (hash antes/después); el bloque del gate y su fila de errores, idénticos a la línea base (`git diff`) | AC-3, Regla-1 |
| V-8 | Evals | `npm run test:eval -- story-analyze --only <casos>`, con un camino feliz y un caso de error (CR-002); resultado en verify-report.md | CNF-1 |
| V-9 | Codificación | C-1 a C-4 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [El recorte borra un ancla no inventariada] → V-4 (tests y gates) y V-8 (evals) lo detectan; se restaura el literal.
- [La salida del modelo varía entre corridas] → V-5 y V-6 registran la corrida medida; si falla por poco, se ajusta la regla de I-4, no el presupuesto.
- [Con la épica archivada, la copia no evalúa la alineación con la épica] → aviso de cobertura sin efecto en ERROR; queda anotado en verify-report.md.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: ambigüedad
- **Descripción**: story.md (Narrativa, Regla-3) nombra a `story-refine` y `epic-analyze` como lectores de `analyze.md`. No lo leen: `story-refine` lee `finvest-evaluation-report.md` y `epic-analyze/SKILL.md:237` excluye leer `analyze.md`. Los lectores reales son `story-fix-plan` y `story-plan`, y el inventario conserva lo que leen.
- **Documento afectado**: story.md
- **Acción requerida**: ninguna para implementar. El PO puede corregir la lista de consumidores en story.md.

### CR-002
- **Tipo**: dependencia
- **Descripción**: dos casos fallan ya en la línea base por literales sin tilde que el skill nunca emite: TC-001 (`Cobertura de Criterios de Aceptacion`, `Alineacion Tareas`, `Cobertura Diseno`, `Via de Implementacion Disponible`: tope 10/14 = 0,71 < 0,90) y TC-003 (`Analisis rechazado`: 4/5 < 1). TC-003 es el escenario de AC-3. CS-6 impide cambiar los casos.
- **Documento afectado**: story.md (CNF-1)
- **Acción requerida**: el humano elige para CNF-1 un camino feliz sin ese defecto (TC-006 o TC-010) y un error (TC-002 o TC-011). AC-3 se comprueba con V-7. Alinear TC-001 y TC-003 queda para un bug fuera de EPIC-034.

### CR-003
- **Tipo**: ambigüedad
- **Descripción**: la Correlación 7 decía «Una tarea válida conserva su comando y esperado en la tabla del reporte», incompatible con I-3, que en `## Comando de Verificación por Tarea` solo detalla las filas `❌`. Es la única frase del Paso 6 que cambia.
- **Documento afectado**: skills/story-analyze/SKILL.md (Correlación 7)
- **Acción requerida**: aplicada en la implementación (2026-12-13): «Una tarea válida cuenta en la línea de conteo de la sección del reporte». La detección de G y su severidad no cambian.

### CR-004
- **Tipo**: ambigüedad
- **Descripción**: D-01 estimaba ~55 líneas para un `analyze.md` sin hallazgos. En V-6 (copia de STORY-219 con C-99 sembrado: 3 WARNING) el reporte medía 107 líneas: el esqueleto de I-3 ocupa ~75 líneas sin hallazgos y cada `INC` suma ~7.
- **Documento afectado**: design.md (D-01, I-4.1)
- **Acción requerida**: aplicada en la implementación (2026-12-13), según Risks («se ajusta la regla de I-4, no el presupuesto»): I-4.1 pasa a «si se supera, acortar textos a una línea y quitar la línea en blanco tras cada encabezado». Con ella, el reporte de V-6 mide 92 líneas.

### CR-005
- **Tipo**: omisión
- **Descripción**: AC-2 y Regla-2 cambian a propósito la forma de `analyze.md`, pero ningún caso de `evals.json` la comprobaba: solo V-6, una corrida única sobre una copia efímera. Una edición posterior del Paso 8 o de la plantilla podía volver a poner filas `✓` o copiar los AC sin que fallara ningún eval (hallazgos #1 y #2 de `code-review-report.md`, ronda 1).
- **Documento afectado**: skills/story-analyze/evals/evals.json, design.md (V-4, inventario), tasks.md (T017)
- **Acción requerida**: aplicada en el rework (2026-12-13), con aprobación humana: nuevo caso TC-017 sin tocar TC-001 a TC-016; V-4 y T017 pasan a exigir que ningún caso existente cambie, en lugar de que `evals.json` no tenga diff. El `wc -l` del reporte de TC-017 se registra en verify-report.md.
