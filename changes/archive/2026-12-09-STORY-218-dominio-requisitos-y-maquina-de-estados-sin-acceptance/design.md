---
alwaysApply: false
type: design
id: STORY-218
slug: STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance-design
title: "Design: Dominio, requisitos y máquina de estados sin ACCEPTANCE"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-218
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance
  - EPIC-033-retirar-estado-acceptance
---

<!-- Referencias -->
[[STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance]] · [[EPIC-033-retirar-estado-acceptance]] · [[workflow-de-historia-sin-acceptance]] · [[workflows-sin-estados-buffer]] · [[desglose-por-costo-total-y-tipo-docs]]

## Context

ADR-0025 ([[workflow-de-historia-sin-acceptance]], `ACCEPTED`, reemplaza a ADR-0022) retira el estado `ACCEPTANCE` y el skill `story-acceptance`: una historia en `VERIFY/DONE` pasa a `DELIVER` con `/story-delivery`, el rework tiene dos gates (`story-code-review` y `story-verify`) y FR-045 pasa a `deprecated` (decisión abierta 4). Esta historia alinea la documentación de autoridad con ese ADR. Es `kind: docs` (ADR-0024): sin `testcases.md`, cada tarea declara su comando de verificación.

Estado verificado en el filesystem (2026-12-08):

- STORY-217 está en `CODE-REVIEW/DONE` (no `COMPLETED`, como pedía su nota de dependencia), pero ADR-0025 ya está `ACCEPTED` en `docs/decisions/` y registrado en `docs/decisions/README.md` y `docs/index.md`: la precondición de los tres escenarios («ADR-0025 aceptado») se cumple.
- `git grep -nE "ACCEPTANCE|story-acceptance|acceptance-report|dod-story-release|dod-story-acceptance"` sobre `docs/architecture/state-machine.md docs/domains docs/requirements` devuelve 57 líneas en 19 archivos (incluido `docs/requirements/index.md`):
  - `state-machine.md`: diagrama (`VERIFY --> ACCEPTANCE`, tres transiciones desde `ACCEPTANCE`, `ACCEPTANCE --> CANCELED`), happy path, tabla de estados, fila de `story-acceptance` y precondición `ACCEPTANCE/DONE` de `story-delivery`.
  - `domain-story-lifecycle.md`: glosario (pipeline y rework), §4.1-§4.3, §5, §6 (`IN-PROGRESS`, `BLOCKED`), invariante 5, §8 (gate «Aceptación del PO»), §9 (`acceptance-report.md`).
  - `domain-state-management.md`: fase QUALITY, §5.3 (tres gates y `acceptance-report.md`), §6 (gate de aceptación de negocio).
  - `domain-skills-map.md`: fila de `epic-validate` (lee `acceptance-report.md`), fila de `story-verify` («antes de `story-acceptance`») y fila de `story-acceptance`. El mapa **no** tiene fila de `story-delivery`.
  - `domain.md`: flujo de historia (l. 107), «review, verify o acceptance» (l. 143) y la fila del DoD (l. 204), que nombra `acceptance` y el inexistente `dod-story-release.md`.
  - `domain-knowledge-artifacts.md:111`: fila del DoD con `(SPECIFY, PLAN, IMPLEMENT, ACCEPTANCE)` y ubicación `policies/` (el DoD vive en `docs/guardrails/`).
  - Requisitos: NFR-006 (workflow), NFR-017 (`story-acceptance` y la ruta inexistente `docs/policies/dod-story.md`), NFR-018 y FR-004 (`acceptance-report.md`), la línea `Categoría de origen` de FR-040 a FR-046 y el encabezado §2.1.7 de `docs/requirements/README.md` (`IMPLEMENT → ACCEPTANCE`), y FR-045 entero.
  - Ya permitidas por CNF-1: `docs/requirements/index.md:62` y `docs/requirements/README.md:272` (entradas que enlazan FR-045).
