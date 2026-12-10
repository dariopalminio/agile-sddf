---
alwaysApply: false
type: design
id: STORY-220
slug: STORY-220-dod-de-historia-sin-etapa-de-aceptacion-design
title: "Design: DoD de historia sin etapa de aceptación"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-220
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-220-dod-de-historia-sin-etapa-de-aceptacion
  - EPIC-033-retirar-estado-acceptance
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
---

<!-- Referencias -->
[[STORY-220-dod-de-historia-sin-etapa-de-aceptacion]] · [[EPIC-033-retirar-estado-acceptance]] · [[STORY-219-entrega-desde-verify-done-sin-story-acceptance]] · [[workflow-de-historia-sin-acceptance]]

## Context

ADR-0025 ([[workflow-de-historia-sin-acceptance]]) retira el estado `ACCEPTANCE` y el skill `story-acceptance`. Su sección «Aceptación del PO en el DoD de DELIVER» fija tres cosas. El equipo que exige la aceptación del PO la expresa como una línea `- [ ]` de su `dod-story-deliver.md`. La semilla del DoD de DELIVER no incluye ese criterio. La explicación vive en `docs/guardrails/README.md` y en el README de `story-delivery`, nunca como línea `- [ ]` dentro del DoD. Esta historia retira la etapa `acceptance` del DoD de historia y escribe esa documentación. Es `kind: feat`, sin `testcases.md`: la evidencia son `node --test`, `verify:repository` y los greps de verificación.

Estado actual verificado en el filesystem (2026-12-08):

- `skills/memory-system/scripts/dod-story.js` declara `DOD_STAGES` con siete entradas: seis transiciones (`specify` … `verify`, `acceptance`) y `deliver`. `STAGE_TOKEN` (clasificador de secciones del monolítico) y `renderDodIndex` (`superseded-by` del índice deprecado) se derivan de esa tabla. `dodGuardrails` informa `<etapa>: etapa desconocida` para toda clave del mapeo que no esté en `DOD_STAGES`.
- **Simulación** (copia de `scripts/` en el scratchpad, sin tocar el repositorio): sin la entrada `acceptance`, `DOD_STAGES` queda en seis etapas. Una clave `acceptance` del mapeo se sigue leyendo y `check` la informa como «etapa desconocida». Una sección `ACCEPTANCE` de un monolítico queda en `unmigrated` (`[NO MIGRADO]`, sin reemplazo del índice). Es el comportamiento legado que decidió el PO, y sale sin código nuevo. Los fixtures `dod-monolithic`, `dod-legacy` y `dod-custom` **sin** su sección `ACCEPTANCE` producen el plan esperado. Monolítico y heredado crean seis destinos, sin `unmigrated` y con reemplazo del índice. `dod-custom` crea cinco y deja `Criterios de rendimiento` como `[NO MIGRADO]`, igual que hoy. `dod-template` sin cambios deja `🚦 ACCEPTANCE  (Definición de Hecho para la fase de Aceptación)` como único `unmigrated`.
- `test/dod-story.test.js` acopla la etapa en `STAGE_SLUGS`, UT-001, UT-002, UT-005, UT-018c, UT-018e, UT-019 (`CONFIG` con siete claves), IT-002 (`creados: 7`), IT-003 (`preservados: 7`) e IT-008 (usa `story-acceptance` como skill con DoD). E2E-002 lo ajusta STORY-219 (su CR-003: quita la fila `story-acceptance` y titula «ocho»). Esta historia parte de ese estado.
- `sddf-constitution` copia las plantillas de `assets/dod-story/` (hoy seis, una de ellas `dod-story-acceptance.md`). `sddf-init` crea `sddf.config.yaml` desde `assets/sddf.config.yaml.template` y delega el DoD en `sddf-constitution` (Paso 5). Su informe de ejemplo dice `dod-story-specify.md … dod-story-acceptance.md (6)`.
- `story-delivery` (Paso 4a) clasifica un criterio sin señal de publicación, sin comando entre backticks y sin archivo citado como `confirmación`. Pregunta `¿Se cumple «…»? (s/n)`, un `n` es ❌ y con `enforcement: error` bloquea sin escribir `story.md`. El criterio «El Product Owner aceptó la historia contra sus criterios de aceptación» cae en esa fila 4, así que AC-2 no requiere código.
- Referencias fuera de la lista de archivos de la historia que la etapa retirada deja incorrectas: `docs/index.md:42` enlaza `guardrails/dod-story-acceptance.md`, lo que rompería `verify:links`. También `skills/sddf-constitution/README.md` (líneas 8, 38 y 62), `skills/sddf-constitution/evals/evals.json` («los seis docs/guardrails/dod-story-<etapa>.md») y `skills/memory-system/evals/evals.json` (EV-001: «siete [CREADO]», `creados: 7`). Ver CR-001 y CR-002.
- Fuera de esta historia, por su épica: `docs/domains/domain-skills-map.md` (STORY-218); `docs/guides/sddf-commands-pipeline.md` y `docs/architecture/memory-system.md` (STORY-222). Ninguno es un enlace activo al guardrail borrado.

