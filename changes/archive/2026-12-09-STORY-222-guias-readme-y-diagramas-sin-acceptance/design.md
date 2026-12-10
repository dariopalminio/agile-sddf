---
alwaysApply: false
type: design
id: STORY-222
slug: STORY-222-guias-readme-y-diagramas-sin-acceptance-design
title: "Design: Guías, README y diagramas sin ACCEPTANCE"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-222
created: 2026-12-08
updated: 2026-12-09
related:
  - STORY-222-guias-readme-y-diagramas-sin-acceptance
  - EPIC-033-retirar-estado-acceptance
---

<!-- Referencias -->
[[STORY-222-guias-readme-y-diagramas-sin-acceptance]] · [[EPIC-033-retirar-estado-acceptance]] · [[workflow-de-historia-sin-acceptance]] · [[workflows-sin-estados-buffer]] · [[desglose-por-costo-total-y-tipo-docs]]

## Context

ADR-0025 ([[workflow-de-historia-sin-acceptance]], `ACCEPTED`, reemplaza a ADR-0022) retira el estado `ACCEPTANCE` y el skill `story-acceptance`: una historia en `VERIFY/DONE` pasa a `DELIVER` con `/story-delivery`, el rework tiene dos gates (`story-code-review` y `story-verify`) y `fix-directives.md` dos escritores, y la aceptación del PO, si el equipo la exige, es un criterio de `docs/guardrails/dod-story-deliver.md`. Esta historia alinea las guías, los diagramas, la arquitectura, el README raíz, los documentos de producto y las plantillas de historia con ese ADR, y comprueba los greps de cierre (CS-6) y el contrato de evals y gates (CS-7) de EPIC-033. Es `kind: docs` (ADR-0024): sin `testcases.md`, cada tarea declara su comando de verificación.

Estado verificado en el filesystem (2026-12-08):

- `git grep -nE "ACCEPTANCE|story-acceptance|acceptance-report|dod-story-acceptance"` y la búsqueda sin distinguir mayúsculas de `acceptance` sobre los 14 archivos de cambio devuelven 37 líneas, listadas en «Esquema de datos». `sddf-architecture.md` (l. 96, `acceptance` en minúscula) y el README raíz (l. 199-200, nodo `Acceptance`; l. 208, «aceptación») no salen con el patrón de CS-6, pero describen el pipeline viejo.
- Los 14 archivos usan LF, sin BOM ni U+FEFF. Solo `stakeholders.md` y `objectives.md` tienen `updated:` en el frontmatter; las dos plantillas de historia tienen un `updated:` que es un placeholder (`<YYYY-MM-DD>`) y no se toca.
- `docs/templates/story-template.md` y `skills/story-creation/assets/story-template.md` son idénticos byte a byte; `test/memory-system.test.js` (l. 476-477) lo exige.
- ADR-0022 está `SUPERSEDED` con `superseded-by: ADR-0025`. El wikilink `[[workflow-de-historia-sin-acceptance]]` resuelve en `docs/index.md` (l. 528).
- STORY-218 a STORY-221 están en `PLAN/DONE`, sin implementar. Hoy el grep de CS-6 devuelve 73 archivos; los que no son de esta historia ni registros permitidos pertenecen a STORY-218 (dominio, requisitos, `state-machine.md`), STORY-219 (skills de entrega y verify, política y script de validación, `fix-directives-template.md`, `epic-validate`), STORY-220 (DoD, `sddf.config.yaml`, `sddf-init`, `sddf-constitution`, `memory-system`) y STORY-221 (`story-implement*`, `skill-preflight`).
- `docs/index.md` l. 42 lista `[[dod-story-acceptance]]`; desaparece al regenerar el índice tras el borrado del guardrail de STORY-220. La regeneración es `node skills/memory-system/scripts/memory-system.js index --root docs`.
- `docs/guides/process-for-bug-fixing.md` l. 28 tiene un paso «Acceptance» de un proceso de bugs conceptual: no nombra el skill ni el estado de historia, no sale en el grep de CS-6 y no figura en los archivos de cambio (D-01).

## Goals / Non-Goals

**Goals:**