- Hay además menciones sin la palabra en mayúsculas que contradicen ADR-0025: «tres gates» (`state-machine.md:76`, `domain-skills-map.md:27`, `domain-state-management.md:132`), «revisión, verificación o aceptación» (`domain-state-management.md:131`), «evidencia de aceptación» (`domain.md:141-142`), `StoryStatus` «conjunto cerrado de 9 estados» y `ReworkEvent` «(revisión/verificación/aceptación)» (`domain-story-lifecycle.md`).
- Los archivos de cambio citan ADR-0022 ([[workflows-sin-estados-buffer]]) en 22 líneas, casi todas como **fuente vigente** del workflow; ADR-0022 está `SUPERSEDED` y ADR-0025 reafirma todo lo que no cambia (workflow de épica, rework sin estado propio, regla de la ronda).
- `skills/memory-system/scripts/requirements.js` (`fragmentIssues`) bloquea `migrate --from=requirements-fragmented` si un FR no tiene `status: active` y no admite claves fuera de `type, kind, id, slug, title, status, created, updated, related`. `renderCatalog` no muestra el `status`, así que el catálogo `docs/requirements/index.md` no cambia al deprecar FR-045.
- Precedente de retiro: `docs/guardrails/dod-story-checklist.md` (`status: deprecated` y nota bajo el título).
- `test/epic-validate-gateway.test.js` lee la línea `**Gateway de validación de épicas:**` de `state-machine.md`; esta historia no la toca. Ningún otro test lee los archivos de cambio.
- `updated:` existe en `state-machine.md`, `domain.md`, `domain-skills-map.md` y en los FR/NFR; no existe en `domain-story-lifecycle.md`, `domain-state-management.md` ni `domain-knowledge-artifacts.md`.

## Goals / Non-Goals

**Goals:**

- Describir en `state-machine.md` y en los cinco dominios el workflow `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`, con `VERIFY/DONE → DELIVER` ejecutada por `/story-delivery` y sin `story-acceptance` como skill vigente. // satisface: AC-1, Regla-1
- Actualizar NFR-006, NFR-017, NFR-018, FR-004 y la categoría 2.1.7 de FR-040 a FR-046 y su encabezado en `docs/requirements/README.md` para que terminen en `DELIVER`. // satisface: AC-2, Regla-1
- Dejar FR-045 en `status: deprecated` con una nota que remite a ADR-0025, sin borrarlo. // satisface: AC-2, Regla-2
- Corregir la fila del DoD de `domain.md` (`specify` … `verify` más `dod-story-deliver.md`) y toda otra referencia a un DoD del dominio para que nombre archivos vigentes de `docs/guardrails/`. // satisface: AC-3, Regla-3
- Que el grep de CNF-1 solo devuelva líneas permitidas. // satisface: CNF-1

**Non-Goals:**

- Guías, diagramas, README raíz y documentos de producto (STORY-222); la explicación de cómo añadir la aceptación del PO al DoD de entrega (STORY-220).
- Skills, scripts, tests, evals, plantillas, guardrails y `docs/policies/` (STORY-219 a STORY-221). En particular, **no** se amplía `fragmentIssues` (D-07) ni se borra `dod-story-acceptance.md` (STORY-220).
- Los ADR aceptados (inmutables), el cuerpo descriptivo de FR-045, las filas históricas del changelog y de Open Questions de `domain.md`, y `domain-epic-lifecycle.md`, que no menciona `ACCEPTANCE` (CR-001).
- Regenerar `docs/index.md` o `docs/requirements/index.md`: ningún `title` cambia.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Máquina de estados (nivel story) | modificar | `docs/architecture/state-machine.md` | AC-1, Regla-1 |
| C-2 | Ciclo de vida de la historia | modificar | `docs/domains/domain-story-lifecycle.md` | AC-1, Regla-1 |
| C-3 | Gestión de estados transversal | modificar | `docs/domains/domain-state-management.md` | AC-1, Regla-1 |
| C-4 | Mapa de skills | modificar | `docs/domains/domain-skills-map.md` | AC-1, Regla-1 |
| C-5 | Dominio general | modificar | `docs/domains/domain.md` | AC-1, AC-3, Regla-1, Regla-3 |
| C-6 | Artefactos de conocimiento | modificar | `docs/domains/domain-knowledge-artifacts.md` | AC-1, Regla-3 |
| C-7 | NFR-006 | modificar | `docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md` | AC-2 |
| C-8 | NFR-017 | modificar | `docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md` | AC-2, Regla-3 |
| C-9 | NFR-018 | modificar | `docs/requirements/non-functional/NFR-018-verificacion-demostrada-no-declarada.md` | AC-2 |
| C-10 | FR-004 | modificar | `docs/requirements/functional/FR-004-organizacion-de-artefactos-por-work-item.md` | AC-2 |
| C-11 | Categoría 2.1.7 de FR-040 a FR-044 y FR-046 | modificar (línea `Categoría de origen`; en FR-043 y FR-044 también la cita de ADR) | `docs/requirements/functional/FR-040-…`, `FR-041-…`, `FR-042-…`, `FR-043-…`, `FR-044-…`, `FR-046-…` | AC-2 |
| C-12 | FR-045 deprecado | modificar (frontmatter, nota bajo el título, categoría) | `docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md` | AC-2, Regla-2 |
| C-13 | Índice de requisitos | modificar (encabezado §2.1.7 y entrada de FR-045) | `docs/requirements/README.md` | AC-2, Regla-2 |