## Goals / Non-Goals

**Goals:**

- Ningún proyecto nuevo recibe `dod-story-acceptance.md` ni la clave `acceptance` en `sddf.config.yaml`, y `memory-system` reconoce seis etapas de DoD de historia. // satisface: AC-1, Regla-2
- `dod-story.js`, `sddf.config.yaml`, los fixtures `dod-*` y `test/dod-story.test.js` cambian juntos y los gates quedan en verde. // satisface: Regla-2, NFR-1, NFR-2
- `docs/guardrails/README.md` y `skills/story-delivery/README.md` muestran el criterio literal de aceptación del PO, fuera de cualquier lista `- [ ]` de `dod-story-deliver.md`. // satisface: AC-3, Regla-1
- El README de `story-delivery` describe la precondición `VERIFY/DONE` y `--force` que deja STORY-219. // satisface: AC-2
- El comportamiento legado que decidió el PO (clave `acceptance` → «etapa desconocida»; sección `ACCEPTANCE` → `[NO MIGRADO]`) queda fijado por pruebas, sin código nuevo. // satisface: AC-1

**Non-Goals:**

- Retirar el índice deprecado `dod-story-checklist.md`: solo pierde su entrada.
- Código nuevo para la aceptación del PO, ni tolerancia o migración de la etapa legada.
- Tocar `docs/guardrails/dod-story-deliver.md`: la semilla no incluye el criterio (ADR-0025).
- `skills/story-delivery/SKILL.md` y `evals.json` (STORY-219); el aviso de historias legadas en `/skill-preflight` (STORY-221); `docs/architecture/memory-system.md`, guías y diagramas (STORY-222); dominio y requisitos (STORY-218).
- `CHANGELOG.md` y la versión: los escribe `/epic-ship`.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Guardrail ACCEPTANCE del repositorio | eliminar | `docs/guardrails/dod-story-acceptance.md` | AC-1, NFR-1 |
| C-2 | Semilla ACCEPTANCE de la constitución | eliminar | `skills/sddf-constitution/assets/dod-story/dod-story-acceptance.md` | AC-1 |
| C-3 | Skill `sddf-constitution` | modificar | `skills/sddf-constitution/SKILL.md` | AC-1 |
| C-4 | README y evals de `sddf-constitution` (CR-001) | modificar | `skills/sddf-constitution/README.md`, `skills/sddf-constitution/evals/evals.json` | AC-1 |
| C-5 | Skill `sddf-init` (informe de ejemplo) | modificar | `skills/sddf-init/SKILL.md` | AC-1 |
| C-6 | Plantillas de configuración de `sddf-init` | modificar | `skills/sddf-init/assets/sddf.config.yaml.template`, `skills/sddf-init/assets/sddf.config.yaml.example` | AC-1 |
| C-7 | Configuración del repositorio | modificar | `sddf.config.yaml` | AC-1, NFR-1 |
| C-8 | Tabla de etapas del DoD | modificar | `skills/memory-system/scripts/dod-story.js` | AC-1, Regla-2 |
| C-9 | Reglas del DoD | modificar | `skills/memory-system/references/dod-rules.md` | AC-1, NFR-1 |
| C-10 | Fixtures monolíticos del DoD | modificar | `skills/memory-system/examples/dod-monolithic/docs/guardrails/dod-story-checklist.md`, `.../dod-legacy/docs/policies/dod-story.md`, `.../dod-custom/docs/guardrails/dod-story-checklist.md` | AC-1, Regla-2 |
| C-11 | Fixture de plantilla de consumidor | **sin cambios** (D-03) | `skills/memory-system/examples/dod-template/docs/guardrails/dod-story-checklist.md` | AC-1 |
| C-12 | Evals de `memory-system` (CR-001) | modificar | `skills/memory-system/evals/evals.json` | Regla-2 |
| C-13 | Pruebas del DoD por etapa | modificar | `test/dod-story.test.js` | AC-1, Regla-2, NFR-2 |
| C-14 | Prueba de `sddf-constitution` | modificar | `test/sddf-constitution.test.js` | AC-1, NFR-1 |
| C-15 | README de la capa de guardrails | modificar | `docs/guardrails/README.md` | AC-3, Regla-1, NFR-1 |
| C-16 | Índice deprecado del DoD | modificar | `docs/guardrails/dod-story-checklist.md` | NFR-1 |
| C-17 | README de `story-delivery` | modificar | `skills/story-delivery/README.md` | AC-2, AC-3 |
| C-18 | Índice de la wiki (CR-002) | regenerar | `docs/index.md` | NFR-2 |
| C-19 | DoD de entrega | **sin cambios** (invariante) | `docs/guardrails/dod-story-deliver.md` | AC-3, Regla-1 |

