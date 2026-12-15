---
alwaysApply: false
type: design
id: STORY-224
slug: STORY-224-story-design-compacto-y-design-md-acotado-design
title: "Design: story-design compacto y design.md acotado"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-224
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-224-story-design-compacto-y-design-md-acotado
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
---

<!-- Referencias -->
[[STORY-224-story-design-compacto-y-design-md-acotado]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]]

## Context

Compacta `skills/story-design/SKILL.md` y acota el `design.md` que produce (AC-1, AC-2), sin cambiar conducta (Regla-1, AC-3). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 561 líneas, 24 324 bytes, LF (`git ls-files --eol`: `i/lf w/lf`). Tiene `triggers:` (l. 8-14). Meta de AC-1: ≤ 17 026 bytes y < 500 líneas. Sin cambios desde `b17e4737` (2026-11-22).
- Redundancias medidas: `### Posicionamiento` y «Qué hace / Qué NO hace» (l. 25-46) repiten el objetivo; `## Entrada` (l. 48-56) repite el Paso 3; los principios P1–P12 (l. 309-374) y la checklist del Paso 6 (l. 376-418) dicen lo mismo dos veces; `## Salida` repite el Paso 8.
- `assets/design-template.md` (40 líneas, 1 011 bytes) trae encabezados en inglés (`## Context`, `## Goals / Non-Goals`, `## Decisions`, `## Risks / Trade-offs`, `## Open Questions`) y comentarios de guía. El Paso 5 añade secciones que la plantilla no tiene, así que el `design.md` real mezcla ambas: el de STORY-223 tiene 13 secciones, entre ellas `## Autoevaluación (P9-P10)`.
- `design.md` archivados desde el 2026-11-01 (n = 73): mediana de 295 líneas y 29 640 bytes; p90 de 395 líneas; máximo de 604.
- `assets/README.md` remite a `docs/templates/design-template.md`, que no existe.
- La guía lean de STORY-223 (PLAN/DONE) aún no está en `docs/guides/best-practices-for-skills.md`. Esta historia se implementa cuando exista (dependencia de story.md).
- `examples/output/design.md` está en el formato viejo. No lo leen los evals ni los consumidores: queda fuera.