P3: no se crea ningún archivo; se reutilizan la estructura de cada documento, la forma de la fila de `story-verify` para la fila nueva de `story-delivery` (C-4) y el precedente `dod-story-checklist.md` para el retiro de FR-045. El vocabulario (gate, rework, ronda, valor legado, ventana) es el de ADR-0025 (P4).

## Interfaces

Contratos textuales que cada componente debe cumplir tras el cambio. «Fuente vigente» = `ADR-0025, [[workflow-de-historia-sin-acceptance]]` (D-02).

| Interfaz | Contrato | Satisface |
|---|---|---|
| Pipeline literal | `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED` en C-1 (happy path), C-2 (glosario, §4.1, fila «Happy path» de §4.3) y C-5 (State Models) | AC-1 |
| Diagramas Mermaid (C-1, C-2) | `VERIFY --> DELIVER : /story-delivery (confirmación humana)` sustituye a `VERIFY --> ACCEPTANCE : APPROVED`; se quitan `ACCEPTANCE --> DELIVER`, `ACCEPTANCE --> IMPLEMENT`, `ACCEPTANCE --> ACCEPTANCE` y (C-1) `ACCEPTANCE --> CANCELED`. El resto de transiciones no cambia | AC-1 |
| Tabla de transiciones por skill (C-1) | sin fila `story-acceptance`; `story-delivery`: precondición `` `VERIFY/DONE` (`--force` la omite) ``, salida `DELIVER/DONE` (con confirmación humana) | AC-1 |
| Nota de estado retirado (C-1 tras el happy path; C-2 tras §4.1) | `> El estado ACCEPTANCE y el skill story-acceptance se retiraron en 7.0.0 (ADR-0025, [[workflow-de-historia-sin-acceptance]]): una historia legada en ACCEPTANCE se edita a mano a VERIFY/DONE y /skill-preflight lo avisa hasta 8.0.0.` (con los valores en código en línea). Única forma admitida de nombrar `ACCEPTANCE` en dominio y arquitectura (CNF-1) | AC-1, CNF-1 |
| Rework | «dos gates» (`story-code-review`, `story-verify`); reportes `code-review-report.md` y `verify-report.md`; origen de `ReworkEvent` «(revisión/verificación)» | AC-1 |
| Fila nueva de `story-delivery` (C-4) | `| story-delivery | VERIFY/DONE, tras story-verify | story.md, docs/guardrails/dod-story-deliver.md, sddf.config.yaml (delivery-model) | story.md (solo status/substatus); delivery-report.md solo con --force y algún gate omitido | → DELIVER/DONE solo con confirmación humana · sin cambio si no se confirma o el DoD bloquea |` (con código en línea) | AC-1 |
| Fila de `epic-validate` (C-4) | en la columna «Lee», `verdict` de los `verify-report.md` de las historias dueñas (`--mode manual`), sin `acceptance-report.md` (decisión de EPIC-033, aplicada en el skill por STORY-219) | AC-1, CNF-1 |
| Fila del DoD en `domain.md` (C-5) | `` Criterios de terminado de cada etapa de historia: un transition guardrail por etapa (`specify` … `verify`) más `dod-story-deliver.md` (entrega). `` | AC-3, Regla-3 |
| Fila DoD en C-6 | ubicación `guardrails/`; estados `SPECIFY, PLAN, IMPLEMENT, CODE-REVIEW, VERIFY, DELIVER` | AC-1, Regla-3 |
| Categoría 2.1.7 (C-11, C-12, C-13) | `2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → DELIVER)`, idéntica en las 7 líneas `Categoría de origen` y en el encabezado `####` de C-13 | AC-2 |
| Frontmatter de FR-045 (C-12) | `status: deprecated` · `updated: <fecha de implementación>`; `title`, `slug`, `related: []` y las demás claves sin cambios; sin `superseded-by` | AC-2, Regla-2 |
| Nota de FR-045 (C-12) | bajo `# FR-045 — …`: `> **Deprecado (7.0.0).** ADR-0025 ([[workflow-de-historia-sin-acceptance]]) retiró el estado ACCEPTANCE y el skill story-acceptance sin reemplazo: una historia en VERIFY/DONE pasa a DELIVER con /story-delivery, y el equipo que exige la aceptación del Product Owner la añade como criterio de docs/guardrails/dod-story-deliver.md. Se conserva como registro.` | AC-2, Regla-2 |
| Entrada de FR-045 en C-13 | la línea existente más ` · deprecado (ADR-0025)` | AC-2 |
| `updated:` | fecha de implementación en los archivos que ya tienen el campo; no se añade donde no existe | trazabilidad |