## Interfaces

| Interfaz | Contrato tras la historia | Satisface |
|---|---|---|
| `DOD_STAGES` (C-8) | seis entradas congeladas en orden: `specify`, `plan`, `implement`, `code-review`, `verify` (transiciones) y `deliver` (contenido). Las transiciones son `SPECIFY` … `VERIFY`. `STAGE_TOKEN`, `stageByStatus` y `renderDodIndex` no cambian de código: se derivan de la tabla | AC-1 |
| Comentario de `DOD_STAGES` (C-8) | orden canónico `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY` | AC-1 |
| `dodGuardrails` / `check` (C-8, sin cambio de código) | una clave `acceptance` en `guardrails.dod.story` produce `../sddf.config.yaml — acceptance: etapa desconocida` | AC-1 (decisión del PO) |
| `migrate --from=dod-monolithic` (C-8, sin cambio de código) | una sección `ACCEPTANCE` del origen produce `[NO MIGRADO] <encabezado> — bloque no reconocido; …`, exit 1 y el origen sin reemplazar | AC-1 (decisión del PO) |
| `migrate` sobre `dod-monolithic` (C-10) | seis `[CREADO]`, `[REEMPLAZADO] … índice deprecado`, `creados: 6 · sobrescritos: 0 · preservados: 0 · reemplazados: 1`; re-ejecución `preservados: 6` | Regla-2 |
| Índice deprecado generado (C-8, C-16) | `superseded-by` y wikilinks con seis slugs, sin el de la etapa retirada | NFR-1 |
| Bloque `guardrails.dod.story` (C-6, C-7) | seis claves: `specify`, `plan`, `implement`, `code-review`, `verify`, `deliver` | AC-1 |
| Plantillas de `sddf-constitution` (C-2, C-3) | `assets/dod-story/` contiene exactamente cinco archivos: `dod-story-{specify,plan,implement,code-review,verify}.md`. El Paso 3 crea cinco guardrails («cinco» en las líneas 43, 55, 280 y 284). La tabla del Paso 3 queda sin la fila ACCEPTANCE y la Salida lista `dod-story-{specify,plan,implement,code-review,verify}.md` | AC-1 |
| Informe de ejemplo de `sddf-init` (C-5) | `[CREADO]     docs/guardrails/dod-story-specify.md … dod-story-verify.md (5)` | AC-1 |
| Criterio literal de aceptación del PO (C-15, C-17) | `El Product Owner aceptó la historia contra sus criterios de aceptación`, el mismo texto de ADR-0025, AC-2 y SMOKE-3. Se muestra dentro de un bloque de código como la línea que el equipo agrega (`- [ ] El Product Owner aceptó …`), nunca en `dod-story-deliver.md` | AC-3, Regla-1 |

### `docs/guardrails/README.md` (C-15)

- Párrafo del transition guardrail (línea 86): la lista de skills termina en `story-verify`, sin `story-acceptance`.
- Tabla «Transition guardrails»: sin la fila `dod-story-acceptance.md`.
- Línea 127: «`/sddf-constitution` genera las cinco etapas desde sus plantillas.»
- Subsección nueva `#### Aceptación del PO en el DoD de entrega`, bajo «Content guardrails del DoD». Contenido:
  - La aceptación del PO es opcional y la semilla no la incluye (ADR-0025).
  - Para exigirla, se agrega al final de `dod-story-deliver.md` la línea del bloque de código.
  - `/story-delivery` la pregunta como criterio de confirmación: un `n` bloquea la entrega y `story.md` no cambia.
  - Advertencia: no dejarla comentada ni como ejemplo dentro del DoD, porque `story-delivery` lee toda línea `- [ ]` como criterio.
  - Enlace a ADR-0025.

