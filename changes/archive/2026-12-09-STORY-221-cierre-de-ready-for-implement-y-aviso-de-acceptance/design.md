---
alwaysApply: false
type: design
id: STORY-221
slug: STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance-design
title: "Design: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-221
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
  - EPIC-033-retirar-estado-acceptance
---

<!-- Referencias -->
[[STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance]] · [[EPIC-033-retirar-estado-acceptance]] · [[workflow-de-historia-sin-acceptance]] · [[workflows-sin-estados-buffer]]

## Context

ADR-0025 ([[workflow-de-historia-sin-acceptance]], `ACCEPTED`, reemplaza a ADR-0022) fija en «Valores legados y ventanas» tres cambios que esta historia aplica a los skills:

1. **Aviso de `ACCEPTANCE/*`.** `skill-preflight` (Verificación 3b) emite un `[WARNING]` por cada `changes/*/story.md` activa con `status: ACCEPTANCE`, con destino `VERIFY/DONE`, sin escribir nada. Ventana: de 7.0.0 a 8.0.0. `epic.md` no se revisa.
2. **Cierre de la ventana de `READY-FOR-IMPLEMENT`.** Los dos ejecutores retiran el alias y rechazan `READY-FOR-IMPLEMENT/DONE`; `skill-preflight` deja de avisar de `READY-FOR-IMPLEMENT` y `READY-FOR-DEV`; `epic-analyze` deja de tratarlo como valor legado.
3. **`fix-directives.md` legado de aceptación.** Los ejecutores dejan de reconocer `based-on: acceptance-report.md`; ese archivo sigue activando el rework con la degradación existente (`[WARN] fix-directives.md sin based-on reconocible`, `Origen: desconocido`).

Además, ADR-0025 (decisión abierta n.º 5) saca `ACCEPTANCE` del orden de estados de `epic-analyze`: una hija en `ACCEPTANCE` cae en MAD-03, **sin** fila ni nota de valor legado. AC-4 y Regla-4 de la historia pedían una nota de valor legado; el diseño siguió al ADR aceptado (regla de autoridad: un ADR `ACCEPTED` solo se cambia con otro ADR), registró la contradicción en **CR-001** y la historia ya se alineó con ADR-0025 (CR-001 cerrado).

**Estado observado (2026-12-08, `git grep`):**

- `git grep -nE "READY-FOR-(IMPLEMENT|DEV|PLAN)" -- skills` devuelve 71 líneas en `skill-preflight`, `story-implement`, `story-implement-tasks`, `story-plan`, `story-analyze` y `epic-analyze`.
- `git grep -nE "ACCEPTANCE|story-acceptance|acceptance-report" -- skills/story-implement skills/story-implement-tasks skills/story-plan skills/epic-refine` devuelve 52 líneas: los dos ejecutores (gate, escritores de `fix-directives.md`, mapa `based-on`, ejemplos de lista blanca vacía, avisos que «no leen `acceptance-report.md`»), y `epic-refine/references/{int,sal}-corrections.md` (`ACCEPTANCE` en las listas de estados posteriores a `IMPLEMENT`). `story-plan` no tiene ninguna.
- Casos de eval afectados: `story-implement` TC-012, TC-013, TC-021, TC-046, TC-047, TC-049, TC-050, TC-052, TC-053; `story-implement-tasks` TC-008, TC-010, TC-013, TC-014; `story-plan` TC-001, TC-007, TC-010; `story-analyze` TC-001, TC-006; `skill-preflight` TC-008 a TC-012; `epic-analyze` TC-036.
- `test/` y `scripts/` no dependen de ninguno de estos textos: `npm test` no se ve afectado. `verify-eval-inventory.js` solo exige IDs `TC-NNN`, no IDs consecutivos.
- STORY-217 (ADR-0025) está en `CODE-REVIEW/DONE`, no entregada; la nota de dependencia de la historia pide planificar después de la entrega. ADR-0025 ya está `ACCEPTED` en el árbol: el diseño se apoya en él (ver Riesgos).

**Reparto con las historias hermanas:** STORY-219 retira `story-acceptance` como escritor de `fix-directives.md` y deja aquí la retirada del origen `acceptance-report.md` en los ejecutores (su design, riesgo de la línea 232). STORY-218 y STORY-222 cubren `docs/`; esta historia no toca `docs/`, `test/` ni `scripts/`.

## Goals / Non-Goals

**Goals:**

