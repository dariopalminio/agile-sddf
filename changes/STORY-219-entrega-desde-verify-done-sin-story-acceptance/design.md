---
alwaysApply: false
type: design
id: STORY-219
slug: STORY-219-entrega-desde-verify-done-sin-story-acceptance-design
title: "Design: Entrega desde VERIFY/DONE sin story-acceptance"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-219
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
  - EPIC-033-retirar-estado-acceptance
---

<!-- Referencias -->
[[STORY-219-entrega-desde-verify-done-sin-story-acceptance]] · [[EPIC-033-retirar-estado-acceptance]] · [[workflow-de-historia-sin-acceptance]] · [[guia-de-revision-review-md]] · [[desglose-por-costo-total-y-tipo-docs]]

## Context

ADR-0025 ([[workflow-de-historia-sin-acceptance]], `ACCEPTED`, reemplaza a ADR-0022) retira el estado `ACCEPTANCE` y el skill `story-acceptance` sin reemplazo. Fija que `/story-delivery` acepta `VERIFY/DONE` como única precondición de estado, que `--force` omite, y que rechaza `ACCEPTANCE/DONE` sin alias. Fija también que `story-verify` con `APPROVED` sugiere `/story-delivery`, que el rework tiene dos gates y que `fix-directives.md` tiene dos escritores. Por último, la mitigación de ADR-0021 pasa a la confirmación final de `/story-delivery`, que **no** lee `code-review-report.md`. Esta historia aplica ese ADR a los skills, la plantilla común, la política de validación, el verificador y sus pruebas. Es `kind: feat`: se planifica con `--only-tasks` (sin `testcases.md`) y su evidencia son las pruebas `node --test`, el gate `verify:repository` y los casos de los `evals.json`.

Estado verificado en el filesystem (2026-12-08):

- STORY-217 está en `CODE-REVIEW/DONE`, no en `COMPLETED` como pide la nota de dependencia. ADR-0025 ya está `ACCEPTED` en `docs/decisions/`, y STORY-218 se planificó en la misma situación.
- `skills/story-acceptance/` contiene `README.md`, `SKILL.md`, `assets/acceptance-report-template.md`, `assets/fix-directives-template.md`, `evals/evals.json` y `examples/example-{approved,partial,rejected}/`. `package.json › files` publica `skills/` entero, así que no hay entrada propia que retirar.
- `skills/story-delivery/SKILL.md` nombra `ACCEPTANCE/DONE` en 13 líneas: descripción, objetivo («historia aceptada»), posicionamiento, `--force`, Restricciones, Paso 1d (precondición, aviso de `--force`, bloqueo y tabla de gates), Paso 2, 5a, 5b, Paso 7 y la tabla de Salida. El mensaje de bloqueo sugiere `/story-acceptance`. El resultado de la entrega dice `→ Siguiente paso: /story-complete {story_id} (STORY-160); mientras no exista, el cierre a COMPLETED es manual.`, aunque `story-complete` ya existe.
- `skills/story-delivery/evals/evals.json` (16 casos): TC-001 y TC-003 a TC-010 y TC-016 usan `ACCEPTANCE/DONE` como estado válido; TC-002 y TC-011 a TC-015 usan `VERIFY/DONE` como estado **inválido**.
- `skills/story-verify/SKILL.md`: la descripción dice «antes de ACCEPTANCE». Con `APPROVED`, el resumen 7b no sugiere ningún paso siguiente. La regla de ronda (6h.1, l. 597) y la Salida (l. 723) citan ADR-0022 y tres gates. Sus estados de entrada son `CODE-REVIEW/DONE`, `IMPLEMENT/DONE` y `VERIFY/BLOCKED` (l. 102), así que una historia en `ACCEPTANCE` no puede volver a `/story-verify`.
- `skills/story-code-review/SKILL.md`: la advertencia 2d.2 (l. 332) termina en «revísalo en /story-acceptance», la l. 340 remite la decisión a `/story-acceptance` y la regla de ronda (l. 705, 713) y la tabla de artefactos (l. 968) nombran tres gates y ADR-0022. El caso TC-029 de sus evals cubre la advertencia, pero no comprueba a qué skill remite.
- La plantilla común `docs/templates/fix-directives-template.md` y sus semillas en `story-code-review`, `story-verify` y `story-acceptance` son idénticas byte a byte. Nombran tres escritores en 12 líneas, citan ADR-0022 en dos y el paso 5 del ciclo sugiere `/story-acceptance`.
- `skills/story-complete/SKILL.md:37` lista `story-acceptance → validación humana final` en el posicionamiento. TC-003 de sus evals rechaza una historia en `ACCEPTANCE/DONE` y sugiere `/story-delivery`, que desde esta historia también la rechaza.
- `skills/story-testcases/SKILL.md:70` dice «preserva historial en `acceptance-report.md`», un error de copia: la idempotencia real es la pregunta del Paso 1d o `--force`.
- `skills/epic-validate`: en `--mode manual`, la evidencia de un `SMOKE-N` es primero el `acceptance-report.md` de una dueña y después su `verify-report.md` (SKILL.md l. 47 y 229, `references/story-sources.md` §6.5). La sugerencia ante `sin evidencia` remite a `/story-acceptance` (l. 315). Los evals TC-001, TC-004, TC-007, TC-018 y TC-043 usan `acceptance-report.md` como fixture o fuente esperada.
- `docs/policies/validation-contract-policy.md` (v1.3.0) incluye `PENDING` en §2, la mención de `story-acceptance`/`PENDING` en G-05 y el campo `session-status` en G-04. También incluye la fila de §4 con la columna «Valores sin rama», que solo existe por `PENDING`, cuatro filas en §5 y el ejemplo §7.6.
- `scripts/verify-validation-contract.js` tiene `REPORT_TEMPLATES['story-acceptance']`. Exige que cada skill de §4 tenga entrada y `SKILL.md`, y al revés. `test/verify-validation-contract.test.js` tiene la misma entrada en `REPORTS`.
- `test/fix-directives-template.test.js` declara `GATES` con tres skills y `REPORTS` con `acceptance-report.md`.
- **Simulación del borrado** (copia del árbol de `HEAD` en el scratchpad, sin tocar el repositorio): al borrar `skills/story-acceptance/`, `npm test` falla en dos pruebas: la semilla de `story-acceptance` (`test/fix-directives-template.test.js`) y **E2E-002 de `test/dod-story.test.js`**, que lee `skills/story-acceptance/SKILL.md`. Ese archivo es de STORY-220. Tras quitar la entrada en esos dos tests, en el verificador, en su test y en la fila de §4, `npm run verify:repository` pasa entero: enlaces, inventario de evals, contrato de validación (7 templates) y smoke del tarball. La excepción L-4 de STORY-143 no se ve afectada, porque sus coincidencias están en las secciones DELIVER/RELEASE de los fixtures DoD.
- Fuera de alcance por su historia: `story-implement` y `story-implement-tasks`, que reconocen `acceptance-report.md` como origen de rework (STORY-221); `skill-preflight`, `epic-analyze` y `epic-refine` (STORY-221); la etapa `acceptance` del DoD, `sddf-constitution`, `sddf-init`, `memory-system`, `sddf.config.yaml` y `skills/story-delivery/README.md` (STORY-220); y `docs/templates/README.md`, los diagramas y el README raíz (STORY-222).