Alcance: AC-1 a AC-3, Regla-1 a Regla-3, CNF-1 y CNF-2. Lo que queda fuera es lo de story.md § Fuera de alcance y `examples/`.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223, I-2).

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-plan.md`, sin `dod-story-checklist` | Test | `test/dod-story.test.js:558-582` |
| `sddf-constitution` presente, sin `project-policies-generation` | Test | `test/sddf-constitution.test.js:49`, `:160-181` |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y bloque hasta el siguiente encabezado con `REPO_ROOT`, `changes/`, `docs/templates/` y `docs/guardrails/` | Gate | `scripts/verify-fixed-layout.js:17-18`, `:140-146` |
| Ninguna frase de preflight automático ni token legado (`SDDF_ROOT`, `SPECS_BASE`…) | Gate | `scripts/verify-fixed-layout.js:19`, `:71-77`, `:186` |
| Rutas de config entre comillas invertidas: `guardrails.dod.story.plan`, `skills.plan` | Gate | `scripts/verify-config-contract.js:121-160` |
| `❌ No se encontró la historia {story_id} en changes/` | Eval | `evals.json:49` (TC-002) |
| `❌ No se encontró story.md en: <ruta>`; `Checklist de principios` solo en el Paso 9 | Eval | `evals.json:71`, `:76` (TC-003) |
| `✓ Template: <ruta-del-template>  [externo \| fallback interno]` | Eval | `evals.json:93` (TC-004) |
| `El archivo design.md ya existe en: <ruta>`, `(r) Regenerar`, `(n) No modificar` | Eval | `evals.json:118-120` (TC-005) |
| Salida: `type: design`, `id:`, `story:`, `satisface: AC-`, `Alternativa`, `Descartada porque`, `Componentes Afectados`, `Registro de Cambios` | Eval | `evals.json:18-27` (TC-001) |
| `// satisface: AC-N` en cada elemento de diseño | Consumidor | `story-analyze/SKILL.md:243-258`, `story-fix-plan/SKILL.md:83`, `:186`, `docs/guardrails/dod-story-plan.md:21` |
| `## Componentes Afectados` con columnas Acción, `Ubicación` y AC | Consumidor | `story-implement-tasks/SKILL.md:346`, `:519`; `story-tasking/SKILL.md:235`; `story-analyze/SKILL.md:243` |
| `## Interfaces` | Consumidor | `story-analyze/SKILL.md:244`, `story-tasking/SKILL.md:236`, `integration-reviewer.agent.md:31` |
| `## Flujos Clave`, puntos de variación y comportamiento ante fallos | Consumidor | `story-analyze/SKILL.md:246`, `story-tasking/SKILL.md:238-240` |
| `## Decisions` con `### D-N` | Consumidor | `story-testcases/SKILL.md:188`, `integration-reviewer.agent.md:31`, `:58`, `:83`, `docs/constitution.md:242`, `docs/decisions/README.md:26` |
| `## Contratos de Verificación` con filas `V-N` | Consumidor | `story-fix-plan/SKILL.md:211` |
| `## Registro de Cambios (CR)` | Consumidor | `docs/guardrails/dod-story-plan.md:22` |
| Numeración Paso 0–9 y 3b, y el resto de mensajes literales (avisos de constitución, DoD, `sddf.config.yaml`, `[OK] Contexto enriquecido…`, resumen del Paso 9) | Conducta (Regla-1) | Remisiones internas del propio skill. `git grep` no encuentra remisiones externas a sus pasos. |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-design/SKILL.md` | AC-1, AC-3, Regla-1 |
| C-2 | Plantilla acotada de design.md | modificar | `skills/story-design/assets/design-template.md` | AC-2, Regla-2, Regla-3 |
| C-3 | Remisión a la plantilla real | modificar (una línea) | `skills/story-design/assets/README.md` | AC-2 |
| C-4 | Registro de la referencia de SMOKE-2 | crear | `changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` | CNF-2 |

Se reutilizan sin cambios `scripts/verify-repository.js`, `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Frontmatter de C-1 // satisface: AC-1

Solo `name` y `description`. La descripción tiene ≤ 350 caracteres, conserva las frases de invocación actuales («diseño técnico», «generar design», «crear design.md», «story-design», «decisiones técnicas antes de codificar») y no tiene `triggers:`.

### I-2 — Estructura de C-1 // satisface: AC-1, AC-3, Regla-1

Orden: `# Skill` → `## Objetivo` (≤ 5 líneas, con la regla de suficiencia) → `## Parámetros` (una tabla con parámetros, flags y modos manual/Agent) → `## DoD aplicable` (literal) → `## Reglas` (una por línea) → `## Flujo de ejecución` (Paso 0–9 y 3b, con su numeración) → `### Manejo de errores` (tabla literal) → `## Salida` (artefacto, estado y fallback de D-04).

- Se eliminan Posicionamiento, Qué hace / Qué NO hace, Entrada, Precondiciones y Dependencias. Sus datos pasan a Parámetros o a Reglas.
- P1–P12 y la checklist del Paso 6 se funden en una tabla (D-03).
- Los mensajes del inventario se copian byte a byte.

### I-3 — Contrato de design.md (C-2) // satisface: AC-2, Regla-2, Regla-3

Comentario único tras el frontmatter de la plantilla: `<!-- Presupuesto: ≤ 200 líneas. Remitir por ID (AC-n, Regla-n, CNF-n); no copiar story.md ni los comentarios de esta plantilla. -->`