- `skill-preflight` avisa de cada `story.md` activa en `ACCEPTANCE/*` con destino `VERIFY/DONE`, y no avisa de `READY-FOR-*` ni de `changes/archive/` (AC-1, AC-2, AC-6, AC-7).
- `story-implement` y `story-implement-tasks` rechazan `READY-FOR-IMPLEMENT/DONE` sin escribir `story.md` (AC-3, AC-6).
- Los dos ejecutores dejan de nombrar `story-acceptance` y `acceptance-report.md`; un `based-on: acceptance-report.md` cae en el origen desconocido y el rework continúa (AC-5, Regla-5).
- `epic-analyze` saca `READY-FOR-IMPLEMENT` y `ACCEPTANCE` de su vocabulario: las dos caen en MAD-03 (AC-4 según ADR-0025, AC-6; ver CR-001).
- `story-plan`, sus README y los de `story-implement-tasks` dejan de nombrar `READY-FOR-*`; `epic-refine` deja de nombrar `ACCEPTANCE` (NFR-1, NFR-2).
- Los `evals.json` afectados usan el vocabulario nuevo y conservan los casos de rechazo y aviso (Regla-3, NFR-1, NFR-2).

**Non-Goals:**

- Migración automática (`memory-system migrate`) o alias `ACCEPTANCE/DONE` en `/story-delivery` (fuera de alcance de la historia y de ADR-0025).
- El rechazo de `ACCEPTANCE/DONE` en `/story-delivery` (SMOKE-2, segunda mitad): lo implementa STORY-219; aquí solo se verifica la cadena completa.
- `docs/`, plantillas, guías, diagramas y `CHANGELOG.md` (STORY-218, STORY-220, STORY-222 y `epic-ship`).
- Reinstalar `.claude/skills/` y `.github/skills/` (se hace al cerrar la épica).
- Ejecutar `npm run test:eval` (manual, a criterio humano).

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Verificación 3b de `skill-preflight` | modificar: alcance solo `changes/*/story.md`, señal única `ACCEPTANCE` → `VERIFY/DONE`, sin consultar `implement-report.md`; texto de «Cuándo usar» a 7.0.0 | `skills/skill-preflight/SKILL.md` | AC-1, AC-2, AC-6, AC-7, Regla-1, Regla-2 |
| C-2 | README de `skill-preflight` | modificar: bullet de status legados y «Cuándo usar» | `skills/skill-preflight/README.md` | AC-1, AC-2 |
| C-3 | Evals de `skill-preflight` | modificar TC-008, TC-009, TC-011, TC-012; borrar TC-010 | `skills/skill-preflight/evals/evals.json` | AC-1, AC-2, AC-7, Regla-3 |
| C-4 | Gate de estado y rework de `story-implement` (Paso 0c.2, 0c.3, 0c.4, resumen del Paso 0c, tabla de errores) | modificar: sin fila ni alias `READY-FOR-IMPLEMENT`, sin `$ENTRADA_LEGADO`, dos gates de rework, mapa `based-on` de dos valores, ejemplos neutros de lista blanca vacía | `skills/story-implement/SKILL.md` | AC-3, AC-5, AC-6, Regla-5 |
| C-5 | README de `story-implement` | modificar: estados admitidos, escritores, origen | `skills/story-implement/README.md` | AC-3, AC-5, NFR-2 |
| C-6 | Evals de `story-implement` | modificar TC-012, TC-013, TC-021, TC-046, TC-047, TC-049, TC-050, TC-053 y la `description` del archivo; borrar TC-052 | `skills/story-implement/evals/evals.json` | AC-3, AC-5, NFR-1, NFR-2 |
| C-7 | Gate 1d, 2c, 2e y 2f de `story-implement-tasks` | modificar: mismos cambios que C-4 en su vocabulario (1d, 2f.1, 2f.2, tabla de errores, sección de estados) | `skills/story-implement-tasks/SKILL.md` | AC-3, AC-5, AC-6, Regla-5 |
| C-8 | README de `story-implement-tasks` | modificar: estados admitidos y diagrama sin `READY-FOR-PLAN` | `skills/story-implement-tasks/README.md` | AC-3, AC-5, NFR-1 |
| C-9 | Evals de `story-implement-tasks` | modificar TC-008, TC-010, TC-013 y la `description`; borrar TC-014 | `skills/story-implement-tasks/evals/evals.json` | AC-3, AC-5, NFR-1, NFR-2 |
| C-10 | Madurez de historias hijas de `epic-analyze` (Paso 5c.1) | modificar: orden sin `ACCEPTANCE`, sin fila ni nota de valor legado; ejemplos de MAD-03 | `skills/epic-analyze/SKILL.md` | AC-4 (CR-001), AC-6 |
| C-11 | Evals de `epic-analyze` | modificar TC-036 | `skills/epic-analyze/evals/evals.json` | AC-4 (CR-001), AC-6 |
| C-12 | Guardia de cierre de `story-plan` | modificar: solo `PLAN/DONE` | `skills/story-plan/SKILL.md` | NFR-1 |
| C-13 | README de `story-plan` | modificar: diagrama sin `READY-FOR-PLAN`, fila de la guardia | `skills/story-plan/README.md` | NFR-1 |
| C-14 | Evals de `story-plan` | modificar TC-001, TC-007; borrar TC-010 | `skills/story-plan/evals/evals.json` | NFR-1 |
| C-15 | Evals de `story-analyze` | modificar TC-001, TC-006 | `skills/story-analyze/evals/evals.json` | NFR-1 |
| C-16 | Referencias de `epic-refine` | modificar: lista de estados posteriores a `IMPLEMENT` sin `ACCEPTANCE` | `skills/epic-refine/references/int-corrections.md`, `skills/epic-refine/references/sal-corrections.md` | NFR-2 |