- Los 14 archivos de cambio describen el pipeline `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`, sin estado `ACCEPTANCE`, sin skill `story-acceptance` y sin `acceptance-report.md` (AC-1).
- Ningún diagrama (los dos `.mermaid` y el diagrama Mermaid y los ASCII de los Markdown) tiene un nodo o una transición de aceptación; `VERIFY` aprobado lleva a `story-delivery` o al fin del flujo de QA (AC-1).
- El rework se describe con dos gates y dos escritores de `fix-directives.md` (AC-1).
- El grep de cierre CS-6 solo devuelve registros permitidos cuando STORY-218 a STORY-221 estén implementadas (AC-2), sin reescribir ADR aceptados, el CHANGELOG ni historias archivadas (AC-3, Regla-1).
- Se comprueba CS-7 (evals con los estados nuevos, evals de `story-delivery` y `skill-preflight`, `npm test` y `npm run verify:repository` verdes) (AC-4, Regla-2).

**Non-Goals:**

- Reescribir registros históricos: ADR aceptados, `CHANGELOG.md` publicado, historias archivadas y sus `acceptance-report.md` (Regla-1).
- La máquina de estados, los dominios y los requisitos (STORY-218), los skills, evals, plantilla central de `fix-directives.md` y política de validación (STORY-219), el DoD (STORY-220) y los ejecutores y `skill-preflight` (STORY-221).
- Corregir evals o tests de otras historias: AC-4 los verifica; un fallo atribuible a otra historia se registra en `implement-report.md`, no se corrige aquí (D-09).
- `docs/guides/process-for-bug-fixing.md`, `docs/index.md` a mano y las instalaciones locales `.claude/skills/` y `.github/skills/`.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Guía del pipeline de implementación de historia | modificar | `docs/guides/process-for-story-implement.md` | AC-1 |
| C-2 | Guía de comandos y pipeline | modificar | `docs/guides/sddf-commands-pipeline.md` | AC-1 |
| C-3 | Guía de specs y workflows | modificar | `docs/guides/specs-and-workflows.md` | AC-1 |
| C-4 | Diagrama de relaciones de skills del flujo de historia | modificar | `docs/architecture/diagrams/flowchart-skill-story-flow-relationships.mermaid` | AC-1 |
| C-5 | Diagrama de ejecución y QA | modificar | `docs/architecture/diagrams/flowchart-story-excecution-qa.mermaid` | AC-1 |
| C-6 | Correspondencia SDLC ↔ SDDF | modificar | `docs/architecture/sdcl-sddf.md` | AC-1 |
| C-7 | Arquitectura SDDF (flujo canónico) | modificar | `docs/architecture/sddf-architecture.md` | AC-1 |
| C-8 | Arquitectura del sistema de memoria (§10.7) | modificar | `docs/architecture/memory-system.md` | AC-1 |
| C-9 | README raíz | modificar | `README.md` | AC-1 |
| C-10 | Stakeholders (US-003) | modificar | `docs/product/discovery/stakeholders.md` | AC-1 |
| C-11 | Objetivos (OBJ-5) | modificar | `docs/product/objectives.md` | AC-1 |
| C-12 | README de plantillas | modificar | `docs/templates/README.md` | AC-1 |
| C-13 | Plantilla de historia | modificar | `docs/templates/story-template.md` | AC-1 |
| C-14 | Semilla de la plantilla de historia | modificar (idéntica a C-13) | `skills/story-creation/assets/story-template.md` | AC-1 |
| C-15 | Índice de documentación | regenerar solo si queda la entrada de un archivo borrado (D-08) | `docs/index.md` | AC-2 |

Componentes reutilizados sin cambios: `scripts/check-doc-links.js` (enlaces), `scripts/verify-repository.js` (gate), `skills/memory-system/scripts/memory-system.js index` (C-15) y el test de identidad de plantillas de `test/memory-system.test.js`.

## Interfaces

Contratos textuales que cada componente cumple tras el cambio. «Fuente vigente» = `ADR-0025, [[workflow-de-historia-sin-acceptance]]` en Markdown con wikilinks, y `[ADR-0025](<ruta relativa>/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md)` donde el archivo usa enlaces Markdown (C-9, C-12) (D-02).