## Goals / Non-Goals

**Goals:**

- `/story-delivery` entrega desde `VERIFY/DONE` como única precondición, que `--force` omite, y rechaza `ACCEPTANCE/DONE` sin alias y sin cambiar `story.md`. // satisface: AC-1, AC-2, AC-7, Regla-1, Regla-2
- `/story-verify` con `APPROVED` sugiere `/story-delivery STORY-NNN` y nunca `/story-acceptance`. // satisface: AC-3, AC-7
- Borrar `skills/story-acceptance/` y dejar la plantilla común y sus dos semillas con dos escritores, la política sin la fila del skill ni `PENDING`, y el verificador y sus pruebas alineados. // satisface: AC-4, CNF-1, CNF-2
- `epic-validate --mode manual` toma la evidencia de sus smoke tests solo de `verify-report.md`. // satisface: AC-5
- La advertencia de `story-code-review` sobre una historia que modifica sus reglas de revisión remite la decisión a `/story-delivery`. // satisface: AC-6, Regla-4
- Los `evals.json` de los skills modificados usan los estados nuevos. // satisface: Regla-3
- Que el grep de CNF-3 solo devuelva casos de rechazo de los evals y menciones de los archivos de STORY-220, STORY-221 y STORY-222. // satisface: CNF-3

**Non-Goals:**

- Un mecanismo nuevo de aceptación (skill, estado, substatus o reporte) ni unir `story-delivery` con `story-complete` (Non-Goals de la historia).
- Que `/story-delivery` lea `code-review-report.md` o repita la advertencia (ADR-0025, alternativa rechazada; CR-001).
- La etapa `acceptance` del DoD y `skills/story-delivery/README.md` (STORY-220); los ejecutores, `skill-preflight`, `epic-analyze` y `epic-refine` (STORY-221); guías, diagramas, plantillas de historia y `docs/templates/README.md` (STORY-222).
- `CHANGELOG.md` y la versión: los escribe `/epic-ship` con la entrega conjunta de STORY-219 y STORY-220.
- Reinstalar `.claude/skills/` y `.github/skills/`: son instalaciones ignoradas por git y se regeneran al cerrar la épica.
- Los reportes y `story.md` archivados que nombran `ACCEPTANCE`: son registro histórico.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Skill `story-acceptance` | eliminar (directorio entero) | `skills/story-acceptance/` | AC-4 |
| C-2 | Skill `story-delivery` | modificar | `skills/story-delivery/SKILL.md` | AC-1, AC-2, AC-7, AC-8, Regla-1, Regla-2 |
| C-3 | Evals de `story-delivery` | modificar | `skills/story-delivery/evals/evals.json` | AC-1, AC-2, Regla-3 |
| C-4 | Skill `story-verify` | modificar | `skills/story-verify/SKILL.md` | AC-3, AC-4, AC-7 |
| C-5 | Evals de `story-verify` (ampliación, CR-002) | modificar TC-001 | `skills/story-verify/evals/evals.json` | AC-3, Regla-3 |
| C-6 | Plantilla común de `fix-directives.md` y sus dos semillas | modificar (3 copias idénticas) | `docs/templates/fix-directives-template.md`, `skills/story-code-review/assets/fix-directives-template.md`, `skills/story-verify/assets/fix-directives-template.md` | AC-4, CNF-1 |
| C-7 | Skill `story-code-review` | modificar | `skills/story-code-review/SKILL.md` | AC-4, AC-6, Regla-4 |
| C-8 | Evals de `story-code-review` (ampliación, CR-002) | modificar TC-029 | `skills/story-code-review/evals/evals.json` | AC-6, Regla-3 |
| C-9 | Skill `story-complete` y sus evals | modificar (l. 37 y TC-003) | `skills/story-complete/SKILL.md`, `skills/story-complete/evals/evals.json` | AC-1, AC-8, Regla-3 |
| C-10 | Skill `story-testcases` | modificar (l. 70) | `skills/story-testcases/SKILL.md` | CNF-3 |
| C-11 | Evidencia manual de `epic-validate` | modificar | `skills/epic-validate/SKILL.md`, `skills/epic-validate/references/story-sources.md`, `skills/epic-validate/evals/evals.json` | AC-5, Regla-3 |
| C-12 | Política de contrato de validación | modificar (v2.0.0) | `docs/policies/validation-contract-policy.md` | AC-4 |
| C-13 | Verificador del contrato y su prueba | modificar | `scripts/verify-validation-contract.js`, `test/verify-validation-contract.test.js` | AC-4, CNF-2 |
| C-14 | Prueba de la plantilla común | modificar | `test/fix-directives-template.test.js` | AC-4, CNF-1 |
| C-15 | E2E-002 del DoD por etapa (ampliación, CR-003) | modificar (una fila y el título) | `test/dod-story.test.js` | CNF-2 |