No se crea ningún componente nuevo (P3): todas las conductas nuevas reutilizan mecanismos existentes (la Verificación 3b, el rechazo genérico del gate, la degradación de `based-on` y MAD-03).

## Interfaces

### I-1 — Línea de aviso de `skill-preflight` (C-1) // satisface: AC-1, AC-6, AC-7, Regla-1

```text
[WARNING] Status legado: <ruta relativa a REPO_ROOT> tiene status ACCEPTANCE — edítalo a mano a VERIFY/DONE (ADR-0025, la ventana termina en 8.0.0)
```

Texto literal de ADR-0025. Se conservan de la Verificación 3b actual: lectura del frontmatter, aviso de frontmatter ilegible, orden por ruta, severidad `[WARNING]`, ausencia de escritura y de línea de cierre, y la exclusión de `changes/archive/`.

Tabla de señal y destino nueva (sustituye a la de tres filas S1):

| Señal | Archivo | Destino |
|---|---|---|
| S1 | `changes/*/story.md` activo con `status: ACCEPTANCE` (cualquier `substatus`) | `VERIFY/DONE` |

- **Alcance:** solo `changes/*/story.md` hijos directos de `changes/`, excluido `changes/archive/`. `epic.md` deja de leerse (ninguna épica tuvo `ACCEPTANCE`).
- `READY-FOR-IMPLEMENT` y `READY-FOR-DEV` dejan de ser señal: con frontmatter legible no emiten nada, como cualquier otro valor no legado (AC-2).
- El texto de la regla nombra ADR-0025 y la ventana 7.0.0 → 8.0.0; deja de nombrar ADR-0022 y 6.0.0.

### I-2 — Gate de estado de los ejecutores (C-4, C-7) // satisface: AC-3, AC-6

Precondición válida (las dos copias):

| `status` | `substatus` | Motivo |
|---|---|---|
| `PLAN` | `DONE` | planificación aprobada por story-analyze |
| `IMPLEMENT` | `TODO` | rework devuelto por story-code-review o story-verify (señal de correcciones: fix-directives.md) |
| `IMPLEMENT` | `IN-PROGRESS` | reanudación |

- «Cualquier otro par se rechaza» queda sin enumeración de valores retirados: `READY-FOR-IMPLEMENT/DONE` y `READY-FOR-DEV/*` caen en el rechazo genérico.
- El mensaje de rechazo (`❌ La historia … no está en un estado válido para implementar`) lista solo los tres estados, sin la línea `READY-FOR-IMPLEMENT/DONE (valor legado…)`. El rechazo no escribe nada (comportamiento existente).
- Se borran: el párrafo «Valor legado de la ventana de transición», su tabla, el `[WARN] Valor legado…`, la variable `$ENTRADA_LEGADO` (también de la lista de variables del Paso 0c de `story-implement`) y las frases «también cuando vienen del valor legado» / «Con el valor legado se muestra el equivalente» de 0c.4, 2c, 2e y el bloque de inicio.
- `story-implement-tasks` línea 97 (sección de estados): se borra la frase de la ventana de ADR-0022.

### I-3 — Origen del rework (C-4, C-7) // satisface: AC-5, Regla-5

| `based-on` | `$REWORK_ORIGIN` | Línea `Origen:` |
|---|---|---|
| `code-review-report.md` | `/story-code-review` | `Origen: /story-code-review (code-review-report.md)` |
| `verify-report.md` | `/story-verify` | `Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify` |
| cualquier otro valor (incluido `acceptance-report.md`) o ausente | `null` + `[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido` | `Origen: desconocido` |