## Decisions

### D-01 — Alcance cerrado a los 18 archivos de la historia // satisface: AC-1, AC-2, AC-3

- **Elegida:** modificar solo los archivos que lista la historia («Archivos de cambio»), corrigiendo en ellos también las menciones en minúscula o implícitas de `ACCEPTANCE` (tres gates, «aceptación» como gate, 9 estados), porque AC-1 pide que *describan* el workflow, no solo que el grep salga limpio.
- **Rechazadas:** (a) limitarse a las líneas que devuelve el grep de CNF-1: dejaría «tres gates» y «9 estados», que contradicen ADR-0025. (b) Ampliar a `domain-epic-lifecycle.md` y a las guías: son de STORY-222 o no mencionan `ACCEPTANCE` (CR-001).

### D-02 — ADR-0025 como fuente vigente del workflow // satisface: AC-1, AC-2, Regla-1

- **Elegida:** en los archivos de cambio, toda cita de ADR-0022 como *fuente vigente* del workflow, del rework o de la cola de listos pasa a `ADR-0025, [[workflow-de-historia-sin-acceptance]]` (C-1 l. 76, 161, 174, 191; C-2 l. 38, 39, 87, 166, 206; C-3 l. 135, 148, 181; C-4 l. 27; C-5 l. 108; C-7 l. 21; C-11 en FR-043 y FR-044). En las listas de referencias cruzadas (C-2 §11, C-3 §9) se añade la entrada de ADR-0025 y la de ADR-0022 queda como «reemplazado por ADR-0025».
- **Se conservan:** las filas históricas de `domain.md` (Open Questions resuelta del 2026-11-14 y changelog del 2026-11-14) y la cita de ADR-0022 dentro de FR-045 (registro deprecado).
- **Rechazadas:** (a) dejar ADR-0022: un ADR `SUPERSEDED` deja de ser vinculante y ADR-0025 reescribe lo que reafirma precisamente para ser la fuente única. (b) Citar ambos en cada lugar: ruido y dos fuentes aparentes para la misma regla.

### D-03 — Cómo se nombra el estado retirado // satisface: AC-1, CNF-1

- **Elegida:** una sola nota de estado retirado en C-1 (fuente canónica) y otra en C-2 (dominio del nivel story), con el destino `VERIFY/DONE` y la ventana hasta 8.0.0. En el resto, `ACCEPTANCE` desaparece sin mención.
- **Rechazadas:** (a) ninguna mención: un lector con una historia legada no encuentra en la fuente de autoridad qué hacer. (b) Mención en cada archivo: multiplica las excepciones de CNF-1 y repite ADR-0025.

### D-04 — Transición `VERIFY/DONE → DELIVER` y bloqueos // satisface: AC-1