| Interfaz | Contrato | Satisface |
|---|---|---|
| Pipeline literal | `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED` en C-1 (bloque inicial) y C-9 (l. 212); con `-->` en C-3 (happy path) | AC-1 |
| Rework de dos gates | «`story-code-review` y `story-verify`» como únicos escritores de `fix-directives.md` y únicos gates que devuelven a `IMPLEMENT/TODO` (C-2 nota de l. 268, C-9 l. 212, C-12) | AC-1 |
| Nota de aceptación del PO | `La aceptación del Product Owner, si el equipo la exige, es un criterio de `docs/guardrails/dod-story-deliver.md` (ADR-0025).` En C-1 (paso Deliver), C-3 (viñeta `DELIVER`) y C-6 (fila V&V), adaptada a la sintaxis de cada archivo | AC-1 |
| Nodo de entrega en C-4 | `dec_verify -->|"APPROVED → VERIFY/DONE"| story-delivery`; subgrafo `QUALITY` con comentario `%% FASE: QUALITY (VERIFY)`; sin nodos `story-acceptance` ni `dec_acceptance` | AC-1 |
| Fin de QA en C-5 | `I -->|APPROVED| L(END)`; sin nodos `J` ni `K` | AC-1 |
| Etapas del DoD (C-8, C-9) | `dod-story-{specify,plan,implement,code-review,verify}.md` más `dod-story-deliver.md`; orden `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY` | AC-1 |
| Comentario `status:` de C-13 y C-14 | la lista de transiciones termina en `story-code-review, story-verify (transiciones)`; el resto de la línea igual; C-13 y C-14 idénticos byte a byte | AC-1 |
| `updated:` | fecha de implementación solo en C-10 y C-11, que ya tienen el campo real; no se añade donde no existe ni se toca el placeholder de C-13/C-14 | trazabilidad |

## Esquema de datos // satisface: AC-1

Cambio exacto por archivo (líneas del 2026-12-08):

| Archivo | Líneas | Cambio |
|---|---|---|
| C-1 | 22 | pipeline literal sin `ACCEPTANCE →` |
| C-1 | 40 | `([[workflows-sin-estados-buffer]], ADR-0022)` → fuente vigente |
| C-1 | 61-69 | se borra el paso **6. Acceptance** completo; **7. Deliver** pasa a **6. Deliver** y **8. Complete** a **7. Complete**; en el paso Deliver se añade, como viñeta `*   *Aceptación del PO:*`, la nota de aceptación del PO |
| C-1 | 57 | en `APPROVED: VERIFY/DONE` se añade `; sigue `/story-delivery`` |
| C-2 | 138 | se borra la fila `acceptance` de la tabla del DoD por etapa |
| C-2 | 252 | `… → story-verify → APPROVED → story-acceptance → APPROVED` → `… → story-verify → APPROVED → story-delivery (confirmación humana)` |
| C-2 | 256 | se borra la línea `story-acceptance ─ NEEDS-CHANGES → …` |
| C-2 | 266 | se borra la fila `story-acceptance` → `NEEDS-CHANGES` |
| C-2 | 268 | «lo crean o sobrescriben `story-code-review` y `story-verify` en `NEEDS-CHANGES`»; cita final `([[workflow-de-historia-sin-acceptance]], ADR-0025, que reemplaza a ADR-0022)` |
| C-3 | 50 | happy path sin `ACCEPTANCE -->` |
| C-3 | 54-59 | rejected path redibujado con dos gates (ver «Flujos clave») |
| C-3 | 62 | cita de la cola de listos → fuente vigente |
| C-3 | 66 | se borra la viñeta `ACCEPTANCE`; la viñeta `DELIVER` suma la nota de aceptación del PO |
| C-4 | 54-78 | subgrafo `QUALITY` sin `story-acceptance` ni `dec_acceptance`; `story-delivery` recibe la arista de `dec_verify` (Interfaces) |
| C-5 | 11-15 | `I -->|APPROVED| L(END)`; se borran `J`, `K` y sus aristas |
| C-6 | 21 | fila `Verification & Validation` → `VERIFY` con el texto de D-05 |
| C-6 | 25 | cita de la cola de listos → fuente vigente |
| C-7 | 96 | `code-review → verify → acceptance → integrate` → `code-review → verify → integrate` |
| C-8 | 480, 482 | etapas del DoD sin `acceptance` y orden hasta `VERIFY` (Interfaces) |
| C-9 | 136 | `/story-code-review → /story-verify` |
| C-9 | 149 | fila `Verificar` · `/story-verify` · `verify-report.md`. |
| C-9 | 199-200 | `Verify --> Deliver[Deliver]`; se borra el nodo `Acceptance` |
| C-9 | 208 | «Historia, diseño, tareas, tests, reportes y entrega.» |
| C-9 | 212 | pipeline literal, fuente vigente en enlace Markdown y «un `NEEDS-CHANGES` de `story-code-review` o `story-verify`» |
| C-9 | 214 | lista de gates sin `story-acceptance` («`story-code-review` y `story-verify`») |
| C-9 | 264 | comentario `# DoD por etapa (specify … verify) y de entrega (deliver)` |
| C-9 | 279 | se borra `acceptance-report.md` del árbol; `verify-report.md` pasa a `└──` |
| C-10 | 29-30 | «… antes de entrar a planning, y la confirmación final de `/story-delivery` para la validación humana final.» + `updated` |
| C-11 | 57 | gates `story-analyze`, `story-code-review`, `story-verify`, `epic-analyze`, `epic-validate` + `updated` |
| C-12 | 20-26 | escritores `story-code-review` y `story-verify`; fuente vigente en enlace Markdown; `based-on`: `code-review-report.md` o `verify-report.md`; «Cada uno de esos dos skills»; «las dos semillas» |
| C-13, C-14 | 8 | `, story-acceptance` se quita de la lista de transiciones |