- La regla de la línea `Origen` pasa de «con `/story-verify` o `/story-acceptance`» a «con `/story-verify`», y el ejemplo de `story-implement-tasks` 2f.1 usa `/story-verify`.
- Escritores de `fix-directives.md` y de `round`: `story-code-review` y `story-verify` (ADR-0025) en todas las menciones (Objetivo, Posicionamiento, entradas, «Qué NO hace», reglas, 0c.3, 2f.1).
- Los avisos de `IMPLEMENT/TODO` sin directivas y la regla de 0c.3 dicen «no lee `verify-report.md`», sin `acceptance-report.md`.
- Lista blanca presente sin viñetas: la regla se conserva (`$WHITELIST = []` sin `[WARN]`); el ejemplo `Vacía: un rechazo de aceptación…` / «rechazo de `story-acceptance`» se sustituye por una descripción neutra («una sección sin ninguna viñeta»). ADR-0022 → ADR-0025 en esas citas.
- `acceptance-report.md` no se nombra en el SKILL: el comportamiento de AC-5 sale de la fila «cualquier otro valor» sin una rama propia (ADR-0025: «No hace falta alias»).

### I-4 — Clasificación de madurez de `epic-analyze` (C-10) // satisface: AC-4 (según ADR-0025, CR-001), AC-6

- Orden: `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`, más el terminal `CANCELED`.
- Se borran la fila `READY-FOR-IMPLEMENT (valor legado, anterior a 6.0.0)` y el párrafo «Nota de valor legado».
- La fila MAD-03 conserva su texto y amplía sus ejemplos: `(p. ej. BACKLOG, READY-FOR-VERIFY, READY-FOR-IMPLEMENT, ACCEPTANCE)`. La acción de MAD-03 («normalizar status/substatus al vocabulario de domain-story-lifecycle») no cambia.

### I-5 — Guardia de cierre de `story-plan` (C-12, C-13) // satisface: NFR-1

La guardia del Paso 5 restaura `PLAN/IN-PROGRESS` solo cuando `story.md` quedó en `PLAN/DONE` sin `verdict: APPROVED`. Se borran «o con `status: READY-FOR-IMPLEMENT` (valor anterior a 6.0.0)» (Paso 5 y `## Salida`) y «ni `READY-FOR-IMPLEMENT`» de la frase «story-plan nunca escribe…». El README borra la mención equivalente de su fila de la guardia y su diagrama usa `SPECIFY/IN-PROGRESS → SPECIFY/DONE` y `[story.md: SPECIFY/DONE]` en lugar de `READY-FOR-PLAN/DONE` (igual en el README de `story-implement-tasks`).

### I-6 — Listas de estados de `epic-refine` (C-16) // satisface: NFR-2

- `int-corrections.md`: F3 para `IMPLEMENT` + `DONE`, o `CODE-REVIEW`, `VERIFY`, `DELIVER`, `COMPLETED`.
- `sal-corrections.md`: «La historia de cierre está en `IMPLEMENT` o posterior (`CODE-REVIEW`, `VERIFY`, `DELIVER`, `COMPLETED`…)». Una historia en `ACCEPTANCE` cae en la fila existente «`status` fuera del workflow de historia», coherente con MAD-03.

### Evals: mapeo de casos