### `skills/story-delivery/README.md` (C-17)

- «What it does»: «Lleva una historia verificada a `DELIVER/DONE` …».
- Tabla «Precondición y bloqueos»: `VERIFY/DONE` en las dos primeras filas, y la fila de estado inválido dice `Estado distinto de VERIFY/DONE`.
- Fila nueva: el criterio de aceptación del PO respondido con `n` → bloqueo por DoD incumplido.
- «When to use»: «La historia esté en `VERIFY/DONE` (veredicto `APPROVED` de `story-verify`) …».
- «Do NOT use it when»: la historia aún no pasó la verificación → `[[story-verify]]`. Se elimina la referencia a `[[story-acceptance]]`.
- `--force`: «Entrega aunque la historia no esté en `VERIFY/DONE` …» y la fila de la tabla `Estado distinto de VERIFY/DONE`.
- Sección nueva `## Aceptación del PO`: mismo contenido que la subsección de C-15, con el bloque de código del criterio literal y enlace a `docs/guardrails/README.md`.

### Pruebas (C-13, C-14)

| Prueba | Cambio | Satisface |
|---|---|---|
| `STAGE_SLUGS` y comentario de `saneDodRepo` | sin `acceptance`; «seis DoD migrados» | Regla-2 |
| UT-001 | título «seis etapas»; lista esperada sin `acceptance` | AC-1 |
| UT-002 | cadena `['SPECIFY', 'PLAN', 'IMPLEMENT', 'CODE-REVIEW', 'VERIFY']` | AC-1 |
| UT-005 | título «seis destinos create» | Regla-2 |
| UT-018c | `dod-template` sin cambios: `created` = `STAGE_SLUGS` sin `deliver`. `unmigrated` = un único encabezado que contiene `ACCEPTANCE` (mensaje: «la etapa retirada queda [NO MIGRADO]»). Ningún destino cuyo slug termine en `-acceptance` | AC-1 (decisión del PO) |
| UT-018e | origen en línea sin las dos líneas `### ACCEPTANCE` / criterio: la prueba sigue enfocada en el duplicado | Regla-2 |
| UT-019 | `CONFIG` sin la clave `acceptance`; `size` 6 (LF y CRLF) | AC-1 |
| UT-019b (nueva) | `readDodMapping` de `sddf.config.yaml`, `sddf.config.yaml.template` y `sddf.config.yaml.example` devuelve exactamente las claves de `DOD_STAGES` | AC-1, Regla-2 |
| UT-023 | mapeo con una línea más, `acceptance: dod-story-po`. Afirma `../sddf.config.yaml — acceptance: etapa desconocida` | AC-1 (decisión del PO) |
| IT-002 / IT-003 | `creados: 6`; seis `[PRESERVADO]` y `preservados: 6` | Regla-2 |
| IT-008 | `story-implement` en lugar de `story-acceptance` como skill con DoD detectado bajo `<REPO_ROOT>/skills` | Regla-2 |
| `test/sddf-constitution.test.js` | quita la plantilla retirada de `requiredArtifacts`. Prueba nueva: `assets/dod-story/` contiene exactamente las cinco plantillas | AC-1 |

Las pruebas no escriben el literal `dod-story-acceptance` (NFR-1): usan el sufijo `-acceptance`, la clave `acceptance` y el slug ficticio `dod-story-po`.

## Flujos clave

1. **Proyecto nuevo (AC-1).**
   - `/sddf-init`: copia `sddf.config.yaml.template` (seis claves, C-6) e invoca `/sddf-constitution`.
   - `/sddf-constitution`, Paso 3: copia las cinco plantillas de `assets/dod-story/` (C-2, C-3).
   - Resultado: `docs/guardrails/` sin `dod-story-acceptance.md`; `memory-system check` evalúa seis etapas (C-8) sin «etapa desconocida».