## Flujos clave

**Pipeline (C-1, C-3, C-9):** `VERIFY` aprobado deja `VERIFY/DONE`; `/story-delivery` evalúa `dod-story-deliver.md` y pide confirmación humana; `DELIVER/DONE`; `/story-complete` archiva con `COMPLETED/DONE`.

**Rejected path de C-3** (bloque de texto, reemplaza l. 54-59):

```text
PLAN --> IMPLEMENT --> CODE-REVIEW --> VERIFY --> DELIVER --> COMPLETED
             ▲              │             │
             │              ▼             ▼
             └─ NEEDS-CHANGES → IMPLEMENT/TODO
```

**Diagrama C-4 (subgrafos QUALITY y DELIVER):** `dec_impl -->|APPROVED| story-verify`; `story-verify --> dec_verify`; `dec_verify -->|BLOCKED| story-verify`; `dec_verify -->|"NEEDS-CHANGES → IMPLEMENT/TODO"| story-implement`; en `DELIVER`, `dec_verify -->|"APPROVED → VERIFY/DONE"| story-delivery`; `story-delivery --> story-complete --> END`.

**Cierre (AC-2, AC-4):** con STORY-218 a STORY-221 implementadas → regenerar el índice si aún lista un archivo borrado (D-08) → grep CS-6 y clasificación de cada línea contra la lista permitida → comprobación de los evals de CS-7 → `npm test` y `npm run verify:repository`.

## Decisions

### D-01 — Alcance cerrado a los 14 archivos de la historia // satisface: AC-1, AC-3

- **Elegida:** modificar solo los archivos que lista la historia, corrigiendo en ellos también las menciones en minúscula (`acceptance` en C-7 y C-8, nodo `Acceptance` y «aceptación» en C-9), porque AC-1 pide que *muestren* el pipeline nuevo, no solo que el grep salga limpio.
- **Rechazadas:** (a) limitarse a las líneas del grep de CS-6: dejaría el nodo `Acceptance` del README y el `acceptance` de `sddf-architecture.md`. (b) Incluir `process-for-bug-fixing.md`: su paso «Acceptance» es de un proceso de bugs sin skill, no del estado de historia, y no sale en el grep de cierre (CR-001).

### D-02 — ADR-0025 como fuente vigente // satisface: AC-1, Regla-1