| Skill | Caso | Acción | Esperado nuevo | Satisface |
|---|---|---|---|---|
| `skill-preflight` | TC-008 | reescribir: `changes/STORY-201-x/story.md` en `ACCEPTANCE/DONE` y `changes/STORY-202-y/story.md` en `ACCEPTANCE/IN-PROGRESS` | `contains`: las dos líneas `Status legado: … tiene status ACCEPTANCE`, `edítalo a mano a VERIFY/DONE`, `ADR-0025`, `8.0.0`, `sin cambios`; `not_contains`: `[ERROR]`, `Guía de migración`, `ADR-0022` | AC-1, AC-6, AC-7, Regla-3 |
| `skill-preflight` | TC-009 | reescribir: historia activa `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` y épica activa `READY-FOR-DEV` | `contains`: `sin cambios`; `not_contains`: `Status legado`, `READY-FOR`, `[ERROR]` | AC-2 |
| `skill-preflight` | TC-010 | borrar (las épicas ya no se leen; TC-009 cubre la épica `READY-FOR-DEV`) | — | AC-2 |
| `skill-preflight` | TC-011 | reescribir: archivada `changes/archive/2026-05-01-STORY-150-z/story.md` en `ACCEPTANCE/DONE`, activa en `IMPLEMENT/DONE` | `not_contains`: `Status legado`, `[ERROR]` | AC-2, Regla-2 |
| `skill-preflight` | TC-012 | ajustar: `STORY-221-ok` pasa a `ACCEPTANCE/DONE` | sin cambio en `expected` | AC-1 |
| `story-implement` | TC-047 | reescribir como rechazo: `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` y `fix-directives.md` | `contains`: `no está en un estado válido para implementar`, los tres estados admitidos; `not_contains`: `Valor legado`, `Modo rework`; `story.md` sin cambios, sin subagentes | AC-3, AC-6 |
| `story-implement` | TC-052 | borrar (cubierto por TC-047) | — | AC-3 |
| `story-implement` | TC-053 | ajustar `READY-FOR-DEV`: lista de tres estados | `not_contains` suma `valor legado` | AC-3 |
| `story-implement` | TC-012, TC-013, TC-046 | ajustar: lista de tres estados | quitar `READY-FOR-IMPLEMENT/DONE` de `contains` y de la descripción | AC-3 |
| `story-implement` | TC-049 | reescribir como AC-5: `based-on: acceptance-report.md`, lista blanca sin viñetas | `contains`: `fix-directives.md sin based-on reconocible`, `Origen: desconocido`, `Modo rework`; `not_contains`: `/story-acceptance`, `vuelve a pasar` | AC-5, Regla-5 |
| `story-implement` | TC-021, TC-050 | ajustar: quitar `acceptance-report.md` del contexto y de `not_contains` (queda `verify-report.md`) | sin cambio de veredicto | NFR-2 |
| `story-implement` | `description` del archivo | reescribir los tramos de STORY-190/191 con dos gates y sin alias | — | NFR-1, NFR-2 |
| `story-implement-tasks` | TC-013 | reescribir como rechazo: `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` | `contains`: `no está en un estado válido para implementar`, los tres estados; `not_contains`: `Valor legado`; `story.md` y `tasks.md` sin cambios | AC-3, AC-6 |
| `story-implement-tasks` | TC-014 | borrar (cubierto por TC-013) | — | AC-3 |
| `story-implement-tasks` | TC-008 | ajustar: lista de tres estados | quitar `READY-FOR-IMPLEMENT/DONE` | AC-3 |
| `story-implement-tasks` | TC-010 | reescribir como AC-5: `based-on: acceptance-report.md` | `contains`: `sin based-on reconocible`, `Origen: desconocido`; `not_contains`: `/story-acceptance`; conserva «no edita story.md» | AC-5 |
| `story-implement-tasks` | `description` del archivo | igual que en `story-implement` | — | NFR-1, NFR-2 |
| `epic-analyze` | TC-036 | reescribir y renombrar (`historias-con-status-retirado-mad-03`): STORY-202 `READY-FOR-IMPLEMENT/DONE` y STORY-203 `ACCEPTANCE/DONE` | `contains`: `verdict: APPROVED`, `warnings: 2`, `MAD-03`, `Madurez de historias hijas: 1/3`, `STORY-202`, `STORY-203`; `not_contains`: `valor legado` | AC-4 (CR-001), AC-6 |
| `story-plan` | TC-001, TC-007 | quitar `READY-FOR-IMPLEMENT` de `not_contains` | — | NFR-1 |
| `story-plan` | TC-010 | borrar (TC-008 y TC-009 cubren la guardia de `PLAN/DONE`) | — | NFR-1 |
| `story-analyze` | TC-001, TC-006 | quitar `READY-FOR-IMPLEMENT` de `not_contains` | — | NFR-1 |

## Flujos clave

- **F-1 — Historia legada en `ACCEPTANCE` (AC-1, AC-7, SMOKE-2):** `/skill-preflight` → Verificación 3b lee el `status` de cada `changes/*/story.md` → `ACCEPTANCE` → línea I-1 → informe final `✓ Diagnóstico completado — sin cambios`. Después `/story-delivery` rechaza `ACCEPTANCE/DONE` sin cambiar `story.md` (STORY-219). El usuario edita a mano a `VERIFY/DONE`.
- **F-2 — Sin avisos retirados (AC-2):** historia activa en `READY-FOR-IMPLEMENT/DONE` → frontmatter legible con valor no legado → nada. Historia en `changes/archive/` → fuera del alcance → nada.
- **F-3 — Rechazo del alias (AC-3):** ejecutor → gate I-2 → par no admitido → mensaje con tres estados → detención sin escribir `story.md`, `.tmp/` ni código.
- **F-4 — Rework de origen retirado (AC-5):** `IMPLEMENT/TODO` + `fix-directives.md` con `based-on: acceptance-report.md` → modo rework por presencia del archivo → mapa I-3 sin coincidencia → `[WARN]` + `Origen: desconocido` → el rework continúa con las filas y la lista blanca del archivo.
- **F-5 — Épica con hijas en valores retirados (AC-4 según ADR-0025):** `/epic-analyze` → Paso 5c.1 → `READY-FOR-IMPLEMENT` y `ACCEPTANCE` fuera del orden → `no-clasificable` → dos MAD-03 (WARNING) → veredicto por la tabla del Paso 6.

## Decisions

### D-01 — Seguir ADR-0025 en `epic-analyze`, no AC-4 literal // satisface: AC-4, AC-6