P3: no se crea ningún archivo. Se reutilizan los mensajes, tablas y modos de `story-delivery`; los fixtures de los evals existentes (TC-015 de `epic-validate` es la base del caso nuevo TC-045); y la plantilla común con su prueba de copias idénticas. El vocabulario (gate, rework, ronda, valor retirado, dueña, evidencia) es el de ADR-0025 y el de cada skill (P4).

## Interfaces

Contratos textuales y de comportamiento que cada componente debe cumplir tras el cambio. «Fuente vigente» = `ADR-0025`.

| Interfaz | Contrato | Satisface |
|---|---|---|
| Precondición de `story-delivery` (C-2, Paso 1d) | La única precondición válida es `status: VERIFY` **y** `substatus: DONE`. No se aceptan `VERIFY/IN-PROGRESS` ni `VERIFY/BLOCKED`, porque saltarían el gate de verificación, ni el valor retirado `ACCEPTANCE/DONE` (ADR-0025, sin alias). No se lee `verify-report.md` | AC-1, AC-2, Regla-1, Regla-2 |
| Bloqueo de estado en `interactivo` (C-2) | `❌ La historia {story_id} no está en VERIFY/DONE. Estado actual: {status}/{substatus}`, seguido de una línea de orientación según el estado (D-03): con `status: ACCEPTANCE`, `   ACCEPTANCE es un valor retirado (ADR-0025): si la historia ya pasó VERIFY, edita story.md a mano a VERIFY/DONE.`; con cualquier otro, `   story-delivery solo entrega historias verificadas: ejecuta antes /story-verify {story_id}.`. Después, `   story.md no cambió.` y la sugerencia de override existente | AC-2, AC-7 |
| Aviso de `--force` (C-2) | `⚠️ --force: se omite la precondición VERIFY/DONE (estado actual: {status}/{substatus})`; la pregunta forzada y el dry-run forzado nombran `precondición VERIFY/DONE` | AC-7, Regla-1 |
| Tabla de gates de 1d (C-2) | fila `Estado ≠ VERIFY/DONE (1d)`: `bloquea + sugerencia` / `se omite con aviso` / `se registra y continúa` (sin otros cambios) | Regla-1 |
| Posicionamiento de `story-delivery` (C-2) | `[story.md: VERIFY/DONE] ← viene de story-verify (veredicto APPROVED)`, `Entrada válida: VERIFY/DONE (única)` y la lista inferior sin la línea de `story-acceptance` | AC-1 |
| Descripción del frontmatter de `story-delivery` (C-2) | «… de una historia en VERIFY/DONE …» y «Usar después de story-verify …» | AC-1 |
| Resultado de la entrega (C-2, 6b) | `   → Siguiente paso: /story-complete {story_id}` (sin la nota obsoleta de STORY-160) | AC-1, AC-8 |
| Resumen de `story-verify` con `APPROVED` (C-4, 7b) | tras `📋 Estado story.md: VERIFY/DONE ✓ (si APPROVED)`, la línea `→ Siguiente paso: /story-delivery {story_id}  (si APPROVED)`. Con `NEEDS-CHANGES` o `BLOCKED` no se muestra | AC-3, AC-7 |
| Posicionamiento y descripción de `story-verify` (C-4) | descripción: «Usar después de story-code-review y antes de story-delivery.»; el diagrama termina con `[story.md: VERIFY/DONE]` → `/story-delivery` | AC-3 |
| Regla de ronda (C-4 6h.1, C-7 4f.1) | `Regla de ronda (ADR-0025; el mismo texto en story-code-review y story-verify):`, con el resto del texto sin cambios. La nota de C-7 (l. 713) y la Salida de C-4 (l. 723) citan ADR-0025 y los dos escritores | AC-4 |
| Plantilla común (C-6) | línea 2: `# Escriben este archivo story-code-review y story-verify cuando su veredicto es NEEDS-CHANGES (ADR-0025).`; cada anotación `escritor:` nombra solo `story-code-review · story-verify`, y la de `round` dice `(regla de ronda común de ADR-0025)`; las anotaciones de sección conservan los pasos `story-code-review (4f.2 o 4e) · story-verify (6h.2)`; el paso 5 del ciclo dice `5. Continúa el pipeline con /story-verify hasta volver a pasar el gate que generó {{BASED_ON}}.` (con código en línea). Las tres copias son idénticas byte a byte, en UTF-8 sin BOM | AC-4, CNF-1 |
| Advertencia 2d.2 de `story-code-review` (C-7) | `⚠️ La historia modifica las reglas con las que se la revisa: <lista de $RULES_CHANGED>. Rige la versión del working tree, que incluye el cambio; revísalo antes de confirmar la entrega en /story-delivery.`; l. 340: «… si la historia rebaja su propio listón, lo decide el humano en la confirmación final de `/story-delivery` (ADR-0025)». Ninguna de las dos cambia `$VERDICT` ni `$MAX_SEVERITY` | AC-6, Regla-4 |
| Tabla de artefactos de `story-code-review` (C-7, l. 968) | «… que escriben con la misma regla los dos gates (`story-code-review`, `story-verify`, ADR-0025) …» | AC-4 |
| Evidencia manual de `epic-validate` (C-11) | Entrada (l. 47): solo `verify-report.md`. Tabla del Paso 3b, fila `manual`: `Una dueña tiene verify-report.md con verdict: APPROVED (la de menor STORY-NNN)`. Sugerencia ante `sin evidencia`: `verificar la historia dueña con /story-verify o confirmar el smoke test en una sesión interactiva`. `story-sources.md` §6.5: `<STORY_DIR>/verify-report.md`, del que se lee solo `verdict`; ningún otro reporte de la historia es evidencia | AC-5 |
| Política v2.0.0 (C-12) | §2 sin la fila `PENDING`; G-04 sin `session-status` en la lista de campos que no son veredicto; G-05 sin la frase de `story-acceptance` («Fuera de este caso, …»); §4 sin la fila de `story-acceptance` ni la columna «Valores sin rama», con la invariante en la forma «los valores permitidos coinciden exactamente con las ramas `verdict` que salen del skill en su diagrama»; §5 sin las cuatro filas de `story-acceptance`; §7 sin el ejemplo 7.6, con `epic-format-validation` renumerado a 7.6; cabecera `**Versión:** 2.0.0`, `**Última actualización:**` con la fecha de implementación y una fila nueva en «Historial de cambios» que cita STORY-219 y ADR-0025 | AC-4 |
| Verificador (C-13) | `REPORT_TEMPLATES` sin la clave `story-acceptance`: 7 skills, que coinciden con las 7 filas de §4. Sin otros cambios de lógica | AC-4, CNF-2 |
| Prueba del verificador (C-13) | `REPORTS` sin la clave `story-acceptance` | CNF-2 |
| Prueba de la plantilla (C-14) | `GATES = ['story-code-review', 'story-verify']`; `REPORTS = ['code-review-report.md', 'verify-report.md']`; comentario de cabecera con «los dos gates» y ADR-0025; prueba nueva: cada línea de la plantilla central que contiene `escritor:` nombra solo skills de `GATES` (todo token `story-[a-z-]+` de la línea pertenece a `GATES`), lo que verifica los dos escritores sin escribir el nombre del skill retirado | AC-4, CNF-1, CNF-3 |
| E2E-002 (C-15) | sin la fila `['story-acceptance', 'dod-story-acceptance']`; título «los ocho skills del pipeline …» | CNF-2 |