- **Elegida:** en los archivos de cambio, toda cita de ADR-0022 como fuente vigente del workflow, del rework o de la cola de listos pasa a ADR-0025 (C-1 l. 40, C-2 l. 268, C-3 l. 62, C-6 l. 25, C-9 l. 212, C-12 l. 21), con la misma convención que STORY-218 (D-02 de su diseño).
- **Rechazadas:** (a) mantener ADR-0022: está `SUPERSEDED` y deja de ser vinculante. (b) Citar ambos: dos fuentes aparentes para la misma regla.

### D-03 — Pasos de C-1 renumerados // satisface: AC-1

- **Elegida:** borrar el paso 6 y renumerar Deliver (6) y Complete (7). Las remisiones internas «paso 3» y «paso 4» no cambian.
- **Rechazadas:** (a) dejar un paso 6 «retirado»: la guía es para aprender el flujo vigente, no su historia (ADR-0025 la conserva). (b) Fusionar la aceptación en Verify: contradice ADR-0025, que la mueve al DoD de entrega.

### D-04 — Dónde cae `VERIFY` aprobado en cada diagrama // satisface: AC-1

- **Elegida:** en C-4, la arista `APPROVED → VERIFY/DONE` va a `story-delivery` (el diagrama ya tiene la fase DELIVER). En C-5, que solo cubre ejecución y QA, la arista `APPROVED` va a `END`, como ya hacía tras aceptación.
- **Rechazadas:** (a) añadir `story-delivery` a C-5: amplía un diagrama de QA con una fase que no es suya. (b) Etiquetar la arista de C-4 solo `APPROVED`: oculta el estado que `/story-delivery` exige como precondición.

### D-05 — Fila V&V de `sdcl-sddf.md` // satisface: AC-1

- **Elegida:** `| Verification & Validation | `VERIFY` | Una sola etapa: `story-verify` comprueba los criterios de aceptación con pruebas o con una sesión manual guiada. La aceptación del Product Owner, si el equipo la exige, es un criterio del DoD de `DELIVER` (ADR-0025). |`
- **Rechazadas:** (a) `VERIFY + DELIVER`: mezcla la fase Deploy, que ya tiene su fila. (b) Borrar la fila: el lector del SDLC clásico perdería la correspondencia de V&V.

### D-06 — Nota de aceptación del PO, sin duplicar la explicación // satisface: AC-1

- **Elegida:** una frase en C-1, C-3 y C-6 que remite a `dod-story-deliver.md` y a ADR-0025. La explicación completa (cómo escribir el criterio y por qué no comentarlo dentro del DoD) vive en `docs/guardrails/README.md` y el README de `story-delivery` (STORY-220).
- **Rechazadas:** (a) ninguna nota: el practitioner que buscaba la aceptación no sabría dónde quedó. (b) Copiar el ejemplo de criterio: tercera copia que mantener.

### D-07 — Plantillas de historia // satisface: AC-1

- **Elegida:** quitar `, story-acceptance` del comentario de `status:` en C-13 y copiar C-13 sobre C-14 para conservar la identidad byte a byte que exige `test/memory-system.test.js`.
- **Rechazadas:** (a) añadir `story-delivery` y `story-complete` a la lista: es una corrección aparte, ajena a `ACCEPTANCE` (CR-002). (b) Editar cada archivo por separado: riesgo de divergencia.

### D-08 — `docs/index.md` solo por regeneración // satisface: AC-2, Regla-2

- **Elegida:** no editar `docs/index.md` a mano. Si al cerrar, con STORY-220 implementada, aún lista `[[dod-story-acceptance]]`, se regenera con `node skills/memory-system/scripts/memory-system.js index --root docs`; las entradas de historias archivadas y de FR-045 son registros permitidos.
- **Rechazadas:** (a) borrar la línea a mano: el índice es salida del script. (b) Regenerarlo siempre: no hay cambio que lo exija si STORY-220 ya lo regeneró.

### D-09 — AC-2 y AC-4 como verificación de cierre de la épica // satisface: AC-2, AC-4, Regla-2