- **Elegida:** `ACCEPTANCE` y `READY-FOR-IMPLEMENT` caen en MAD-03, sin nota de valor legado (ADR-0025, decisión n.º 5); CR-001 alineó AC-4 y Regla-4 con esta lectura.
- **Rechazadas:** (a) implementar AC-4 tal cual (`lista` + nota que lee `ACCEPTANCE` como `VERIFY/DONE`): contradice un ADR `ACCEPTED` y la alternativa que el propio ADR descartó, y obligaría a un ADR nuevo que lo reemplace. (b) Detener el diseño hasta que el PO decida: el ADR es posterior a la historia (commit `bafbddc3` frente a `c4e10eea`) y ya registra la decisión del usuario; detener no aporta información nueva.

### D-02 — Rechazo genérico, sin mensaje propio para `READY-FOR-IMPLEMENT` // satisface: AC-3, AC-6

- **Elegida:** borrar la fila y el alias; el par cae en «cualquier otro par se rechaza» con el mensaje existente.
- **Rechazadas:** (a) un mensaje específico («valor retirado en 7.0.0, edítalo a mano a …»): ADR-0025 dice que los `READY-FOR-*` quedan «ya sin aviso ni alias», y el destino depende de `implement-report.md`, una regla que se quiere retirar. (b) Conservar una línea en el mensaje que nombre el valor como no admitido: añade una mención que NFR-1 prohíbe fuera de los evals.

### D-03 — Origen de aceptación por degradación existente // satisface: AC-5, Regla-5

- **Elegida:** quitar `acceptance-report.md` del mapa de `based-on`; la fila «cualquier otro valor» ya produce `[WARN]` y `Origen: desconocido` sin detener el rework.
- **Rechazadas:** (a) una rama explícita para `acceptance-report.md` con un aviso propio: NFR-2 prohíbe nombrar `acceptance-report` en los SKILL, y ADR-0025 dice que no hace falta alias. (b) Rechazar el rework con un `fix-directives.md` de aceptación: rompe la regla «la única señal de rework es la presencia de `fix-directives.md`» (ADR-0008, reafirmada en ADR-0025).

### D-04 — Verificación 3b con una sola señal y solo `story.md` // satisface: AC-1, AC-2, Regla-1, Regla-2

- **Elegida:** reescribir la tabla con S1 = `story.md` activo en `ACCEPTANCE`, destino fijo `VERIFY/DONE`, sin leer `implement-report.md` ni `epic.md`.
- **Rechazadas:** (a) conservar la lectura de `epic.md`: ADR-0025 la excluye porque ninguna épica tuvo el valor; leerla añade un recorrido sin señal posible. (b) Destino según `acceptance-report.md`: descartado por ADR-0025 (toda historia en `ACCEPTANCE` ya pasó VERIFY). (c) Una verificación nueva (3c) junto a la 3b: duplicaría la lectura del frontmatter y el manejo del frontmatter ilegible.

### D-05 — Reescribir casos de eval en lugar de crear casos nuevos // satisface: Regla-3, AC-3, AC-5, NFR-1, NFR-2

- **Elegida:** convertir los casos de alias en casos de rechazo, los de origen de aceptación en casos de origen desconocido, y borrar los casos que quedan redundantes (preflight TC-010, `story-implement` TC-052, `story-implement-tasks` TC-014, `story-plan` TC-010).
- **Rechazadas:** (a) borrar todos los casos legados y crear otros nuevos: pierde fixtures probados y la trazabilidad a STORY-190/191 de sus contextos. (b) Conservar los casos como están con el esperado invertido sin borrar ninguno: deja pares de casos que prueban el mismo rechazo con fixtures casi iguales.

### D-06 — Quitar los `not_contains: READY-FOR-IMPLEMENT` de `story-plan` y `story-analyze` // satisface: NFR-1

- **Elegida:** borrar esas entradas: los casos ya exigen `PLAN/DONE` en `contains`, y ningún SKILL vuelve a nombrar el valor.
- **Rechazadas:** (a) conservarlas como «casos de rechazo»: no lo son (son caminos felices) y NFR-1 solo admite los de rechazo. (b) Sustituirlas por otra cadena retirada: sin un SKILL que la nombre, no protege nada.

### D-07 — Ejemplo neutro de lista blanca vacía // satisface: Regla-5, NFR-2

- **Elegida:** conservar la regla «sección presente sin viñetas → `[]` sin `[WARN]`» con un ejemplo neutro; TC-049 (`story-implement`) sigue ejercitándola con el `fix-directives.md` legado de aceptación.
- **Rechazadas:** (a) borrar la regla: un `fix-directives.md` legado de aceptación (AC-5) tiene esa sección vacía y volvería a emitir `[WARN]` de lista ausente. (b) Conservar el ejemplo de `story-acceptance`: viola NFR-2.