2. **Aceptación del PO (AC-2, AC-3).**
   - El practitioner lee `docs/guardrails/README.md` o el README de `story-delivery` (C-15, C-17) y agrega la línea a su `dod-story-deliver.md`.
   - `/story-delivery STORY-NNN` sobre `VERIFY/DONE` (precondición de STORY-219), Paso 4a: el criterio va por la fila 4, `confirmación`.
   - El usuario responde «n» → ❌. Con `enforcement: error`, la entrega se bloquea en el Paso 5 y `story.md` no cambia.
3. **Proyecto consumidor con la etapa legada (decisión del PO).**
   - `memory-system check` informa `acceptance: etapa desconocida` (UT-023).
   - `migrate --from=dod-monolithic` deja la sección `ACCEPTANCE` como `[NO MIGRADO]` (UT-018c).
   - El practitioner borra la clave y la sección a mano. Lo anuncia el CHANGELOG de la épica.

## Decisions

### D-01 — Retirar la etapa de la tabla, sin alias ni tolerancia // satisface: AC-1, Regla-2

- **Elegida:** borrar la entrada `transition('acceptance', …)` de `DOD_STAGES`. Todo lo derivado (clasificador, índice, `check`) se ajusta solo. La simulación confirma el comportamiento legado que pidió el PO sin código nuevo.
- **Rechazadas:**
  - (a) Conservar `acceptance` marcada como `deprecated` en la tabla: `check` seguiría exigiendo su `from`/`to` y `migrate` crearía su guardrail, contra AC-1.
  - (b) Una lista `RETIRED_STAGES` que silencie la «etapa desconocida» o migre la sección: el PO la descartó (Notas, 2026-12-08), y sería código nuevo fuera de alcance.

### D-02 — Quitar la sección `ACCEPTANCE` de los fixtures del flujo feliz // satisface: AC-1, Regla-2

- **Elegida:** en `dod-monolithic`, `dod-legacy` y `dod-custom`, borrar el bloque `### Definition of Done para el estado ACCEPTANCE` hasta el encabezado de CODE-REVIEW, separador incluido.
  - La introducción enumera `SPECIFY → … → VERIFY`.
  - El comentario de VERIFY dice «antes de avanzar a DELIVER».
  - Así `saneDodRepo`, IT-002, IT-003 e IT-005 migran sin `[NO MIGRADO]` (simulación).
- **Rechazadas:**
  - (a) Mantener la sección y cambiar las aserciones a exit 1: `saneDodRepo` dejaría de construir un árbol sano y caerían UT-021 a UT-024 e IT-007 a IT-009.
  - (b) Renombrar la sección a «DELIVER»: el `DELIVER_HEADING` solo reconoce «Criterios de Despliegue en Producción» y se mezclaría con el contenido de `deliver`.

### D-03 — `dod-template` queda intacto como prueba del legado // satisface: AC-1 (decisión del PO)

- **Elegida:** no tocar `dod-template`, que es la copia de la plantilla monolítica de los proyectos consumidores. UT-018c afirma que su sección `ACCEPTANCE` queda como único `[NO MIGRADO]`. Esto fija con un fixture real lo que decidió el PO. El fixture no contiene el literal `dod-story-acceptance` (NFR-1).
- **Rechazadas:**
  - (a) Quitarle también la sección: dejaría sin prueba el comportamiento `[NO MIGRADO]` de un consumidor real.
  - (b) Un fixture nuevo `dod-acceptance-legacy`: duplica a `dod-template` sin aportar cobertura.

### D-04 — La nota del PO va en un bloque de código de los README // satisface: AC-3, Regla-1

- **Elegida:** subsección en `docs/guardrails/README.md` y sección en `skills/story-delivery/README.md`, cada una con el criterio literal dentro de un bloque de código. `dod-story-deliver.md` no cambia (C-19). Ningún lector de DoD lee esos README como guardrail: `story-delivery` resuelve solo `dod-story-deliver.md` y `check` solo los `guardrails/dod-story-*.md`.
- **Rechazadas:**
  - (a) Línea comentada (`<!-- - [ ] … -->`) en `dod-story-deliver.md`: `story-delivery` la leería como criterio (Regla-1, ADR-0025).
  - (b) Incluirla en la semilla: ADR-0025 la declara opcional.
  - (c) Un archivo nuevo `docs/guides/…`: ADR-0025 fija los dos README como ubicación.

### D-05 — Verificar AC-2 por trazabilidad, sin eval nuevo // satisface: AC-2, AC-4

