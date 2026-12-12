---
alwaysApply: false
type: design
id: STORY-223
slug: STORY-223-guia-de-redaccion-lean-de-skills-y-reportes-design
title: "Design: Guía de redacción lean de skills y reportes"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-223
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - EPIC-034-compactar-skills-criticos-y-reportes
---

<!-- Referencias -->
[[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[best-practices-for-skills]] · [[gr-skill-creation-checklist]]

## Context

EPIC-034 compacta siete SKILL.md, cinco agentes locales y cinco plantillas de reporte en ocho historias (STORY-224 a STORY-231). Esta historia fija el criterio común (CS-1): una sección de redacción lean en `docs/guides/best-practices-for-skills.md` y una regla semántica en `docs/guardrails/gr-skill-creation-checklist.md` que remite a ella. Es `kind: chore`: `docs/guardrails/` queda fuera del límite de `docs` (ADR-0024).

Estado verificado en el filesystem (2026-12-12):

- La guía tiene 250 líneas y 16 143 bytes; el guardrail, 218 líneas y 12 944 bytes. Ambos en LF, sin BOM ni U+FEFF (`.gitattributes`: `* text=auto eol=lf`).
- La guía solo pide concisión en la l. 111 («Mantener un cuerpo conciso… moviendo a references/»), dentro de `#### Metadatos del skill` de la subsección de Copilot. No hay criterios de anclas ni de reportes.
- La lista `### Semantic rules (AI / human review)` del guardrail (l. 73-88, en inglés) tiene 16 reglas; la l. 81 pide explicar el *porqué* de cada regla en lugar de apilar ALWAYS/NEVER. Ningún test ni script lee el texto de esa lista; `test/dod-story.test.js` (l. 186) solo exige el wikilink `[[gr-skill-creation-checklist]]` en el DoD.
- Gates que leen estos archivos:
  - `scripts/check-doc-links.js` valida enlaces y anclas en `docs/guides` y `docs/guardrails`. El ancla se calcula con `githubAnchor`: minúsculas, sin diacríticos (NFKD), sin signos y con espacios → `-`.
  - `scripts/verify-fixed-layout.js` (l. 39) incluye la guía en `ACTIVE_DOCS` y rechaza frases de preflight automático (`findStalePreflightClaim`).
  - `scripts/verify-validation-contract.js` escanea `docs/` y rechaza `APROBADA`, `Aprobada`, `review-status` y `approved` en minúscula tras `` ` ``, `:` o `|` (L-1 a L-4).
- Las cuatro anclas de AC-4 existen: `## DoD aplicable` (`test/dod-story.test.js` l. 408-533), `<!-- SDDF-FIXED-LAYOUT: v1 -->` (`scripts/verify-fixed-layout.js` l. 17), `❌ Entrega bloqueada: criterios incumplidos del DoD` (`skills/story-delivery/evals/evals.json` l. 95 y 509) y `## Ciclo de corrección — ronda N` (`skills/story-code-review/SKILL.md` l. 709, `skills/story-verify/SKILL.md` l. 608).
- G-02 (`verify-validation-contract.js` l. 166-176) admite entre el título y `## Veredicto` solo líneas vacías y comentarios HTML de una línea. Es el hueco donde cabe declarar el presupuesto de líneas en las plantillas de validación (D-05).

## Goals / Non-Goals

**Goals:**

- La guía tiene una sección de redacción lean para SKILL.md, agentes locales y reportes, con las anclas que se conservan y cómo inventariarlas, lo que se elimina, cómo se reescribe, las reglas de reporte ejecutivo y la medición con `wc -c` y `wc -l` (AC-1, AC-2, AC-4).
- El guardrail tiene una regla semántica que enlaza esa sección sin copiarla, y la guía explica cómo convive con la regla del *porqué* (AC-3, Regla-3).
- `npm run verify:repository` y `npm test` pasan (AC-3).

**Non-Goals:**

- Compactar skills, agentes o plantillas (STORY-224 a STORY-231).
- Scripts o linters de tamaño o duplicación (épica del CLI determinista).
- Cambiar las reglas deterministas del guardrail o la regla semántica existente del *porqué* (l. 81).
- Fijar el presupuesto numérico de cada reporte: lo decide la historia que compacta su plantilla (D-05).
- `docs/index.md`, `docs/guides/README.md` y las instalaciones locales: el título y la descripción de los dos archivos no cambian.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Sección `## Redacción lean de skills, agentes y reportes` | crear (≈ 70-90 líneas) | `docs/guides/best-practices-for-skills.md`, entre `### Skills en Claude` y `## Modelo de delegación` | AC-1, AC-2, AC-3, AC-4, Regla-1, Regla-2 |
| C-2 | Remisión desde la línea de concisión | modificar l. 111 (añadir el enlace a C-1) | `docs/guides/best-practices-for-skills.md` | AC-1 |
| C-3 | Regla semántica de redacción lean | crear una viñeta tras la regla del *porqué* (l. 81) | `docs/guardrails/gr-skill-creation-checklist.md` | AC-3, Regla-3 |

Reutilizados sin cambios: `scripts/check-doc-links.js` (valida el ancla de C-3 → C-1), `scripts/verify-repository.js` (gate de AC-3) y `git ls-files --eol` (comprobación de LF de la medición).

## Interfaces

### I-1 — Estructura de C-1 // satisface: AC-1, AC-2, AC-3, AC-4

Encabezado `##` con ancla `redaccion-lean-de-skills-agentes-y-reportes` y seis subsecciones `###`, en este orden:

| Subsección | Contenido obligatorio | Satisface |
|---|---|---|
| `### Alcance` | Aplica a `SKILL.md`, agentes locales (`agents/*.agent.md` y `assets/agents/`) y plantillas y reglas de reportes. Objetivo: menos bytes sin cambiar conducta ni contratos. | AC-1 |
| `### Anclas que se conservan` | Definición: un ancla es un literal que lee un test, un gate, un eval o un consumidor. Tabla de las cuatro familias (Familia · Qué leen · Ejemplo · Lector) con los cuatro ejemplos de AC-4 como filas, más `contains`, `not_contains` y `output_contains` de los evals y la numeración de pasos a la que remiten otros skills y guías. Regla: se conserva aunque parezca redundante; el resto de su sección se compacta mientras el literal no cambie. Inventario: procedimiento de I-2. | AC-1, AC-4, Regla-1, Regla-2 |
| `### Qué se elimina` | Secciones que repiten el flujo («Qué hace este skill», «Arquitectura de delegación», `## Salida` que repite los pasos); diagramas de posicionamiento; trazabilidad histórica que no cambia la conducta (STORY-NNN, D-N, hashes de commit); filosofía genérica; la clave `triggers:`; ejemplos que repiten una regla ya dicha. Cada eliminación pasa antes por el inventario de anclas. | AC-1 |
| `### Cómo se reescribe` | Una instrucción por línea; tablas para parámetros, errores y transiciones de estado; el porqué solo cuando cambia la conducta. Párrafo de conciliación de D-03. | AC-1, AC-3 |
| `### Reportes ejecutivos` | Las cinco reglas de I-3. | AC-2 |
| `### Medición` | Procedimiento de I-4. | AC-1 |

### I-2 — Inventario de anclas en el design.md de cada historia // satisface: AC-1, Regla-1

- Fuentes a recorrer, por familia: `test/` (tests), `scripts/` (gates), `skills/<skill>/evals/evals.json` (evals) y `skills/`, `docs/guides/` y las plantillas de otros skills (consumidores).
- Comando de búsqueda: `git grep -nF '<literal>' -- test scripts skills docs/guides`, uno por literal candidato (encabezados, mensajes, marcadores y claves del archivo a compactar).
- Registro: sección `## Inventario de anclas` del design.md de la historia, con la tabla `| Ancla | Familia | Lector (archivo:línea) |`. Lo que no esté en la tabla puede reescribirse.

### I-3 — Reglas de reporte ejecutivo // satisface: AC-2

| # | Regla | Forma concreta |
|---|---|---|
| R-1 | Presupuesto de líneas declarado | Un comentario HTML de una línea, `<!-- Presupuesto: ≤ N líneas -->`, justo después del título de la plantilla (o del frontmatter si no tiene título). Compatible con G-02 (D-05). |
| R-2 | Remitir por ID | Citar `AC-N`, `T-NN`, `C-N`, `D-NN` o `TC-NN` en lugar de copiar texto de story.md, design.md o tasks.md. |
| R-3 | Detallar solo lo que falla | Hallazgos, bloqueos y criterios incumplidos con detalle; lo que pasa, en una línea de resumen (por ejemplo, «12/12 criterios cumplidos»). |
| R-4 | No pegar salida de comandos | Comando, exit code y una línea de resultado. |
| R-5 | Conservar lo que leen los consumidores | Secciones, claves de frontmatter y encabezados que leen otros skills; en los reportes de validación (`analyze.md`, `code-review-report.md`, `verify-report.md`), `## Veredicto` sigue siendo la primera sección tras el título, empezando por `**Veredicto:**`. |

### I-4 — Medición // satisface: AC-1

1. Comprobar finales de línea: `git ls-files --eol <archivo>` debe mostrar `i/lf w/lf`; con CRLF las cuentas no son comparables con la línea base.
2. Medir antes y después: `wc -c <archivo>` (bytes) y `wc -l <archivo>` (líneas).
3. Registrar la tabla antes/después/variación en el reporte de la historia; la meta de la épica es ≥ 30 % menos de bytes por SKILL.md.

### I-5 — Regla del guardrail (C-3) // satisface: AC-3, Regla-3

Viñeta en inglés, insertada después de la l. 81, con esta forma:

`- [ ] SKILL.md, local agents and report templates follow [lean writing](../guides/best-practices-for-skills.md#redaccion-lean-de-skills-agentes-y-reportes): anchors read by tests, gates, evals or consumers are kept verbatim; the criteria live in that guide, not here.`

Contrato: una sola viñeta, un enlace con ancla válida para `check-doc-links.js`, sin listas de anclas, de eliminaciones ni de reglas de reporte (Regla-3).

### I-6 — Remisión de C-2 // satisface: AC-1

La l. 111 conserva su texto y añade: «Para recortar texto sin romper anclas, ver [Redacción lean de skills, agentes y reportes](#redaccion-lean-de-skills-agentes-y-reportes).»

## Flujos clave

**Uso de la guía en una historia de compactación (STORY-224 a STORY-231):** design.md inventaría las anclas (I-2) → la implementación elimina y reescribe (C-1, «Qué se elimina» y «Cómo se reescribe») sin tocar los literales del inventario → mide con I-4 → `npm test` y `npm run verify:repository` confirman que ningún lector se rompió.

**Decisión ante texto redundante (AC-4):** ¿el literal aparece en el inventario? Sí → se conserva el literal y se compacta el resto de la sección. No → se elimina o reescribe.

## Decisions

### D-01 — Sección `##` propia antes de `## Modelo de delegación` // satisface: AC-1, AC-2

Las secciones `##` de la guía son de primer nivel temático; la redacción lean afecta a skills, agentes y reportes, no solo a Copilot o a Claude. Alternativas rechazadas: ampliar la l. 111 (queda enterrada en `#### Metadatos del skill` de Copilot); guía nueva en `docs/guides/` (la historia y CS-1 fijan este archivo); un `references/` de un skill (no lo leen los demás skills).

### D-02 — La regla del guardrail solo remite // satisface: AC-3, Regla-3

Una viñeta con enlace y la única idea que el revisor debe comprobar sin abrir la guía: las anclas se conservan literalmente. Alternativas rechazadas: copiar las reglas al guardrail (dos fuentes que divergen); no nombrar las anclas (la regla quedaría vacía para el revisor). Se redacta en inglés, como el resto del guardrail.

### D-03 — Conciliación con la regla del *porqué* en la guía, no en el guardrail // satisface: AC-3

La regla de la l. 81 combate las directivas sin razón (ALWAYS/NEVER apilados); la redacción lean combate la justificación que no cambia la conducta. La guía lo concilia así: se explica el porqué cuando sin él el agente podría elegir otra conducta (una excepción, un orden que importa, un riesgo); se elimina cuando solo repite la regla o cuenta su historia. La l. 81 no se edita (Non-Goal). Alternativas rechazadas: reescribir la l. 81 (cambia una regla existente); explicar la conciliación en el guardrail (duplica criterio, Regla-3).

### D-04 — Inventario manual con `git grep -nF` y tabla en design.md // satisface: AC-1, Regla-1

Reproducible con una herramienta que ya usa el repositorio y deja la evidencia donde la revisa `story-analyze`. Alternativas rechazadas: un script de detección de anclas (fuera de alcance, épica del CLI); inventariar en tasks.md (las tareas consumen el inventario, no lo deciden).

### D-05 — Forma única del presupuesto, número por historia // satisface: AC-2

La forma `<!-- Presupuesto: ≤ N líneas -->` tras el título es la única que no rompe G-02 en las plantillas de validación y es localizable con `grep -n 'Presupuesto:'`. El número lo fija cada historia, que conoce las medianas de su reporte. Alternativas rechazadas: una clave de frontmatter (los consumidores parsean el frontmatter; una clave nueva es contrato nuevo); fijar los números aquí (acopla esta historia a cinco plantillas que no modifica).

### D-06 — Medición con `git ls-files --eol` + `wc` // satisface: AC-1

`git ls-files --eol` informa el final de línea del índice y del árbol sin falsos positivos, y `wc -c`/`wc -l` son los comandos de la línea base de la épica. Alternativa rechazada: `grep -c $'\r'`, que da falsos positivos en Git Bash.

## Decisiones de complejidad justificada

Ninguna abstracción nueva: dos archivos Markdown y tres ediciones. La tabla de familias y la de reglas de reporte existen porque AC-1 y AC-2 enumeran varios elementos con el mismo esquema; en prosa serían más largas, contra la propia guía.

## Puntos de variación y degradación

- **Variación:** nuevas familias de anclas o nuevos reportes se añaden como filas de las tablas de I-1 e I-3, sin cambiar el guardrail (D-02).
- **Degradación:** si el ancla de C-3 se rompe por un cambio de encabezado, `check-doc-links.js` falla en `verify:repository`; si un SKILL.md no tiene design con inventario, la regla semántica queda como juicio humano del revisor.

## Contratos de verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | C-1 existe con sus seis subsecciones en orden | `grep -n '^## Redacción lean\|^### Alcance\|^### Anclas que se conservan\|^### Qué se elimina\|^### Cómo se reescribe\|^### Reportes ejecutivos\|^### Medición' docs/guides/best-practices-for-skills.md` | AC-1, AC-2 |
| V-2 | La tabla de anclas cubre las cuatro familias y los cuatro ejemplos de AC-4 | `grep -nF` de `## DoD aplicable`, `SDDF-FIXED-LAYOUT: v1`, `Entrega bloqueada: criterios incumplidos del DoD`, `Ciclo de corrección — ronda N`, `contains` y `output_contains` en la guía | AC-1, AC-4, Regla-1, Regla-2 |
| V-3 | Reescritura y medición nombradas | `grep -nF` de `una instrucción por línea`, `wc -c`, `wc -l` y `git ls-files --eol` en la guía | AC-1 |
| V-4 | Las cinco reglas de reporte | `grep -nF` de `Presupuesto:`, `## Veredicto`, `exit code` en la guía; lectura de R-1 a R-5 | AC-2 |
| V-5 | La regla remite sin duplicar | `grep -c 'best-practices-for-skills.md#redaccion-lean-de-skills-agentes-y-reportes' docs/guardrails/gr-skill-creation-checklist.md` = 1; la viñeta no contiene ninguno de los literales de V-2 salvo la palabra *anchors* | AC-3, Regla-3 |
| V-6 | Conciliación con la regla del porqué | Lectura del párrafo de D-03 en `### Cómo se reescribe` | AC-3 |
| V-7 | Gates verdes | `npm run verify:repository` y `npm test` con exit code 0 | AC-3 |
| V-8 | Codificación | Ambos archivos en LF, sin BOM ni U+FEFF (comprobación por bytes con Node) | NFR implícito |

## Risks / Trade-offs

- [La guía nombra literales de anclas que más tarde cambian] → los ejemplos citan archivo lector; si un lector cambia, la guía sigue siendo válida como ejemplo de criterio y `check-doc-links.js` no la rompe.
- [Texto de la guía que dispara un gate] → evitar frases de preflight automático (`verify-fixed-layout.js`) y las variantes L-1 a L-4 de `verify-validation-contract.js`; `APPROVED` solo en mayúsculas.
- [La propia sección es verbosa] → aplicar sus reglas: tablas e instrucciones de una línea, ≈ 70-90 líneas.
- [U+FEFF literal al escribir] → comprobar por bytes tras escribir (V-8).

## Open Questions

Ninguna.

## Autoevaluación (P9-P10)

- Omisiones: los cuatro AC y las tres reglas tienen componente, interfaz y contrato de verificación.
- Ambigüedad: la forma del presupuesto (D-05), la ubicación (D-01) y el texto de la regla (I-5) están fijados.
- Nombres: «redacción lean», «ancla», «inventario de anclas» y «reporte ejecutivo» se usan con un solo sentido en los tres componentes.
- Estructura: sin dependencias cíclicas; C-2 y C-3 dependen de C-1 solo por su ancla.

## Registro de Cambios (CR)

Sin CRs detectados.