- **Elegida:** en los diagramas, la flecha `VERIFY --> DELIVER` se etiqueta `/story-delivery (confirmación humana)`, porque no la escribe un veredicto `APPROVED` sino la confirmación final (ADR-0025). La precondición de `story-delivery` en tablas y en «Entrega forzada» (C-2 §4.3) pasa a `VERIFY/DONE`. Se eliminan las rutas «Rework por aceptación» y «Bloqueo en aceptación»; en §6 de C-2, `BLOCKED` pasa a «`VERIFY` principalmente (`story-verify` con `BLOCKED`)» y la invariante 5 a `VERIFY → VERIFY` (con `BLOCKED`), los dos únicos bloqueos que hoy escribe un skill en su propio estado.
- **Rechazadas:** (a) etiqueta `APPROVED`: sugiere un veredicto que `/story-delivery` no emite. (b) Borrar la invariante 5 en lugar de reescribirla: pierde la regla de que `BLOCKED` mantiene el estado, que sigue vigente para `VERIFY`.

### D-05 — Mapa de skills: fila de `story-delivery` // satisface: AC-1

- **Elegida:** quitar la fila de `story-acceptance`, cambiar «antes de `story-acceptance`» por «antes de `story-delivery`» en la de `story-verify`, añadir la fila de `story-delivery` (Interfaces) y retitular la frase de la sección como «la planificación, los dos gates y la entrega». En la fila de `epic-validate`, la evidencia manual sale solo de `verify-report.md`, según EPIC-033.
- **Rechazadas:** (a) solo borrar la fila: el mapa dejaría sin dueño la transición `VERIFY/DONE → DELIVER`, que AC-1 exige describir. (b) Dejar `acceptance-report.md` en `epic-validate` hasta que STORY-219 cambie el skill: viola CNF-1 y la épica ya fija el comportamiento.

### D-06 — Forma del retiro de FR-045 // satisface: AC-2, Regla-2

- **Elegida:** `status: deprecated` y nota bajo el título (Interfaces); cuerpo, `title`, `slug` y `related: []` intactos; categoría a `IMPLEMENT → DELIVER` como las otras seis (AC-2 la incluye). Sin clave `superseded-by`: ningún requisito lo reemplaza y `fragmentIssues` no la admite.
- **Rechazadas:** (a) cambiar el `title` a «(deprecado)»: obliga a regenerar `docs/index.md` y `docs/requirements/index.md` sin ganar información que la nota no dé. (b) Reescribir el cuerpo: borraría el registro del requisito que ADR-0025 manda conservar. (c) Borrar el archivo: lo descarta ADR-0025 (rompe enlaces).

### D-07 — `fragmentIssues` no se amplía // satisface: Regla-2

- **Elegida:** no tocar `skills/memory-system/scripts/requirements.js`. ADR-0025 deja a esta historia la decisión; se registra aquí y en Risks.
- **Motivo:** `migrate --from=requirements-fragmented` consolida en un SRS los fragmentos de un proyecto que adopta la memoria; este repositorio usa la disposición fragmentada y no ejecuta esa migración. Ampliar la regla es cambio de código con pruebas, fuera de una historia `kind: docs` y de sus archivos de cambio. `memory-system check` no valida el `status` de los requisitos, así que el gate no falla.
- **Rechazadas:** (a) admitir `status: deprecated` en `fragmentIssues`: exige decidir cómo se consolida un requisito deprecado en el SRS (¿se copia, se omite?) y nuevas pruebas; si hace falta, es una historia propia. (b) Mantener FR-045 `active`: contradice ADR-0025 y AC-2.

### D-08 — NFR-017 y NFR-018 // satisface: AC-2, Regla-3

- **NFR-017:** el criterio de verificación cambia `story-acceptance` (ACCEPTANCE) por `story-delivery` (DELIVER), que lee `dod-story-deliver.md` y bloquea la entrega con un criterio incumplido. En la descripción, la ruta inexistente `docs/policies/dod-story.md` pasa a `docs/guardrails/dod-story-<etapa>.md` (Regla-3: toda referencia a un DoD nombra un archivo vigente de `docs/guardrails/`).
- **NFR-018:** se quita `acceptance-report.md` de la lista sin añadir `delivery-report.md`, porque `story-delivery` solo lo escribe en una entrega forzada con gates omitidos; la evidencia de la entrega normal es el commit del cambio de estado.
- **Rechazadas:** (a) en NFR-017, solo borrar `story-acceptance`: dejaría sin gate de DoD la última transición escrita por un skill. (b) En NFR-018, listar `delivery-report.md`: afirmaría que toda entrega deja reporte, lo que es falso.

### D-09 — Referencias al DoD en el dominio // satisface: AC-3, Regla-3

