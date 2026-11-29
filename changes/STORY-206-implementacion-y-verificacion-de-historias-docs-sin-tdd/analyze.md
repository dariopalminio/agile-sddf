---
type: analyze
id: STORY-206
slug: STORY-206-analyze-report
title: "Analyze: Implementación y verificación de historias docs sin TDD"
story: STORY-206
design: STORY-206
tasks: STORY-206
verdict: APPROVED
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
---

<!-- Referencias -->
[[STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd]]

# Reporte de Coherencia: Implementación y verificación de historias docs sin TDD

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo C, E

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 5/5 criterios cubiertos |
| Alineación tareas → diseño | ✓ | 23/23 tareas con diseño |
| Cobertura diseño → tareas | ⚠️ | 22/24 elementos con tarea (2 coberturas parciales: INC-001, INC-002) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ✓ | Listada, objetivo y restricciones respetados |
| Cumplimiento DoD — Fase PLAN | ⚠️ | 6/7 criterios ✓ |

⚠️ testcases.md no encontrado — la cobertura de ACs en casos de prueba se omitió (`/story-plan --only-tasks`).

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Historia docs por la vía ligera: sin tests, tabla «Verificación por tarea» y `verify-report.md` `APPROVED` con los comandos como evidencia | ✓ | D-1, D-2, D-3, D-4, D-7, D-9, D-10; flujo F-1 |
| AC-2 | `/story-implement` sin fase RED, aplica cada tarea y ejecuta su comando | ✓ | D-8 (0c.1b, delegación en `/story-implement-tasks`); flujo F-2 |
| AC-3 | Comando de T002 fallido al verificar → `NEEDS-CHANGES` y `IMPLEMENT/TODO` | ✓ | D-2, D-9 (defecto HIGH, `Archivo:Línea` = `—`), D-4 (convergencia del rework); flujo F-3 |
| AC-4 | T003 fuera del límite → aviso, TDD desde T003, `kind: docs` se conserva | ✓ | D-5 (clasificador, detección previa y posterior), D-6 (aviso, herencia), D-7; flujo F-4 |
| AC-5 | Comando de T002 fallido al implementar → fila con el obtenido, T002 sin `[x]`, sin `IMPLEMENT/DONE` | ✓ | D-2, D-3 (3d, gate `$VERIF_BLOQUEADA`), D-7; flujo F-5 |