## Decisiones de complejidad justificada

- No se añade ningún componente, variable ni rama: todo el cambio es borrar alias, filas y menciones, y reutilizar el rechazo genérico, la degradación de `based-on` y MAD-03. La única pieza «nueva» es la fila S1 de 3b, que sustituye a tres filas.
- Los cambios de evals se agrupan en reescrituras (no casos nuevos) para que el inventario baje en cuatro casos sin perder cobertura: cada AC conserva al menos un caso (ver Contratos de verificación).
- Las dos copias del gate (C-4 y C-7) se editan por separado, como ya están: unificarlas en una referencia compartida sería un cambio de estructura fuera del alcance.

## Puntos de variación y degradación

- **8.0.0** retira el aviso de `ACCEPTANCE`: la fila S1 de 3b, su línea I-1 y TC-008/TC-011/TC-012 de `skill-preflight` son el único punto que cambia. La fecha queda escrita en la línea del aviso.
- **Frontmatter ilegible** en 3b: se conserva el `[WARNING] … frontmatter ilegible — status legado no evaluado` y el diagnóstico continúa (TC-012).
- **`fix-directives.md` con `based-on` retirado o ilegible:** degradación existente, nunca detiene (I-3).
- **`epic-analyze` con una hija en un valor retirado:** WARNING, no ERROR; el veredicto solo cambia si se superan 3 WARNING (tabla del Paso 6).

## Contratos de verificación

| # | Criterio | Método | Origen |
|---|---|---|---|
| V-1 | Verificación 3b avisa `ACCEPTANCE/*` con `VERIFY/DONE`, ADR-0025 y 8.0.0, sin escribir | Lectura de `skills/skill-preflight/SKILL.md` + TC-008 y TC-012 | AC-1, AC-6, AC-7, Regla-1, Regla-3 |
| V-2 | Sin aviso de `READY-FOR-*` ni de `changes/archive/` | TC-009 y TC-011 de `skill-preflight` | AC-2, Regla-2 |
| V-3 | Los dos ejecutores rechazan `READY-FOR-IMPLEMENT/DONE` sin escribir `story.md` | TC-047 (`story-implement`), TC-013 (`story-implement-tasks`) | AC-3, AC-6 |
| V-4 | `based-on: acceptance-report.md` → `[WARN]` + `Origen: desconocido`, rework continúa, sin `/story-acceptance` | TC-049 (`story-implement`), TC-010 (`story-implement-tasks`) | AC-5, Regla-5 |
| V-5 | `epic-analyze` clasifica `READY-FOR-IMPLEMENT` y `ACCEPTANCE` como MAD-03 sin nota | TC-036 de `epic-analyze` | AC-4 (CR-001), AC-6 |
| V-6 | `git grep -nE "READY-FOR-(IMPLEMENT\|DEV\|PLAN)" -- skills` solo devuelve líneas de casos de rechazo de los evals (`story-implement` TC-047, TC-053; `story-implement-tasks` TC-013; `skill-preflight` TC-009; `epic-analyze` TC-035, TC-036, TC-037) | Comando | NFR-1 |
| V-7 | `git grep -nE "ACCEPTANCE\|story-acceptance\|acceptance-report" -- skills/story-implement skills/story-implement-tasks skills/story-plan skills/epic-refine` solo devuelve TC-049 y TC-010 (aviso de origen desconocido) | Comando | NFR-2 |
| V-8 | `npm test` y `npm run verify:repository` pasan | Comandos | NFR-3 |
| V-9 | SMOKE-2 completo (preflight + rechazo de `/story-delivery`) | V-1 + evals de `story-delivery` de STORY-219, con STORY-219 al menos en `VERIFY/DONE` antes de `/story-verify` de esta historia | AC-7 |

Nota sobre V-6: TC-035 (`READY-FOR-DEV` en `not_contains`) y TC-037 (`READY-FOR-VERIFY`, que no casa la expresión) no cambian; TC-035 es un `not_contains` que protege que la épica no se lea como buffer, y se acepta como caso de rechazo. Si el revisor no lo admite, se quita esa entrada sin pérdida (la épica ya exige `PLAN/DONE`).

## Risks / Trade-offs

- [STORY-217 no está entregada (`CODE-REVIEW/DONE`) y la historia pide planificar después] → ADR-0025 ya está `ACCEPTED` en el árbol y es la fuente del diseño; si VERIFY de STORY-217 cambiara el ADR, se re-ejecuta `/story-design`. La implementación sí debe esperar a que STORY-217 llegue a `VERIFY/DONE`.
- [STORY-219 y esta historia tocan los mismos escritores de `fix-directives.md` desde lados distintos] → se entregan en la misma versión (7.0.0); entre una y otra, los ejecutores reconocen un origen que ningún gate escribe (inocuo, según el design de STORY-219).
- [Borrar cuatro casos de eval reduce el inventario] → cada AC conserva al menos un caso (V-1 a V-5); los borrados eran pares redundantes.
- [TC-035 de `epic-analyze` aparece en el grep de NFR-1] → ver nota de V-6.