### Evals: mapeo de estados

| Archivo | Caso | Cambio |
|---|---|---|
| `story-delivery` | `description` del archivo | «estado distinto de VERIFY/DONE» |
| `story-delivery` | TC-001, TC-003 a TC-010, TC-016 | `story_status: VERIFY` (sustatus `DONE` sin cambio) y descripciones con `VERIFY/DONE` |
| `story-delivery` | TC-002 | renombrado a `estado-acceptance-done-no-entrega` (AC-2 y Regla-2): entrada `ACCEPTANCE/DONE`; `contains` `❌ La historia STORY-201 no está en VERIFY/DONE`, `Estado actual: ACCEPTANCE/DONE`, `ACCEPTANCE es un valor retirado`; `not_contains` `/story-acceptance`, `¿Confirmas la entrega` y `DELIVER/DONE` como escritura |
| `story-delivery` | TC-011, TC-012, TC-014, TC-015 | estado inválido `CODE-REVIEW/DONE` en lugar de `VERIFY/DONE`, con los textos esperados ajustados (`precondición VERIFY/DONE`, `Estado actual: CODE-REVIEW/DONE`, `ejecuta antes /story-verify`) |
| `story-delivery` | TC-013 | estado previo `ACCEPTANCE/DONE`: `--force` omite la precondición también ante el valor retirado (Regla-1, «que `--force` omite»); `⚠️ --force: se omite la precondición VERIFY/DONE (estado actual: ACCEPTANCE/DONE)` |
| `story-verify` | TC-001 | `contains` + `/story-delivery STORY-050`; `not_contains` + `/story-acceptance` |
| `story-code-review` | TC-029 | `contains` + `/story-delivery`; `not_contains` + `/story-acceptance` |
| `story-complete` | TC-003 | renombrado a `verify-done-rechazado-sugiere-story-delivery`: entrada `VERIFY/DONE` (el estado anterior a la entrega en el workflow nuevo); `contains` `VERIFY/DONE` y `/story-delivery STORY-203` |
| `epic-validate` | TC-001, TC-004, TC-018, TC-043 | fixture `story_reports[].path` con `verify-report.md` en lugar de `acceptance-report.md`, y las líneas esperadas con esa ruta |
| `epic-validate` | TC-007 | fuente `verify-report.md` en la descripción, el fixture y `contains` |
| `epic-validate` | TC-045 (nuevo, AC-5 «Pero») | `manual-acceptance-report-no-es-evidencia`: fixture de TC-015 (EPIC-40, STORY-401 dueña de SMOKE-1) con `story_reports` = solo `acceptance-report.md` `APPROVED` y sin `maintainer_answers`. Espera `sin evidencia` y `**Veredicto:** \`BLOCKED\``; `not_contains` `aprobado \| reporte:`, `acceptance-report.md` y `/story-acceptance` |