- **Elegida:** AC-2 no cambia código. La evidencia es la traza del criterio literal por la tabla 4a de `skills/story-delivery/SKILL.md` (fila 4, `confirmación`; «n» → ❌; `enforcement: error` → bloqueo sin escribir), registrada en `implement-report.md`. La ejecución de punta a punta es SMOKE-3 de la épica, tras STORY-219.
- **Rechazadas:**
  - (a) Un caso nuevo en `skills/story-delivery/evals/evals.json`: ese archivo lo reescribe STORY-219 (su C-3) y la historia declara «solo documentación».
  - (b) Agregar el criterio al DoD del repositorio para probarlo: cambiaría la política de entrega del propio framework, fuera de alcance.

### D-06 — Las pruebas fijan las plantillas de configuración contra `DOD_STAGES` // satisface: AC-1, Regla-2

- **Elegida:** UT-019b compara las claves de `guardrails.dod.story` de `sddf.config.yaml`, la `.template` y la `.example` con las etapas de `DOD_STAGES`. Detecta la deriva en los dos sentidos sin escribir el literal retirado.
- **Rechazadas:**
  - (a) Confiar solo en el grep de NFR-1: no detecta una etapa futura que se agregue a la tabla y falte en las plantillas.
  - (b) Afirmar la ausencia de la clave con su literal: viola NFR-1.

### D-07 — Regenerar `docs/index.md` en lugar de editarlo // satisface: NFR-2

- **Elegida:** tras borrar C-1, ejecutar `node skills/memory-system/scripts/memory-system.js index --root docs`. El índice es salida generada: editarlo a mano diverge del generador. Se revisa el diff: debe quitar la entrada del guardrail retirado; cualquier otra diferencia es deriva previa del índice y se anota en `implement-report.md`.
- **Rechazadas:**
  - (a) Borrar la línea a mano: el próximo `index` la reescribiría igual, pero el archivo quedaría distinto del generador entretanto.
  - (b) Dejarlo para STORY-222: `verify:links` fallaría por el enlace roto y NFR-2 no se cumpliría.

## Decisiones de complejidad justificada

- No se agrega código de producción: la retirada es borrar una entrada de una tabla y lo derivado se ajusta solo (D-01).
- Las únicas pruebas nuevas son UT-019b (D-06) y la de las cinco plantillas de `sddf-constitution`. Cada una cierra un acoplamiento que hoy solo protege el grep de NFR-1. Una alternativa más simple, el grep solo, no detecta la deriva inversa.

## Puntos de variación y degradación

- **Etapas del DoD:** el único punto de variación es `DOD_STAGES`. Las plantillas de configuración quedan atadas a ella por UT-019b, y las plantillas de `sddf-constitution` por su prueba de inventario.
- **Degradación del consumidor legado:** no hay dependencia externa. Ante la etapa legada, `check` informa y no aborta; `migrate` sale con 1 y no reemplaza el origen (comportamiento existente, D-01).

## Contratos de verificación

| # | Criterio | Método de verificación | Origen |
|---|---|---|---|
| V-1 | `DOD_STAGES` tiene seis etapas, sin `acceptance` | `node --test test/dod-story.test.js` (UT-001, UT-002) | AC-1 |
| V-2 | Las plantillas de `sddf-init` y `sddf.config.yaml` mapean exactamente esas etapas | UT-019b | AC-1 |
| V-3 | `sddf-constitution` tiene cinco plantillas DoD | `node --test test/sddf-constitution.test.js` | AC-1 |
| V-4 | Legado: «etapa desconocida» y `[NO MIGRADO]` | UT-023 y UT-018c | AC-1 (decisión del PO) |
| V-5 | Ningún archivo nombra el guardrail retirado | `git grep -n "dod-story-acceptance" -- skills scripts test docs/guardrails sddf.config.yaml` → código 1 | NFR-1 |
| V-6 | Los dos README muestran el criterio literal | `grep -c "El Product Owner aceptó la historia contra sus criterios de aceptación" docs/guardrails/README.md skills/story-delivery/README.md` → ≥ 1 en cada uno | AC-3 |
| V-7 | El DoD de entrega no contiene la nota | `git diff --quiet -- docs/guardrails/dod-story-deliver.md` y `grep -ci "product owner" docs/guardrails/dod-story-deliver.md` → 0 | AC-3, Regla-1 |
| V-8 | El README de `story-delivery` no nombra `ACCEPTANCE/DONE` ni `story-acceptance` | `grep -nE "ACCEPTANCE/DONE\|story-acceptance" skills/story-delivery/README.md` → código 1 | AC-2 |
| V-9 | El criterio del PO bloquea la entrega con «n» | traza por la tabla 4a de `skills/story-delivery/SKILL.md` en `implement-report.md`; SMOKE-3 en `epic-validate` | AC-2, AC-4 |
| V-10 | Gates en verde | `npm test` y `npm run verify:repository` → código 0 | NFR-2 |