| Sección (orden) | Forma | Tope orientativo |
|---|---|---|
| Frontmatter | `alwaysApply`, `type: design`, `id`, `slug`, `title`, `story`, `parent`, `created`, `updated`, `related` | 13 |
| `[[<slug-historia>]]` | Una línea | 1 |
| `## Context` | Solo el estado verificado (rutas, tamaños, hallazgos) y el alcance por ID | 15 |
| `## Componentes Afectados` | Tabla `# · Componente · Acción · Ubicación · Satisface` con filas `C-N` | 15 |
| `## Interfaces` | `### I-N — <nombre> // satisface: AC-n` y el contrato (firma, formato o esquema de datos) | 45 |
| `## Flujos Clave` | Flujo principal y alternativos, un paso por línea | 15 |
| `## Puntos de Variación y Fallos` | Tabla `Situación · Comportamiento · Satisface` | 12 |
| `## Decisions` | `### D-N — <título> // satisface: AC-n`, la línea `Elegida: …` y una línea `Alternativa: … — Descartada porque …` por alternativa | 45 |
| `## Decisiones de Complejidad Justificada` | 1-3 líneas | 4 |
| `## Contratos de Verificación` | Tabla `# · Criterio · Método · AC` con filas `V-N` | 15 |
| `## Risks / Trade-offs` | `[Riesgo] → Mitigación` | 8 |
| `## Registro de Cambios (CR)` | `Sin CRs detectados.` o bloques `### CR-NNN` | 10 |

Se retiran de la salida `## Goals / Non-Goals` (los cubren los AC y § Fuera de alcance de story.md), `## Open Questions` (no hay decisiones aplazadas: van como CR), `## Esquema de Datos` como sección propia (pasa a Interfaces) y la autoevaluación (la checklist es interna).

### I-4 — Reglas de redacción de design.md en C-1 // satisface: AC-2, Regla-2

Van en `## Reglas` y en el Paso 5:

1. Presupuesto: ≤ 200 líneas. Si el borrador lo supera, se compacta antes de guardar. Si no cabe, se registra un CR que sugiere `/story-split` y se guarda dentro del presupuesto.
2. No copiar de story.md la narrativa, el Gherkin, las reglas, los CNF ni la lista de fuera de alcance: se remite por ID.
3. No copiar los comentarios ni los placeholders de la plantilla.
4. Conservar los encabezados de I-3 y las anotaciones `// satisface: AC-n`.

El Paso 8 cambia «más de 1000 líneas → avisar» por la regla 1.

### I-5 — C-4 // satisface: CNF-2

Un archivo Markdown sin `slug` (no entra en el índice de slugs de `check-doc-links.js`) con:

- la historia de referencia: STORY-219, planificada en `d3a1a97d` (2026-12-08) con `story-design` sin cambios desde `b17e4737` y `story-analyze` sin cambios desde `8ee60d0d` (2026-12-06);
- la tabla de bytes y líneas: `design.md` 36 426 B / 266 l, `analyze.md` 10 376 B / 175 l y `tasks.md` 17 407 B / 80 l, sin `testcases.md`;
- los comandos `git show d3a1a97d^:<ruta>/story.md` y `git show d3a1a97d:<ruta>/<artefacto>` para reconstruirla;
- el procedimiento de copia de D-06.

STORY-225 y `/epic-validate` (SMOKE-2) reutilizan el mismo archivo.

## Flujos Clave

**Implementación:**