## Flujos clave

1. **Entrega directa (AC-1, AC-8, SMOKE-1).** `/story-verify` `APPROVED` → `VERIFY/DONE` + `→ Siguiente paso: /story-delivery STORY-NNN` → `/story-delivery STORY-NNN` (1d ✓, `batch`, DoD ✓, «s») → `DELIVER/DONE` + `→ Siguiente paso: /story-complete STORY-NNN` → `/story-complete` (motor sin cambios) → `COMPLETED/DONE` archivada en `changes/archive/`.
2. **Historia legada (AC-2).** `/story-delivery` sobre `ACCEPTANCE/DONE` sin flags → 1d bloquea antes de leer el DoD con la orientación de valor retirado → `story.md` byte a byte igual. Con `--force`: aviso, `$BLOQUEOS = [estado]`, confirmación obligatoria y `delivery-report.md` con el estado previo `ACCEPTANCE/DONE`.
3. **Rework (AC-4).** `story-code-review` o `story-verify` con `NEEDS-CHANGES` → `fix-directives.md` desde la plantilla de dos escritores → ejecutor → `/story-code-review`, que borra el archivo al aprobar → `/story-verify`.
4. **Smoke manual de épica (AC-5).** `/epic-validate --mode manual` → por cada `SMOKE-N`, el `verify-report.md` `APPROVED` de la dueña de menor `STORY-NNN` → `aprobado`; si ninguna dueña lo tiene, se pregunta al mantenedor; sin respuesta, `sin evidencia` → `BLOCKED`, con la sugerencia de `/story-verify`. Un `acceptance-report.md` nunca se abre.
5. **Historia que rebaja su listón (AC-6, Regla-4).** `story-code-review` detecta `REVIEW.md` o el DoD CODE-REVIEW en `$IMPL_FILES` → advierte y remite a `/story-delivery`, sin cambiar el veredicto → el humano lee `code-review-report.md` y decide en la confirmación final de `/story-delivery`, que no lee el informe.

## Decisions

### D-01 — Borrar `skills/story-acceptance/` entero // satisface: AC-4

- **Elegida:** `git rm -r skills/story-acceptance/`, incluidos `examples/` y `evals/`. Ningún skill, script ni test lee esos archivos tras C-6, C-11, C-13 y C-14, según la simulación.
- **Rechazadas:** (a) dejar un stub deprecado como `story-improve`: ADR-0025 retira el skill sin reemplazo, y un stub exige una sección DoD, una fila en §4 y casos de eval para un skill que no hace nada. (b) Conservar `examples/` como registro histórico: no tienen lector, y los dos reportes reales ya están en `changes/archive/`.

### D-02 — La precondición es solo el estado `VERIFY/DONE` // satisface: AC-1, AC-2, Regla-1, Regla-2

- **Elegida:** `story-delivery` comprueba solo `status: VERIFY` y `substatus: DONE`. `story-verify` escribe `VERIFY/DONE` únicamente con `APPROVED`, así que el estado ya implica el veredicto (ADR-0025: «única precondición de estado»).
- **Rechazadas:** (a) leer también el `verdict` de `verify-report.md`: duplica el gate, añade un insumo y abre el caso «estado y reporte en desacuerdo», que ADR-0025 no contempla. (b) Aceptar `VERIFY/IN-PROGRESS`: entregaría una verificación sin terminar. (c) Aceptar `ACCEPTANCE/DONE` como alias: lo prohíben Regla-2 y ADR-0025.

### D-03 — Orientación distinta para el valor retirado // satisface: AC-2, AC-7

- **Elegida:** el bloqueo de 1d nombra siempre la precondición `VERIFY/DONE`, pero su segunda línea depende del estado. Con `ACCEPTANCE`, indica editar `story.md` a mano a `VERIFY/DONE` (ADR-0025, § Valores legados); con cualquier otro estado, `ejecuta antes /story-verify`. Es un texto de ayuda: el comportamiento (bloqueo sin cambios y sugerencia de `--force`) es el mismo.
- **Rechazadas:** (a) un mensaje único que sugiera `/story-verify`: para `ACCEPTANCE` es un callejón sin salida, porque `story-verify` solo admite `CODE-REVIEW/DONE`, `IMPLEMENT/DONE` y `VERIFY/BLOCKED`. (b) No orientar: el usuario con una historia legada no sabe qué hacer hasta que ejecute `/skill-preflight` (STORY-221).