- **Elegida:** la fila de `domain.md` enumera `specify` … `verify` más `dod-story-deliver.md` (Interfaces); la fila de C-6 corrige la ubicación a `guardrails/` y la lista de estados a `SPECIFY, PLAN, IMPLEMENT, CODE-REVIEW, VERIFY, DELIVER`. Ninguna nombra `dod-story-acceptance.md`, aunque el archivo siga existiendo hasta STORY-220.
- **Rechazadas:** (a) enumerar los siete archivos uno por uno: el patrón `dod-story-<etapa>.md` ya es la convención del documento. (b) Mantener `policies/` en C-6: es falso desde la división del DoD por etapa y Regla-3 lo prohíbe.

### D-10 — Fechas y changelog // satisface: trazabilidad

- **Elegida:** `updated:` a la fecha de implementación en los archivos que ya lo tienen; una fila nueva en el changelog de `domain.md`: `| <fecha> | Workflow de historia sin ACCEPTANCE (ADR-0025): entrega desde VERIFY/DONE, rework de dos gates. | — | — |`. La fila es un registro del changelog, permitido por CNF-1 como mención que presenta `ACCEPTANCE` como retirado y remite a ADR-0025.
- **Rechazada:** añadir `updated:` donde no existe: cambia el esquema de frontmatter de esos documentos sin pedirlo la historia.

### D-11 — Desfase temporal con los skills // satisface: Regla-1

- **Elegida:** la documentación describe ya el workflow de ADR-0025, aunque `story-delivery` y `epic-validate` sigan exigiendo `ACCEPTANCE/DONE` o leyendo `acceptance-report.md` hasta STORY-219. La autoridad es el ADR; la épica libera las cinco historias juntas en 7.0.0.
- **Rechazada:** esperar a STORY-219 para planificar esta: la épica la ordena antes, y documentar el comportamiento anterior a un ADR aceptado contradice Regla-1.

## Esquema de datos // satisface: AC-1, AC-2, AC-3

Cambios por archivo (el texto exacto de cada contrato está en «Interfaces»):

| Archivo | Cambios |
|---|---|
| C-1 `state-machine.md` | diagrama (D-04); happy path; nota de estado retirado (D-03); «rework de los dos gates» + fuente vigente (D-02); fila `ACCEPTANCE` fuera de la tabla de estados; fila `story-acceptance` fuera y precondición de `story-delivery`; fuentes de la sección épica y de «Fuentes de verdad» (D-02); `updated` |
| C-2 `domain-story-lifecycle.md` | glosario (pipeline, rework de dos gates); `StoryStatus` 8 estados; `ReworkEvent` (revisión/verificación); §4.1 + nota (D-03); §4.2 diagrama; §4.3 rutas (D-04); §5 sin fila `ACCEPTANCE`; §6 `IN-PROGRESS` y `BLOCKED`; invariantes 5 y 6; §8 gate «Aceptación del PO» → `DELIVER`, criterio opcional de `dod-story-deliver.md` con la confirmación final de `/story-delivery`; §9 sin `acceptance-report.md`; §10 y §11 (D-02) |
| C-3 `domain-state-management.md` | QUALITY `CODE-REVIEW → VERIFY`; §5.3 (revisión o verificación, dos gates, dos reportes, fuente); §5.5 fuente; §6: ejemplo «aceptación del PO» de revisión humana → «confirmación final de `/story-delivery`», y gate de aceptación de negocio → «criterio de aceptación del PO en `dod-story-deliver.md`, si el equipo lo exige»; §8 y §9 (D-02) |
| C-4 `domain-skills-map.md` | `epic-validate` (D-05); frase de la sección (D-02, D-05); `story-verify`; sin `story-acceptance`; fila `story-delivery`; `updated` |
| C-5 `domain.md` | State Models (pipeline + fuente + «`DELIVER` de story, mediante `story-delivery` desde `VERIFY/DONE` con confirmación»); Flow Catalog 3 («evidencia de verificación») y 4 («Fallos de review o verify»); fila del DoD (AC-3); changelog (D-10); `updated` |
| C-6 `domain-knowledge-artifacts.md` | fila DoD (D-09) |
| C-7 NFR-006 | pipeline y fuente (D-02); `updated` |
| C-8 NFR-017 | ruta del DoD y `story-delivery` (D-08); `updated` |
| C-9 NFR-018 | sin `acceptance-report.md` (D-08); `updated` |
| C-10 FR-004 | sin `acceptance-report.md`; `updated` |
| C-11 FR-040…044, 046 | categoría; FR-043 y FR-044 fuente (D-02); `updated` |
| C-12 FR-045 | `status: deprecated`, nota, categoría; `updated` |
| C-13 `requirements/README.md` | encabezado §2.1.7; entrada FR-045; `updated` |