## Risks / Trade-offs

- [Orden con STORY-219] → C-17 describe la precondición `VERIFY/DONE` y E2E-002 parte del estado que deja STORY-219. **Mitigación:** implementar esta historia después de STORY-219 (dependencia de la tarea inicial). Las dos se liberan en la misma versión (nota de la épica).
- [Cambio incompatible para consumidores] → un proyecto con la clave `acceptance` o una sección `ACCEPTANCE` verá avisos o un `migrate` con exit 1. **Mitigación:** decisión del PO; el bloque de CHANGELOG de la épica lo anuncia (`/epic-ship`).
- [`docs/index.md` con deriva previa] → regenerarlo puede arrastrar cambios de otras historias. **Mitigación:** revisar el diff y anotarlo (D-07).
- [Evals no ejecutados] → los cambios de C-4 y C-12 solo ajustan textos y conteos; `npm run test:eval` se ejecuta a criterio humano (AGENTS.md).

## Open Questions

Ninguna: la decisión sobre consumidores legados la tomó el PO (Notas de la historia, 2026-12-08).

## Autoevaluación (P9-P10)

- **Omisiones:** todos los archivos de la lista de la historia tienen componente (C-1 a C-17). Los acoplamientos fuera de la lista están en CR-001 y CR-002.
- **Ambigüedad:**
  - «Seis etapas» (AC-1) = cinco transiciones + `deliver`, igual que `DOD_STAGES`.
  - «Cinco» es el número de plantillas de `sddf-constitution`.
  - Ambos números se usan con ese significado en todo el diseño.
- **Nombres:** «etapa retirada», «criterio de aceptación del PO» y «comportamiento legado» se usan siempre con el mismo significado.
- **Estructura:** sin dependencias cíclicas. `DOD_STAGES` es la fuente única y las pruebas dependen de su contrato público, no de su estructura interna.

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: tres archivos fuera de la lista «Archivos de cambio» de la historia describen la etapa retirada y quedarían falsos:
  - `skills/sddf-constitution/README.md`, líneas 8, 38 y 62.
  - `skills/sddf-constitution/evals/evals.json`: «los seis docs/guardrails/dod-story-<etapa>.md» en cuatro contextos.
  - `skills/memory-system/evals/evals.json`: EV-001, «siete [CREADO]» y `creados: 7`; también TC-020 en `not_contains`.
- **Documento afectado**: design.md (C-4, C-12); story.md (lista de archivos)
- **Acción requerida**: incluirlos en esta historia (regla de veracidad de AGENTS.md). Solo cambian textos y conteos, sin casos nuevos.

### CR-002

- **Tipo**: dependencia
- **Descripción**: `docs/index.md:42` enlaza `guardrails/dod-story-acceptance.md`. Al borrar C-1, `verify:links` fallaría (NFR-2). El archivo no está en la lista de la historia ni en la de STORY-222.
- **Documento afectado**: design.md (C-18, D-07)
- **Acción requerida**: regenerar el índice con `memory-system index` en esta historia.

### CR-003

- **Tipo**: dependencia
- **Descripción**: esta historia parte del estado que deja STORY-219 en dos archivos. En `test/dod-story.test.js`, E2E-002 ya no tiene la fila de `story-acceptance` (CR-003 de STORY-219). En `skills/story-delivery/SKILL.md`, la precondición ya es `VERIFY/DONE` y C-17 la documenta. STORY-219 está hoy en `PLAN/DONE`, sin implementar.
- **Documento afectado**: tasks.md (orden)
- **Acción requerida**: la primera tarea comprueba que STORY-219 está implementada: `skills/story-acceptance/` no existe y `skills/story-delivery/SKILL.md` exige `VERIFY/DONE`. Si no lo está, se detiene antes de editar.