### D-04 — Mitigación de ADR-0021 sin leer `code-review-report.md` // satisface: AC-6, Regla-4

- **Elegida:** solo cambia el texto de `story-code-review`: la advertencia 2d.2 y la l. 340 remiten a la confirmación final de `/story-delivery`. `story-delivery` no lee el informe ni repite la advertencia: su confirmación final, sin modo automático y que `--force` no omite, es la decisión humana. Lo eligió el usuario el 2026-12-08, y AC-6 se reformuló en consecuencia (CR-001).
- **Rechazadas:** (a) que `story-delivery` lea `code-review-report.md` y repita la advertencia, como pedía el AC-6 original: ADR-0025 lo rechaza de forma explícita, y hacerlo exigiría un ADR nuevo. (b) Un recordatorio fijo antes de cada confirmación: añade una línea a toda entrega sin información de la historia concreta.

### D-05 — `story-verify` sugiere la entrega solo en el resumen // satisface: AC-3, AC-7

- **Elegida:** una línea `→ Siguiente paso: /story-delivery {story_id}` en el resumen 7b, solo con `APPROVED`, con la misma forma que el `→ Siguiente paso:` de `story-delivery`. También cambian la descripción y el posicionamiento.
- **Rechazadas:** (a) invocar `/story-delivery` automáticamente: no tiene modo automático por diseño. (b) Escribir la sugerencia en `verify-report.md`: cambia el template del reporte y su contrato de validación sin que el AC lo pida.

### D-06 — Plantilla de dos escritores con ADR-0025 como fuente // satisface: AC-4, CNF-1

- **Elegida:** reescribir las líneas de escritor y las citas de ADR-0022 a ADR-0025 en la plantilla central y copiarla byte a byte sobre las dos semillas. El paso 5 del ciclo termina en `/story-verify`, el último gate que puede generar `{{BASED_ON}}`. Las citas de ADR-0022 de la regla de ronda en `story-code-review` y `story-verify` también pasan a ADR-0025, porque ADR-0022 está `SUPERSEDED` y ADR-0025 reescribe esa regla.
- **Rechazadas:** (a) un paso 5 que nombre `/story-delivery`: no es un gate de rework ni genera `{{BASED_ON}}`. (b) Dejar ADR-0022: cita una fuente que ya no es vinculante.

### D-07 — Política 2.0.0 con retiro completo // satisface: AC-4

- **Elegida:** retirar `PENDING` (§2, G-05), `session-status` (G-04), la fila de §4, la columna «Valores sin rama», las filas de §5 y el ejemplo §7.6, según la decisión abierta 2 de ADR-0025. La versión pasa a 2.0.0 porque se retira un valor del vocabulario cerrado y un skill del alcance.
- **Rechazadas:** (a) conservar la columna «Valores sin rama» con `—` en todas las filas: una columna sin valores posibles contradice P12, y su invariante («Solo `PENDING` puede figurar…») quedaría sin objeto. (b) Conservar §5 como registro: lo descarta ADR-0025 (tabla normativa sin lector; CS-6). (c) Versión 1.4.0: retirar un valor permitido no es compatible hacia atrás.

### D-08 — `epic-validate` sin `acceptance-report.md` y con caso negativo // satisface: AC-5, Regla-3

- **Elegida:** la evidencia manual es solo el `verify-report.md` de la dueña de menor `STORY-NNN`. La sugerencia ante `sin evidencia` pasa a `/story-verify`. Los fixtures que usaban `acceptance-report.md` pasan a `verify-report.md`, y TC-045 prueba que un `acceptance-report.md` `APPROVED` solo no es evidencia.
- **Rechazadas:** (a) mantener la lectura de `acceptance-report.md` solo para historias archivadas: lo prohíbe AC-5 («Pero ningún acceptance-report.md se lee»). (b) No añadir el caso negativo: AC-5 tiene un «Pero» que ningún caso existente comprueba.

### D-09 — Mapeo de estados en los evals de `story-delivery` // satisface: AC-1, AC-2, Regla-1, Regla-3

- **Elegida:** el mapeo de la tabla «Evals: mapeo de estados». Los casos válidos pasan a `VERIFY/DONE`; el rechazo de AC-2 usa `ACCEPTANCE/DONE`; los demás bloqueos de estado usan `CODE-REVIEW/DONE`, un estado vigente que no es la precondición; y TC-013 prueba que `--force` también omite el valor retirado.
- **Rechazadas:** (a) usar `ACCEPTANCE/DONE` en todos los bloqueos: los acopla a un valor que desaparece del vocabulario en 8.0.0. (b) Añadir casos nuevos en lugar de reutilizar TC-002 y TC-013: duplicaría fixtures sin cubrir nada más.

### D-10 — Desacoplar E2E-002 en esta historia // satisface: CNF-2