## Flujos clave

**F-1 — Lo que un lector obtiene tras el cambio (AC-1):** consulta `state-machine.md` → `VERIFY/DONE` → `/story-delivery` (DoD de entrega, confirmación humana) → `DELIVER/DONE` → `/story-complete` → `COMPLETED/DONE`. Rechazo en `CODE-REVIEW` o `VERIFY` → `IMPLEMENT/TODO` + `fix-directives.md`.

**F-2 — Historia legada (AC-1):** el lector encuentra `ACCEPTANCE` en un `story.md` → la nota de C-1/C-2 le indica editarla a `VERIFY/DONE` y que `/skill-preflight` lo avisa hasta 8.0.0.

**F-3 — Orden de aplicación:** C-1 → C-2 → C-3 → C-4 → C-5 → C-6 (dominio, AC-1, AC-3) → C-7 a C-13 (requisitos, AC-2) → grep de CNF-1 → `npm run verify:repository` y `npm test`. Los componentes no dependen entre sí salvo por el texto común de Interfaces.

## Decisiones de complejidad justificada

- **Fila nueva de `story-delivery` en C-4 (D-05):** el mapa se completa «de forma incremental»; sin la fila, la única transición de historia escrita por un skill tras `VERIFY` quedaría sin dueño en el mapa.
- **Notas de estado retirado (D-03):** dos líneas en vez de ninguna, para que la fuente de autoridad responda qué hacer con un valor legado durante la ventana 7.0.0-8.0.0.
- **D-02 toca citas de ADR que no mencionan `ACCEPTANCE`:** una fuente vigente `SUPERSEDED` es la misma contradicción que AC-1 quiere eliminar; el coste es una sustitución de texto por cita.

## Contratos de verificación

| # | Criterio | Método de verificación | Origen |
|---|---|---|---|
| V-1 | Solo líneas permitidas: FR-045, `docs/requirements/index.md:62`, la entrada de FR-045 en `docs/requirements/README.md`, las dos notas de D-03 y la fila de changelog de D-10 | `git grep -nE "ACCEPTANCE\|story-acceptance\|acceptance-report\|dod-story-release" -- docs/architecture/state-machine.md docs/domains docs/requirements` | CNF-1 |
| V-2 | El pipeline literal aparece en C-1, C-2 (3 veces) y C-5 | `git grep -c "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED"` en esos archivos | AC-1 |
| V-3 | Ningún archivo de dominio ni C-1 nombra `story-acceptance` | `git grep -n "story-acceptance" -- docs/architecture/state-machine.md docs/domains` vacío | AC-1 |
| V-4 | `VERIFY/DONE` es la precondición de `/story-delivery` en C-1, C-2 y C-4, y el diagrama tiene `VERIFY --> DELIVER` | `git grep -n "VERIFY --> DELIVER"` (C-1, C-2) y lectura de las filas | AC-1 |
| V-5 | Sin «tres gates», «9 estados» ni «verificación o aceptación» en el dominio | `git grep -nE "tres gates\|9 estados\|verify o acceptance\|o aceptación rechaza" -- docs/architecture/state-machine.md docs/domains` vacío | AC-1 |
| V-6 | Las 7 líneas de categoría y el encabezado de C-13 terminan en `IMPLEMENT → DELIVER)` | `git grep -c "nivel L1 · IMPLEMENT → DELIVER)" -- docs/requirements` = 8 y `git grep "IMPLEMENT → ACCEPTANCE" -- docs/requirements` vacío | AC-2 |
| V-7 | FR-045 con `status: deprecated`, `title` sin cambios y nota que enlaza `[[workflow-de-historia-sin-acceptance]]` | lectura del frontmatter y `grep -n "workflow-de-historia-sin-acceptance"` | AC-2, Regla-2 |
| V-8 | NFR-006/017/018 y FR-004 sin `ACCEPTANCE` ni `acceptance-report.md`; NFR-017 nombra `story-delivery` y `docs/guardrails/` | grep por archivo | AC-2 |
| V-9 | `domain.md` nombra `dod-story-deliver.md` y no `dod-story-acceptance.md` ni `dod-story-release.md`; ninguna referencia a DoD del dominio apunta a `policies/` | `git grep -nE "dod-story-(acceptance\|release)\|DOD-.*policies/" -- docs/domains` vacío | AC-3, Regla-3 |
| V-10 | Fuente vigente: ningún archivo de cambio cita ADR-0022 como fuente salvo las filas históricas de `domain.md`, FR-045 y la entrada «reemplazado» de §11/§9 | `git grep -n "workflows-sin-estados-buffer\|ADR-0022"` sobre los archivos de cambio y revisión de cada línea | AC-1, D-02 |
| V-11 | Gate verde (incluye `check-doc-links` y `test/epic-validate-gateway.test.js`) | `npm run verify:repository` y `npm test`, salida 0 | gate del repositorio |
| V-12 | Los archivos tocados sin BOM ni U+FEFF y sin CR añadidos | comprobación por bytes con Node | memoria del proyecto |
| V-13 | Ningún cambio fuera de C-1 a C-13 (salvo los artefactos de la historia) | `git status --porcelain` | Non-Goals |