1. Si C-4 no existe, crear C-4 y medir la línea base: `wc -c`, `wc -l` y `git ls-files --eol` de C-1.
2. Reescribir C-2 (I-3) y C-3.
3. Compactar C-1 (I-1, I-2, I-4) sin tocar los literales del inventario.
4. Comprobar el inventario y medir (V-1 a V-4).
5. Ejecutar `npm test` y `npm run verify:repository`.
6. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`.
7. Comprobar CNF-2 y AC-2 sobre la copia (V-5 a V-7).
8. Correr los evals de CNF-1 que elija el humano (V-8).

**Rechazo (AC-3):** directorio sin story.md → `❌ No se encontró story.md en: <ruta>` → fin sin escribir. Es el mismo literal y la misma fila de `### Manejo de errores`.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Plantilla externa ausente o `--template` inválido | Fallback interno con los mismos encabezados de I-3 (D-04) | AC-2, Regla-1 |
| Historia que no cabe en 200 líneas | Compactar; si no cabe, CR que sugiere `/story-split` (I-4) | AC-2 |
| Un consumidor nuevo lee otra sección | Se añade a I-3 y al inventario; el tope global no cambia | Regla-3 |
| C-1 queda por encima de 17 026 bytes | Recortar texto fuera del inventario; nunca un ancla | AC-1 |
| Copia de STORY-219 en `changes/` durante V-5 | Cuenta para el WIP de historias. Se borra tras medir y nunca se versiona. | CNF-2 |

## Decisions

### D-01 — Presupuesto de 200 líneas para design.md // satisface: AC-2

Elegida: 200 líneas, unos dos tercios de la mediana (295). Con ~100 B por línea queda en ~20 KB, por debajo del 70 % de la referencia (25 498 B).
- Alternativa: 300 líneas — Descartada porque es la mediana actual y no obliga a recortar.
- Alternativa: un presupuesto en bytes — Descartada porque AC-2 y la guía (R-1 de STORY-223) piden líneas y `wc -l` es la medida común.

### D-02 — Encabezados: `## Decisions` y las secciones del skill en español // satisface: AC-2, Regla-3

Elegida: conservar `## Context`, `## Decisions` y `## Risks / Trade-offs` de la plantilla actual, y las secciones que el skill ya nombra en español (`## Componentes Afectados`, `## Flujos Clave`, `## Contratos de Verificación`, `## Registro de Cambios (CR)`). La constitución §16 nombra `## Decisions`.
- Alternativa: todo en español (`## Decisiones de Diseño`) — Descartada porque contradice `docs/constitution.md:242` y `docs/decisions/README.md:26`, que prevalecen (CR-001).
- Alternativa: todo en inglés — Descartada porque rompe el literal `Componentes Afectados` de TC-001 y los nombres que usan los consumidores.

### D-03 — Fundir P1–P12 con la checklist del Paso 6 // satisface: AC-1, Regla-1

Elegida: una tabla `Principio · Se comprueba que · Señal de fallo`, con 12 filas, que el Paso 6 recorre. Se conserva cada criterio y se elimina la segunda redacción.
- Alternativa: mover los principios a `references/` — Descartada porque es un Non-Goal de story.md.
- Alternativa: eliminar los principios — Descartada porque cambia la conducta (Regla-1).

### D-04 — Fallback reducido a un esqueleto de encabezados // satisface: AC-2, Regla-1

Elegida: el fallback del `## Salida` de C-1 es la lista de encabezados y formas de I-3, idéntica a C-2, sin texto de guía. Se conserva el anuncio `[externo | fallback interno]`.
- Alternativa: eliminar el fallback — Descartada porque rompe TC-004 y la conducta.
- Alternativa: copiar la plantilla completa — Descartada porque duplica bytes y la guía.

### D-05 — design.md sin Goals/Non-Goals, Open Questions ni autoevaluación // satisface: AC-2, Regla-2

Elegida: retirarlas (I-3). Goals copia los AC y Non-Goals copia § Fuera de alcance. Open Questions contradice «no hay decisiones aplazadas», y la autoevaluación es la checklist interna. Ningún consumidor las lee (inventario).
- Alternativa: conservarlas en una línea — Descartada porque son líneas sin lector.
- Alternativa: moverlas a story.md — Descartada porque design-time no edita story.md.

### D-06 — Referencia de SMOKE-2: el planning de STORY-219 en git // satisface: CNF-2