- **Elegida:** quitar en esta historia la fila `['story-acceptance', 'dod-story-acceptance']` de E2E-002 (`test/dod-story.test.js`) y ajustar su título a «ocho». Es la única prueba fuera de los archivos de la historia que se rompe al borrar el skill (según la simulación). El resto de ese archivo, incluidos IT-008 y los fixtures `acceptance`, queda para STORY-220 (CR-003).
- **Rechazadas:** (a) implementar STORY-220 antes que STORY-219: CNF-2 exige gates en verde **tras esta historia**, y el orden de implementación no lo garantiza la épica. (b) Saltarse la prueba con `skip`: deja un test muerto y oculta el acoplamiento.

### D-11 — Ampliar dos evals fuera de la lista de archivos // satisface: AC-3, AC-6, Regla-3

- **Elegida:** añadir a TC-001 de `story-verify` y a TC-029 de `story-code-review` el skill al que remiten (`/story-delivery`) y la ausencia de `/story-acceptance`. Son los únicos casos existentes que cubren los mensajes que cambia esta historia (CR-002).
- **Rechazadas:** (a) no tocar esos evals: AC-3 y AC-6 quedarían sin caso que los compruebe y Regla-3 sin cumplir en dos skills modificados. (b) Casos nuevos: los existentes ya tienen el fixture exacto.

### D-12 — Verificar los dos escritores sin el literal retirado // satisface: AC-4, CNF-3

- **Elegida:** la prueba nueva de C-14 comprueba que todo token `story-[a-z-]+` de una línea `escritor:` pertenece a `GATES`. Así detecta un tercer escritor sin escribir el nombre del skill retirado en `test/`.
- **Rechazadas:** (a) `assert.ok(!text.includes('story-acceptance'))`: añade un match a CNF-3 fuera de los evals. (b) No probarlo: AC-4 pide que la plantilla nombre exactamente dos escritores.

## Decisiones de complejidad justificada

- **Orientación por estado en 1d (D-03):** un condicional sobre `status` en un mensaje. Un texto único sería más simple, pero lleva a un comando que también rechaza la historia.
- **Prueba de escritores por tokens (D-12):** una comprobación de tres líneas. La alternativa más simple (buscar el literal) incumple CNF-3.
- **Ampliaciones C-5, C-8 y C-15:** suman tres archivos a la lista de la historia; sin ellos, AC-3, AC-6 y CNF-2 no tienen evidencia ejecutable o se rompen.
- No se crean abstracciones, scripts ni archivos nuevos. La política pierde una columna en lugar de ganar una regla.

## Puntos de variación y degradación

- **P6:** el vocabulario de estados de entrada de `story-delivery` vive en un único lugar (1d) y la tabla de gates es la única que decide qué omite `--force`. Un cambio futuro de precondición toca esas dos piezas y los evals.
- **P7:** `epic-validate` sin `verify-report.md` en ninguna dueña degrada a la pregunta al mantenedor y después a `sin evidencia` → `BLOCKED`, nunca a un falso `APPROVED` (comportamiento existente). `story-delivery` ante un estado inválido falla cerrado sin escribir, y su único efecto con `--force` sigue siendo `delivery-report.md` antes de `story.md`, con la compensación existente.

## Contratos de verificación

| # | Criterio | Método | AC origen |
|---|---|---|---|
| V-1 | `npm test` termina con código 0 | comando | CNF-2 |
| V-2 | `npm run verify:repository` termina con código 0 (contrato de validación con 7 templates, enlaces e inventario de evals) | comando | CNF-2, AC-4 |
| V-3 | No existe `skills/story-acceptance/` | `test ! -e skills/story-acceptance` | AC-4 |
| V-4 | Las tres copias de la plantilla son idénticas y ninguna nombra un tercer escritor | `test/fix-directives-template.test.js` (incluida la prueba de D-12) | AC-4, CNF-1 |
| V-5 | La política no tiene `story-acceptance` ni `PENDING` | `! grep -nE "story-acceptance\|PENDING\|session-status" docs/policies/validation-contract-policy.md` | AC-4 |
| V-6 | `story-delivery` no nombra `ACCEPTANCE/DONE` como precondición ni sugiere `/story-acceptance`, y nombra `VERIFY/DONE` en la precondición, el aviso de `--force` y el bloqueo | `grep -c "VERIFY/DONE"` y `! grep -n "story-acceptance\|no está en ACCEPTANCE/DONE\|precondición ACCEPTANCE/DONE" skills/story-delivery/SKILL.md` | AC-1, AC-2, AC-7 |
| V-7 | `story-verify` sugiere `/story-delivery` con `APPROVED` | `grep -n "Siguiente paso: /story-delivery" skills/story-verify/SKILL.md` | AC-3, AC-7 |
| V-8 | `epic-validate` y `story-sources.md` no leen `acceptance-report.md` | `! grep -rn "acceptance-report" skills/epic-validate/SKILL.md skills/epic-validate/references` | AC-5 |
| V-9 | La advertencia de `story-code-review` remite a `/story-delivery` | `grep -n "revísalo antes de confirmar la entrega en /story-delivery" skills/story-code-review/SKILL.md` | AC-6 |
| V-10 | Los evals tocados parsean y no usan `ACCEPTANCE/DONE` como estado válido | `node -e` que carga cada `evals.json` modificado y lista los casos con `story_status: ACCEPTANCE` (solo TC-002 y TC-013 de `story-delivery`) | Regla-3 |
| V-11 | Grep de CNF-3: solo casos de rechazo de evals y archivos de STORY-220, STORY-221 y STORY-222 | `git grep -nE "story-acceptance\|acceptance-report" -- skills scripts test`, revisado contra la lista de archivos de esas historias | CNF-3 |
| V-12 | Evals de comportamiento (manual, a criterio humano) | `npm run test:eval -- story-delivery`, `story-verify`, `story-complete`, `epic-validate`, `story-code-review` | AC-1 a AC-8 |