## Risks / Trade-offs

- [La documentación describe `VERIFY/DONE → DELIVER` mientras `story-delivery` aún exige `ACCEPTANCE/DONE`] → desfase aceptado hasta STORY-219 (D-11); la épica se libera entera en 7.0.0.
- [FR-045 `deprecated` bloquea `migrate --from=requirements-fragmented`] → decidido no ampliar (D-07); el repositorio no ejecuta esa migración y el gate no lo valida.
- [Wikilink nuevo sin resolver] → `[[workflow-de-historia-sin-acceptance]]` ya resuelve en `docs/index.md`; `check-doc-links` lo comprueba (V-11).
- [Romper la línea canónica del gateway de épicas en C-1] → no se edita esa línea; V-11 corre su test.
- [U+FEFF o CR introducidos al editar] → V-12.

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → C-1 a C-6, D-01 a D-05, D-11, V-1 a V-5, V-10. AC-2 → C-7 a C-13, D-06, D-08, V-6 a V-8. AC-3 → C-5, C-6, D-09, V-9. Regla-1 → D-02, D-11. Regla-2 → D-06, D-07. Regla-3 → D-08, D-09. CNF-1 → D-03, D-10, V-1.
- **Ambigüedad:** «describen el workflow» se concreta por archivo en el esquema de datos; «la ejecuta `/story-delivery`» se concreta en la etiqueta del diagrama, la precondición y la fila del mapa.
- **Nombres:** «gate», «rework», «valor legado», «ventana» y «confirmación final» se usan como en ADR-0025; la fuente vigente se cita siempre como `ADR-0025, [[workflow-de-historia-sin-acceptance]]`.
- **Estructura:** sin ciclos; cada componente es un documento con una sola razón de cambio (su descripción del workflow); el texto compartido vive en Interfaces.

## Registro de Cambios (CR)

### CR-001

- **Tipo:** dependencia
- **Descripción:** `docs/domains/domain-epic-lifecycle.md` (l. 38, 80, 250, 261) cita ADR-0022 como fuente vigente del workflow de épica. No menciona `ACCEPTANCE` ni figura en los archivos de cambio de ninguna historia de EPIC-033.
- **Documento afectado:** design.md (D-01, D-02).
- **Acción requerida:** ninguna en esta historia. Propuesta aparte: actualizar esas citas a ADR-0025, que reafirma el workflow de épica.

### CR-002

- **Tipo:** dependencia
- **Descripción:** la nota de dependencia de la historia pide planificarla con STORY-217 en `COMPLETED`; STORY-217 está en `CODE-REVIEW/DONE`, pero ADR-0025 ya está `ACCEPTED` y registrado, que es la precondición real de los tres escenarios.
- **Documento afectado:** story.md (notas).
- **Acción requerida:** ninguna para planificar. Implementar sin depender de cambios posteriores de STORY-217 en ADR-0025 (inmutable desde `ACCEPTED`).