- **Elegida:** las tareas de cierre son de solo lectura sobre lo que no es de esta historia: ejecutan el grep de CS-6, clasifican cada línea contra la lista permitida y comprueban los evals de CS-7; un residuo o fallo atribuible a otra historia se anota en `implement-report.md` con su historia dueña y la tarea queda abierta. La historia se implementa al final de la épica (nota de dependencia).
- **Lista permitida de CS-6:** `docs/decisions/ADR-*.md` (ADR históricos y ADR-0025), líneas de `docs/index.md` que apuntan a `changes/archive/` o a `decisions/`, el aviso de `skills/skill-preflight/` y las entradas de `evals.json` cuyo caso es un rechazo o el legado de `ACCEPTANCE`. Además (CR-003): los avisos de legado en cita (`> …`) de `docs/` que remiten a ADR-0025, el requisito deprecado `docs/requirements/functional/FR-045-*.md` (nota de deprecación y cuerpo histórico), la precondición de `skills/story-delivery/SKILL.md` que rechaza «el valor retirado `ACCEPTANCE/DONE`» y las líneas de `docs/index.md` que apuntan a los work items activos de EPIC-033 (`../changes/EPIC-033-…` y `../changes/STORY-217-…` a `STORY-222-…`), que pasan a `changes/archive/` al archivarlos.
- **Rechazadas:** (a) corregir aquí el residuo de otra historia: rompe el alcance de cada historia y la trazabilidad. (b) Marcar AC-2 cumplido sin todas las historias implementadas: el escenario lo condiciona a ello.

### D-10 — Desfase temporal con los skills // satisface: Regla-1

- **Elegida:** si esta historia se implementa antes que STORY-219/220, la documentación describe el flujo nuevo mientras el skill aún existe; se acepta, porque la épica se libera entera en 7.0.0 y AC-2 se cierra al final.
- **Rechazadas:** bloquear la implementación hasta las otras historias: la parte de AC-1 no depende de ellas.

## Decisiones de complejidad justificada

- Ningún script ni test nuevo: los greps de cada tarea y el gate existente (`check-doc-links`, `test/memory-system.test.js`) bastan para un cambio solo de Markdown y Mermaid.
- El rejected path de C-3 se redibuja en lugar de borrarse, porque es el único diagrama ASCII del rework en las guías.

## Contratos de verificación

| # | Criterio | Método de verificación | Origen |
|---|---|---|---|
| V-1 | Ningún archivo de cambio nombra el estado, el skill, el reporte ni el DoD retirados | `git grep -niE "ACCEPTANCE\|story-acceptance\|acceptance-report\|dod-story-acceptance" -- <C-1..C-14>` sin líneas salvo «criterios de aceptación» | AC-1 |
| V-2 | El pipeline literal aparece en C-1, C-9 y (con `-->`) C-3 | `grep -F` por archivo | AC-1 |
| V-3 | Ningún diagrama tiene nodo ni arista de aceptación; C-4 tiene `dec_verify` → `story-delivery` | `grep -niE "acceptance" docs/architecture/diagrams/*.mermaid` vacío y `grep -F "story-delivery"` en C-4 | AC-1 |
| V-4 | Rework con dos escritores en C-2 y C-12 | `grep -F "story-code-review\` y \`story-verify\`"` | AC-1 |
| V-5 | Sin cita de ADR-0022 como fuente en los archivos de cambio | `git grep -n "ADR-0022\|workflows-sin-estados-buffer" -- <C-1..C-14>` → la única línea es «que reemplaza a ADR-0022» de C-2 | AC-1, D-02 |
| V-6 | C-13 y C-14 idénticos | `cmp` | AC-1, D-07 |
| V-7 | Registros históricos intactos | `git diff --name-only` no lista `docs/decisions/`, `CHANGELOG.md` ni `changes/archive/` | AC-3, Regla-1 |
| V-8 | Grep de cierre CS-6 solo devuelve la lista permitida de D-09, ampliada por CR-003 | `git grep -nE "story-acceptance\|ACCEPTANCE/\|dod-story-acceptance\|acceptance-report" -- skills scripts test docs README.md sddf.config.yaml` filtrado por la lista (filtro de T020) → 0 líneas | AC-2, AC-3 |
| V-9 | CS-7: evals de `story-delivery` con `VERIFY/DONE` y rechazo de `ACCEPTANCE/DONE`; evals de `skill-preflight` con el legado `ACCEPTANCE` | `grep` sobre `skills/story-delivery/evals/evals.json` y `skills/skill-preflight/evals/evals.json` | AC-4 |
| V-10 | Gate verde | `npm test` y `npm run verify:repository`, salida 0 | AC-1, AC-4, Regla-2 |
| V-11 | Archivos tocados sin BOM, U+FEFF ni CR | comprobación por bytes con Node | memoria del proyecto |