## Risks / Trade-offs

- [STORY-217 no está en `COMPLETED`, como pide la nota de dependencia] → ADR-0025 ya está `ACCEPTED` y es lo único que esta historia consume. Si la revisión de STORY-217 cambiara el ADR, el diseño se revisa antes de implementar.
- [Entrega conjunta con STORY-220] → tras esta historia, `sddf.config.yaml`, `docs/guardrails/dod-story-acceptance.md`, `memory-system` y `skills/story-delivery/README.md` siguen nombrando el skill borrado hasta STORY-220. Los gates pasan (simulación), pero la versión no se libera sin las dos historias (nota de la épica).
- [Solapamiento en `test/dod-story.test.js` con STORY-220] → esta historia solo quita una fila de E2E-002. STORY-220 debe partir de ese estado (CR-003).
- [`story-implement` y `story-implement-tasks` siguen reconociendo `based-on: acceptance-report.md`] → es inocuo: ningún gate vigente lo escribe. Lo retira STORY-221.
- [Instalaciones locales `.claude/skills/story-acceptance/` y `.github/skills/story-acceptance/`] → siguen invocables en esta máquina hasta reinstalar. Son ignoradas por git y se regeneran al cerrar la épica.
- [`/story-delivery` no repite la advertencia de ADR-0021] → la mitigación depende de que el humano lea `code-review-report.md` (trade-off aceptado en ADR-0025).
- [Los evals de comportamiento no corren en el gate] → V-12 es manual, según AGENTS.md. V-10 asegura al menos que parsean y usan los estados nuevos.

## Open Questions

Ninguna. La contradicción entre AC-6 y ADR-0025 la resolvió el usuario el 2026-12-08 (D-04, CR-001).

## Autoevaluación (P9-P10)

- **Omisiones:** los ocho AC y las cuatro reglas tienen componente e interfaz. Las 18 rutas de la lista de la historia figuran en C-1 a C-14; C-5, C-8 y C-15 son ampliaciones registradas.
- **Ambigüedad:** cada mensaje cambiado tiene su texto literal en Interfaces, y el mapeo de evals es caso por caso.
- **Nombres:** «valor retirado» para `ACCEPTANCE`, «dueña» y «evidencia» en `epic-validate`, y «dos escritores» y «gate» como en ADR-0025.
- **Estructura:** no hay dependencias cíclicas. Cada componente cambia por una sola razón (el retiro del skill), y las interfaces son mensajes y tablas ya existentes.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: inviabilidad
- **Descripción**: el AC-6 original exigía que `/story-delivery` mostrara la advertencia de `code-review-report.md` antes de la confirmación final. ADR-0025 (§ Mitigación de ADR-0021) fija que `/story-delivery` no lee ese informe y rechaza esa alternativa.
- **Documento afectado**: story.md
- **Acción requerida**: aplicada el 2026-12-08 por decisión del usuario. AC-6 ahora verifica que la advertencia de `story-code-review` remite la decisión a `/story-delivery`, que no cambia el veredicto y que no remite a `/story-acceptance`; la nota «AC-6 reformulado» queda en las Notas de la historia.

### CR-002
- **Tipo**: dependencia
- **Descripción**: AC-3, AC-6 y Regla-3 necesitan evidencia en dos evals que no están en la lista de archivos de la historia: `skills/story-verify/evals/evals.json` (TC-001) y `skills/story-code-review/evals/evals.json` (TC-029).
- **Documento afectado**: design.md (alcance)
- **Acción requerida**: se incluyen como C-5 y C-8, con cambios limitados a `contains`/`not_contains` de esos dos casos.

### CR-003
- **Tipo**: dependencia
- **Descripción**: borrar `skills/story-acceptance/` rompe E2E-002 de `test/dod-story.test.js`, un archivo que la épica asigna a STORY-220 (verificado por simulación).
- **Documento afectado**: design.md (alcance); STORY-220 (punto de partida)
- **Acción requerida**: esta historia quita solo la fila de `story-acceptance` de E2E-002 y ajusta su título (C-15). STORY-220 debe asumir ese estado al planificarse.

### CR-004
- **Tipo**: inconsistencia interna (detectada en `/story-implement-tasks`, 2026-12-08)
- **Descripción**: la interfaz «Política v2.0.0» y T006 piden una fila de «Historial de cambios» con el texto «Retiro de `story-acceptance` y del valor `PENDING`…», pero la verificación de T006 y V-5 exigen que la política no contenga `story-acceptance` ni `PENDING`. Las dos cosas no pueden cumplirse a la vez.
- **Documento afectado**: `docs/policies/validation-contract-policy.md` (fila 2.0.0 del historial)
- **Acción requerida**: aplicada. La fila dice «Retiro del skill de aceptación de historia y de su valor de sesión parcial: §2, G-04, G-05, §4 sin la columna «Valores sin rama», §5 y §7 (STORY-219, ADR-0025)». Conserva el alcance y la trazabilidad (STORY-219 y ADR-0025) y cumple V-5.