Reglas y CNF: Regla-1 (D-3, D-8), Regla-2 (D-2…D-4, D-7), Regla-3 (D-9), Regla-4 (D-5, D-6); CNF-1 (D-12), CNF-2 (D-1, F-6, TC-018, TC-055, TC-014) y CNF-3 (contratos 14-16).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Proponer al PO las 3 rutas de README en `Archivos de cambio` | CR-002, D-13 | ✓ |
| T002 | Evals TC-015…TC-018 de `story-implement-tasks` (v1.5.0) | D-12 | ✓ |
| T003 | Evals TC-054, TC-055 de `story-implement` (v1.8.0) | D-12 | ✓ |
| T004 | Evals TC-012…TC-014 de `story-verify` (v1.4.0) | D-12 | ✓ |
| T005 | Sección «Vía ligera (kind: docs, ADR-0024)» con el texto común, el clasificador y el aviso | D-1, D-2, D-5, D-6, D-4 (excepción de desmarcado) | ✓ |
| T006 | `$STORY_KIND`, línea `Vía:` y herencia en 2c | D-3, D-6 | ✓ |
| T007 | Subpasos 3.0, 3a.1, 3a.2, 3c.L, 3c.V y cambios de 3d | D-3, D-4, D-5 | ✓ |
| T008 | Secciones del reporte, 4g, gate 4b, resumen, errores, Salida y Objetivo | D-3, D-7 | ✓ |
| T009 | 0c.1b y delegación en `story-implement` | D-8 | ✓ |
| T010 | Texto común copiado en `story-verify`, `$STORY_KIND` y Objetivo | D-2, D-9 | ✓ |
| T011 | Subpaso de comandos, 6b, 6c, 6d, 6e, 7b, Restricciones y Salida | D-9 | ✓ |
| T012 | Template de `verify-report.md` | D-10 | ✓ |
| T013 | READMEs de los tres skills | D-13, CR-002 | ✓ |
| T014 | FR-042 | D-11 | ✓ |
| T015 | FR-040 | D-11 | ✓ |
| T016 | FR-044 | D-11 | ✓ |
| T017 | Texto común idéntico | Contrato 6 | ✓ |
| T018 | Versiones e ids de los evals | Contrato 11 | ✓ |
| T019 | `story-code-review`, `story-acceptance` y DoD sin cambios | Contrato 13, Non-Goals | ✓ |
| T020 | Sin BOM ni U+FEFF | Contrato 14 | ✓ |
| T021 | `npm test` y `npm run verify:repository` | Contrato 15 | ✓ |
| T022 | Evals ejecutados a mano por el humano | Contrato 12 | ✓ |
| T023 | `graphify update .` | Contrato 16 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| `skills/story-implement-tasks/SKILL.md` | Componentes afectados, D-1…D-7 | T005, T006, T007, T008 | ✓ |
| `skills/story-implement-tasks/evals/evals.json` | D-12 | T002 | ✓ |
| `skills/story-implement/SKILL.md` | D-8 | T009 | ✓ |
| `skills/story-implement/evals/evals.json` | D-12 | T003 | ✓ |
| `skills/story-verify/SKILL.md` | D-2, D-9 | T010, T011 | ✓ |
| `skills/story-verify/assets/verify-report-template.md` | D-10 | T012 | ✓ |
| `skills/story-verify/evals/evals.json` | D-12 | T004 | ✓ |
| FR-040, FR-042, FR-044 | D-11 | T014, T015, T016 | ✓ |
| READMEs de los tres skills | D-13, CR-002 | T001, T013 | ✓ |
| Gramática `Verificación:` (STORY-205, D-3) | Componentes afectados (solo lectura) | — (contrato de entrada) | ✓ |
| ADR-0024 | Componentes afectados (solo lectura) | — (fuente) | ✓ |
| DoD, `story-code-review`, `story-acceptance` | Componentes afectados (solo lectura) | T019 | ✓ |
| `story.md` → los tres skills (`kind`) | Interfaces | T006, T009, T010 | ✓ |
| `tasks.md` → ejecutor y verify | Interfaces | T005, T010, T011 | ✓ |
| `/story-implement` → `/story-implement-tasks` | Interfaces | T009 | ✓ |
| `/story-implement-tasks` → `tasks.md` | Interfaces | T007 | ✓ |
| `/story-implement-tasks` → `implement-report.md` | Interfaces | T008 | ✓ |
| `implement-report.md` → herencia | Interfaces | T006 | ✓ |
| `git status --porcelain` → detección posterior | Interfaces | T007 | ✓ |
| `/story-verify` → `verify-report.md` | Interfaces | T011, T012 | ✓ |
| `/story-verify` → `fix-directives.md` | Interfaces | T011 | ✓ |
| `/story-verify` → `story.md` | Interfaces (sin cambios) | — (no requiere tarea) | ✓ |
| D-4: la re-comprobación corre con `N_pendientes = 0` (cambia el flujo de 2c y la entrada del Paso 4) | D-4 | T007 (solo el subpaso 3.0) | ⚠️ parcial (INC-001) |
| D-9: el subpaso de comandos corre «en todos los modos» | D-9 | T011 (sin los saltos directos al Paso 7) | ⚠️ parcial (INC-002) |

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:33` (**STORY-206**) |
| Objetivo de la historia alineado con la épica | ✓ | «Alcance», viñeta 2 (`epic.md:23`): `story-implement-tasks`, `story-implement` y `story-verify` implementan y verifican sin TDD con el comando de cada tarea como evidencia; cubre CS-5, CS-6 (FR-040, FR-042, FR-044), CS-7 y SMOKE-4 |
| Restricciones de la épica respetadas | ✓ | Va después de STORY-205 (Context, «Orden y coordinación»); ningún otro `story.md` de la épica declara estos tres `SKILL.md` ni los READMEs de CR-002; `/story-code-review` y `/story-acceptance` quedan fuera (Non-Goals, T019); cambio aditivo, sin BREAKING; evals antes que los `SKILL.md` (T002…T004 preceden a T005…T011) |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** C: diseño sin tarea
- **Descripción:** D-4 ejecuta la re-comprobación (3.0) aunque `N_pendientes = 0`. Eso contradice dos textos actuales de `skills/story-implement-tasks/SKILL.md`: el flujo de 2c, que dice «Paso 3 (solo si `N_pendientes > 0`)» (`:356` y `:358`), y la entrada del Paso 4, «directamente tras el pre-paso 2f cuando `N_pendientes = 0`» (`:585`). T007 añade el subpaso 3.0 «también con `N_pendientes = 0`», pero ninguna tarea nombra el ajuste de esas tres líneas. Sin él, el rework de AC-3 sin tareas pendientes saltaría al Paso 4 sin volver a ejecutar el comando de T002.
- **Archivo afectado:** `tasks.md` — sección «3. `/story-implement-tasks`», T007
- **Acción requerida:** añadir a T007 que, con `kind: docs`, el flujo de 2c (`:356`, `:358`) y la entrada del Paso 4 (`:585`) pasan por 3.0 aunque `N_pendientes = 0`.

### INC-002 [WARNING]

- **Tipo:** C: diseño sin tarea
- **Descripción:** D-9 ejecuta el subpaso de comandos «en todos los modos», pero `skills/story-verify/SKILL.md` tiene dos saltos directos al Paso 7: `--mode auto` sin pruebas configuradas (`:315`) y el modo manual sin `.tmp/story-verify/` (`:393`). T011 no los nombra, y en esos dos caminos una historia `docs` llegaría al veredicto sin sus comandos.
- **Archivo afectado:** `tasks.md` — sección «5. `/story-verify`», T011
- **Acción requerida:** añadir a T011 que esos dos saltos pasan antes por el subpaso «Comandos de verificación de `tasks.md` (solo `kind: docs`)».

### INC-003 [WARNING]

- **Tipo:** E: criterio DoD PLAN no cumplido
- **Descripción:** criterio «Si tasks.md existe DEBE contener únicamente tareas atómicas…» evaluado `⚠️`. T008 agrupa unas nueve ediciones independientes de `story-implement-tasks` (4a, 4d, 4e, 4f, 4g, 4b, resumen, «Manejo de errores», «Salida» y «Objetivo»). T011 agrupa ocho de `story-verify` (Paso 6, 6b, 6c, 6d, 6e, 7b, «Restricciones» y «Salida»). Cada una toca un solo archivo, pero mezcla el reporte con el gate. Una interrupción a mitad deja la tarea sin marcar y obliga a repetirla entera en la reanudación.
- **Archivo afectado:** `tasks.md` — T008 y T011
- **Acción requerida:** dividir T008 en (a) las secciones del reporte (4a, 4d, 4e, 4f) y (b) el gate 4b, 4g, el resumen, «Manejo de errores», «Salida» y «Objetivo». Dividir T011 en (a) el subpaso del Paso 6, 6b, 6c y 6d, y (b) 6e, 7b, «Restricciones / Reglas» y «Salida».

---

## Recomendaciones

1. **INC-001:** en `tasks.md`, T007, añadir «ajustar en 2c (`skills/story-implement-tasks/SKILL.md:356`, `:358`) y en la entrada del Paso 4 (`:585`) que, con `kind: docs`, el Paso 3.0 se ejecuta aunque `N_pendientes = 0`», y ampliar su verificación con `grep -c -F "aunque N_pendientes = 0" skills/story-implement-tasks/SKILL.md` → ≥ 2.
2. **INC-002:** en `tasks.md`, T011, añadir «los saltos al Paso 7 de `--mode auto` sin pruebas (`skills/story-verify/SKILL.md:315`) y del modo manual sin `.tmp/` (`:393`) pasan antes por el subpaso de comandos».
3. **INC-003:** en `tasks.md`, dividir T008 y T011 como indica la acción requerida, renumerar las tareas siguientes y actualizar las dependencias de T013…T016 y T020…T023.
4. **CR-001 y CR-002** (en `design.md`, no son hallazgos): CR-002 lo resuelve T001 con la confirmación del PO. CR-001 queda como riesgo aceptado hasta SMOKE-4 en `/epic-validate`.

Las tres son WARNING y no bloquean: se pueden aplicar con `/story-fix-plan STORY-206`.

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1…AC-5 en Gherkin: principal, dos alternativos y dos de error |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 5/5 ACs (tabla «Cobertura de Criterios de Aceptación») |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | D-1…D-13 con `// satisface:` en el título; «Componentes afectados» e «Interfaces» con columna de AC; flujos F-1…F-6 con su AC |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; la dependencia de `/story-code-review` y la superficie de los READMEs, registradas como CR-001 y CR-002 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (23 tareas) |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ⚠️ | WARNING | Todos los escenarios tienen tarea, pero T008 y T011 agrupan varias ediciones independientes (INC-003) |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: `testcases.md` no existe (`--only-tasks`) |