Elegida: STORY-219 en `d3a1a97d`. Es una salida exacta de los skills originales y cuesta cero cuota. C-4 la registra.

La copia para medir es `changes/STORY-219-smoke-2-copia/story.md`, tomada de `d3a1a97d^` y con `slug` sufijado. Se ejecuta `/story-design changes/STORY-219-smoke-2-copia` (ruta explícita), se mide y se borra.
- Alternativa: un `/story-plan` nuevo con los originales — Descartada porque gasta cuota y da el mismo tipo de salida.
- Alternativa: el planning de esta historia — Descartada porque lo escribe esta sesión, que conoce la meta (sesgo).
- Alternativa: copias versionadas con `slug` — Descartada porque duplica slugs en el índice de `check-doc-links.js` (`slugIndex`).

### D-07 — Verificar AC-2 con comprobaciones efímeras // satisface: AC-2

Elegida: comandos `wc`/`grep` y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test nuevo en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

No hay abstracciones nuevas: cuatro archivos Markdown. La tabla de I-3 sustituye a la plantilla con comentarios porque fija forma y tope en una sola vista y no deja texto de guía que copiar.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño de C-1 | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 17 026; `wc -l` < 500 | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; longitud de `description` ≤ 350 con `node`; las cinco frases de I-1 presentes | AC-1 |
| V-3 | Anclas | `grep -F` de cada literal del inventario en C-1: todos presentes; `### Paso 0` … `### Paso 9` y `### Paso 3b` presentes | AC-1, AC-3, Regla-1 |
| V-4 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-design/evals/evals.json` vacío | AC-1 |
| V-5 | design.md más corto | `/story-design` sobre la copia de D-06: `wc -c` ≤ 25 498 (70 % de 36 426) | CNF-2 |
| V-6 | Presupuesto y secciones | En la salida de V-5: `wc -l` ≤ 200; los encabezados `##` de I-3 en orden; `### D-` y `satisface: AC-` presentes | AC-2, Regla-3 |
| V-7 | Sin copias | En la salida de V-5: `grep -c '<!--'` = 0; `grep -cE '^\s*(Dado\|Cuando\|Entonces) '` = 0; `node` comprueba que ninguna línea ≥ 40 caracteres de story.md aparece literal | AC-2, Regla-2 |
| V-8 | Evals | `npm run test:eval -- story-design --only <casos>`, con un camino feliz y TC-003 como error (CR-001); resultado en verify-report.md | CNF-1, AC-3 |
| V-9 | Rechazo intacto | V-3 cubre el literal de TC-003, y la fila de story.md ausente de `### Manejo de errores` es idéntica a la de la línea base (`git diff`) | AC-3 |
| V-10 | Codificación | C-1 a C-4 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [La copia de STORY-219 se diseña sobre un repositorio donde STORY-219 ya está implementada] → V-5 compara tamaño, no contenido; queda anotado en verify-report.md.
- [El recorte borra un ancla no inventariada] → V-4 (tests y gates) y V-8 (evals) lo detectan; se restaura el literal.
- [La salida del modelo varía entre corridas] → V-5 y V-6 registran la corrida medida; si falla por poco, se ajusta la regla de I-4, no el presupuesto.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: el único caso feliz de los evals (TC-001, umbral 0,90) espera `## Decisiones de Dise` y `Contratos de Verificacion` sin tilde. La plantilla vigente no produce ninguno de los dos, y el primero contradice la constitución §16 (`## Decisions`). Con C-2, TC-001 llega a 8/10 = 0,80, como en la línea base: el fallo es previo. CS-6 impide cambiar el caso.
- **Documento afectado**: story.md (CNF-1)
- **Acción requerida**: el humano elige el camino feliz de CNF-1: TC-004, que genera design.md completo por la vía de fallback, o TC-001, aceptando su fallo previo. Alinear TC-001 queda para un bug fuera de EPIC-034.