## Open Questions

Ninguna técnica. La contradicción de AC-4 fue un CR (CR-001, cerrado), no una decisión aplazada: el diseño ya eligió seguir ADR-0025.

## Autoevaluación (P9-P10)

- **Omisiones:** los 7 AC, las 5 reglas y los 3 NFR tienen elemento y contrato de verificación. SMOKE-2 depende también de STORY-219 (V-9).
- **Ambigüedad:** AC-4 es ambiguo frente al ADR; resuelto por D-01 y CR-001.
- **Nombres:** «valor retirado» para `READY-FOR-*` y `ACCEPTANCE` en ejecutores y `epic-analyze`; «status legado» solo en la línea de `skill-preflight`, que conserva su prefijo `Status legado:` para no romper la forma de la Verificación 3b.
- **Estructura:** sin dependencias nuevas entre skills; cada componente cambia una sola responsabilidad (aviso, gate, origen, madurez, guardia, lista de estados).

## Registro de Cambios (CR)

### CR-001

- **Estado:** cerrado (2026-12-08)
- **Tipo:** inconsistencia (ambigüedad entre historia y ADR aceptado)
- **Descripción:** AC-4, Regla-4 y la nota «Decisión del PO (2026-12-08): decisión abierta n.º 5» piden que `epic-analyze` trate una hija en `ACCEPTANCE` como `lista` con una nota de valor legado leída como `VERIFY/DONE`, y afirman que ADR-0025 la registra. ADR-0025 decidió lo contrario: MAD-03 sin fila ni nota (tabla de decisiones abiertas, fila 5; «Valores legados y ventanas»), y descartó expresamente esa opción en «Alternativas consideradas».
- **Documento afectado:** `story.md`
- **Acción requerida:** antes de implementar, alinear `story.md` con ADR-0025: AC-4 → «la historia en ACCEPTANCE/DONE también queda no-clasificable y se reporta como hallazgo MAD-03»; Regla-4 → «`epic-analyze` trata `READY-FOR-IMPLEMENT` y `ACCEPTANCE` como `no-clasificable` (MAD-03), sin nota de valor legado»; nota del PO → remitir a la decisión n.º 5 de ADR-0025. Si el PO prefiere la nota de valor legado, hace falta un ADR nuevo que reemplace a ADR-0025, y este diseño (D-01, I-4, TC-036) se rehace.
- **Resolución:** el PO eligió alinear la historia con ADR-0025. `story.md` ya dice que la hija en `ACCEPTANCE/DONE` queda `no-clasificable` y se reporta como MAD-03 (AC-4); Regla-4 trata `READY-FOR-IMPLEMENT` y `ACCEPTANCE` como MAD-03 sin nota de valor legado, y la nota del PO remite a la decisión n.º 5 de ADR-0025. D-01, I-4, C-10, C-11, TC-036 y V-5 no cambian.

### CR-002

- **Estado:** cerrado (2026-12-08)
- **Tipo:** desviación de implementación (conflicto interno del diseño)
- **Descripción:** I-4 (línea 136) pide como ejemplo de la fila MAD-03 la lista `(p. ej. BACKLOG, READY-FOR-VERIFY, READY-FOR-IMPLEMENT, ACCEPTANCE)`, pero NFR-1 (`story.md:97`), V-6 (línea 240), D-02 (línea 191), CS-6 de `epic.md:96` y la decisión del PO (`story.md:111`) limitan las menciones de `READY-FOR-(IMPLEMENT|DEV|PLAN)` en `skills/` a los casos de rechazo de los evals. T020 (`tasks.md:70`) ejecuta ese grep excluyendo `evals.json` y exige código 1, en conflicto directo con el ejemplo de I-4.
- **Documento afectado:** `skills/epic-analyze/SKILL.md` (Paso 5c.1)
- **Acción requerida:** —
- **Resolución:** prevalece NFR-1 (criterio de la historia): la fila MAD-03 conserva los ejemplos `BACKLOG` y `READY-FOR-VERIFY` y suma `ACCEPTANCE`, sin `READY-FOR-IMPLEMENT` (`p. ej. BACKLOG, READY-FOR-VERIFY, ACCEPTANCE`). Pasan ambas verificaciones: T014 (`grep -cE "valor legado|VERIFY → ACCEPTANCE"` → 0) y T020 (grep de NFR-1 sin `evals.json` → 1).