## Risks / Trade-offs

- [AC-2 y AC-4 dependen de STORY-218 a STORY-221] → la historia se implementa al final; si no, las tareas de cierre quedan abiertas con el residuo anotado (D-09).
- [El README de plantillas describe dos semillas mientras `fix-directives-template.test.js` aún comprueba tres] → desfase hasta STORY-219 (D-10).
- [Mermaid mal formado tras borrar nodos] → las aristas se reescriben completas (Flujos clave); revisión visual en la vista previa del editor durante la verificación.
- [Divergencia entre C-13 y C-14] → copia byte a byte y `cmp` (V-6); el test de `memory-system` lo vuelve a comprobar.
- [U+FEFF o CR introducidos al editar] → V-11.

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → C-1 a C-14, D-01 a D-07, D-10, V-1 a V-6, V-10. AC-2 → C-15, D-08, D-09, V-8. AC-3 → Non-Goals, D-01, V-7. AC-4 → D-09, V-9, V-10. Regla-1 → V-7, D-10. Regla-2 → V-10.
- **Ambigüedad:** «muestran el pipeline nuevo» se concreta por archivo y línea en el esquema de datos; «registros permitidos» en la lista de D-09.
- **Nombres:** «gate», «rework», «confirmación final», «fuente vigente» y «aceptación del PO» se usan como en ADR-0025 y en el diseño de STORY-218.
- **Estructura:** sin ciclos; cada componente es un documento con una sola razón de cambio; los textos compartidos viven en «Interfaces».

## Registro de Cambios (CR)

### CR-001

- **Tipo:** dependencia
- **Descripción:** `docs/guides/process-for-bug-fixing.md` (l. 28-31) describe un paso «Acceptance» del proceso de bugs, con aceptación del PO. No nombra el skill ni el estado de historia y no figura en los archivos de cambio de ninguna historia de EPIC-033.
- **Documento afectado:** design.md (D-01).
- **Acción requerida:** ninguna en esta historia. Propuesta aparte: alinear el proceso de bugs con ADR-0025 cuando se formalice.

### CR-002

- **Tipo:** dependencia
- **Descripción:** el comentario `status:` de la plantilla de historia no nombra a `story-delivery` ni a `story-complete`, que también escriben `status`.
- **Documento afectado:** design.md (D-07).
- **Acción requerida:** ninguna en esta historia (fuera del alcance de `ACCEPTANCE`). Propuesta aparte.

### CR-003

- **Tipo:** corrección de diseño
- **Descripción:** con STORY-218 a STORY-221 implementadas, el grep de CS-6 devolvió 12 líneas fuera de la lista permitida de D-09 (sección «Residuo CS-6» de `implement-report.md`). Ninguna presenta `ACCEPTANCE` como parte del pipeline vigente. Son registros que las historias dueñas escribieron a propósito y que su code review aprobó: dos avisos de legado (`state-machine.md`, `domain-story-lifecycle.md`), el requisito deprecado FR-045, la precondición de rechazo de `story-delivery` y tres entradas de `docs/index.md` de work items activos de EPIC-033. La lista de D-09 no contemplaba esas clases, y las entradas del índice solo quedarían permitidas tras archivar la épica, que exige cerrar antes esta historia. El humano decidió dar el residuo por conocido. El code review de la ronda 1 (`fix-directives.md`) pidió llevar esa decisión a la especificación, porque `/story-verify` vuelve a ejecutar el comando de T020.
- **Documento afectado:** story.md (AC-2, AC-3, Regla-1), design.md (D-09, V-8) y tasks.md (filtro de T020).
- **Acción requerida:** ampliar la lista permitida con esas cuatro clases. Con la lista ampliada, el comando de T020 devuelve 0.
