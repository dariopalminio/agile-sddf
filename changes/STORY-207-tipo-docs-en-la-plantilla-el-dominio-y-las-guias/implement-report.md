---
type: implement-report
id: STORY-207
slug: STORY-207-implement-report
title: "Implement Report: Tipo docs en la plantilla, el dominio y las guías"
story: STORY-207
created: 2026-11-29
updated: 2026-11-29
---

# Reporte de Implementación: Tipo docs en la plantilla, el dominio y las guías

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-207 |
| Total de tareas | 25 |
| Tareas completadas | 25 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-11-29 |

**Estado:** ✅ Implementación completa

La historia tenía 25 tareas pendientes (más de 20): el usuario confirmó continuar en una sola sesión. Las tareas no
generan pruebas de código: el cambio es Markdown, `evals.json` y un fixture. Los evals de T001 y T003 son la fase RED
de los dos skills (CNF-1) y se escribieron antes de cambiar sus `SKILL.md` (T006…T009).

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Evals TC-006…TC-009 de `story-creation`, v1.2.0 | ✓ completado | `skills/story-creation/evals/evals.json` |
| T002 | Fixture `STORY-903-fixture-kind-docs` | ✓ completado | `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md` (nuevo) |
| T003 | Eval TC-006 de `header-aggregation`, v1.3.0 | ✓ completado | `skills/header-aggregation/evals/evals.json` |
| T004 | Seed de la plantilla: `kind` con `docs` y las dos líneas opcionales | ✓ completado | `skills/story-creation/assets/story-template.md` |
| T005 | Copia por bytes del seed | ✓ completado | `docs/templates/story-template.md` |
| T006 | `story-creation` Paso 3: identificar archivos de cambio (D-4) | ✓ completado | `skills/story-creation/SKILL.md` |
| T007 | `story-creation` Paso 7: tabla de propuesta de `kind` y pregunta fija (D-5, D-6) | ✓ completado | `skills/story-creation/SKILL.md` |
| T008 | `story-creation`: línea `Archivos de cambio` (D-7) y línea del resumen (D-6) | ✓ completado | `skills/story-creation/SKILL.md` |
| T009 | `header-aggregation`: esquema canónico con `docs` (D-8) | ✓ completado | `skills/header-aggregation/SKILL.md` |
| T010 | Constitución §7 y §8, `updated:` | ✓ completado | `docs/constitution.md` |
| T011 | Espejo de §7 y §8 | ✓ completado | `docs/guides/skill-structural-pattern.md` |
| T012 | BR-007, `updated:` | ✓ completado | `docs/domains/domain.md` |
| T013 | NFR-009, `updated:` | ✓ completado | `docs/requirements/non-functional/NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos.md` |
| T014 | Filas `PLAN` e `IMPLEMENT` de la tabla de estados | ✓ completado | `docs/domains/domain-story-lifecycle.md` |
| T015 | «Tipos de Story»: viñeta Docs | ✓ completado | `docs/guides/flight-leves-model.md` |
| T016 | Nombres de ramas con `docs/` (y jerarquía de ramas, CR-004) | ✓ completado | `docs/guides/branching-strategy-sddf-git-flow.md` |
| T017 | Campos recomendados | ✓ completado | `docs/guides/organization-of-artifacts.md` |
| T018 | Guía de migración desde 1.x (D-11) | ✓ completado | `README.md` |
| T019 | CR-001: ruta del fixture en `Archivos de cambio` (confirmado por el PO) | ✓ completado | `changes/STORY-207-…/story.md` |
| T020 | Grep de AC-1: `0` líneas sin `docs` y `15` líneas | ✓ completado | — |
| T021 | Sin BOM ni U+FEFF | ✓ completado | — |
| T022 | Cambio aditivo | ✓ completado | — |
| T023 | `npm test` y `npm run verify:repository` | ✓ completado | — |
| T024 | Evals manuales solicitados al humano | ✓ completado (solicitado; ejecución real pendiente) | — |
| T025 | `graphify update .` | ✓ completado | `graphify-out/` (no versionado por esta historia) |

---

## Verificaciones ejecutadas

Todos los comandos se ejecutaron desde `REPO_ROOT` el 2026-11-29.

| Contrato | Comando | Resultado |
|---|---|---|
| 1 | Grep de AC-1 (`git grep -h …`) `\| grep -c -v -w docs` | `0` |
| 2 | Grep de AC-1 `\| wc -l` | `15` (13 medidas − `story-creation/SKILL.md:249` + 3 líneas nuevas de `story-creation`) |
| 3 | `grep -c -E "^\* \*\*Docs:\*\*.*skills/.*docs/templates/.*docs/guardrails/.*docs/policies/.*kind: docs" docs/guides/flight-leves-model.md` | `1` |
| 4 | Filas `PLAN` e `IMPLEMENT` de `domain-story-lifecycle.md` | `1` y `1` |
| 5 | `grep -c "^kind: <feat \| fix \| chore \| hotfix \| docs>" docs/templates/story-template.md` | `1` |
| 6 | Líneas `**Archivos de cambio:**` y `**Tamaño (ADR-0024):**` con su anotación `escritor:` | `1` y `1` |
| 7 | `git diff --no-index --quiet` entre las dos copias de la plantilla | código `0` |
| 8 | `node -e` sobre los 16 archivos de «Componentes afectados»: U+FEFF y U+FFFD | `0` archivos; además, 0 caracteres invisibles o bidi en los 19 archivos tocados y ningún cambio en el número de CR |
| 9 | `grep -c -F "docs/<STORY-NNN>-<slug>" docs/guides/branching-strategy-sddf-git-flow.md` | `1` |
| 10 | `node -e` sobre los dos `evals.json` | código `0`: `story-creation` 1.2.0 con TC-001…TC-009; `header-aggregation` 1.3.0 con TC-006, cuyo `input_path` existe |
| 12 | `npm test` | 580/580 pass, código `0` |
| 12 | `npm run verify:repository` | «Verificación determinista del repositorio aprobada», código `0` (incluye el smoke del tarball) |
| 13 | `git diff --stat -- changes/archive` y `git diff -- 'changes/*/story.md' \| grep -c "^[-+]kind:"` | vacío y `0` |
| 14 | `graphify update .` | código `0` |
| — | `npm run test:eval -- story-creation --only TC-006,TC-007,TC-008,TC-009 --dry-run` | código `0`: los 4 casos cargan y generan su prompt; no se invocó ningún runner |
| — | `npm run test:eval -- header-aggregation --only TC-006 --dry-run` | código `0`: el caso carga; no se invocó ningún runner |
| — | `npm pack --dry-run` | el fixture `STORY-903-fixture-kind-docs` entra en el tarball (`skills/` ya está en `files`) |

**No ejecutado (contrato 11, T024):** `npm run test:eval` real de los casos nuevos. Queda a criterio humano
(`AGENTS.md`, principio 14). Comandos sugeridos:

```bash
npm run test:eval -- story-creation --only TC-006,TC-007,TC-008,TC-009
npm run test:eval -- header-aggregation --only TC-006
```

Resultado de TC-006…TC-009 (`story-creation`) y TC-006 (`header-aggregation`): **pendiente**.

---

## Decisiones de implementación

Registradas en `design.md` (Registro de Cambios):

- **CR-003 — Fila 1 de D-5:** se redactó con la recomendación 1 de `analyze.md`: «`feat`, salvo que la necesidad
  declare una corrección (`fix`), una tarea técnica (`chore`) o una urgencia en producción (`hotfix`), como hoy; no
  propone `docs`». Fija `feat` como defecto (Regla-4) y evita que TC-009 falle con una propuesta `chore`. El contrato 2
  sigue en 15.
- **CR-004 — Jerarquía de ramas:** `docs/guides/branching-strategy-sddf-git-flow.md:35` añade `docs` a las ramas que
  cuelgan de `epic/` (recomendación 2 de `analyze.md`). No entra en el grep de AC-1.
- **Fixture STORY-903:** su cuerpo nombra también `alwaysApply` entre los campos que faltan, porque el fixture no lo
  tiene; la tarea T002 solo listaba `id`, `substatus`, `parent`, `created` y `updated`.
- **`story.md`:** con la confirmación del PO (T019), `Archivos de cambio` incluye la ruta del fixture: 16 archivos,
  2 `SKILL.md`.

Las recomendaciones 3 y 4 de `analyze.md` afectan a `testcases.md` (precondición de E2E-001) y a una frase de D-9; no
cambian el comportamiento y quedan sin aplicar (se aplicarían con `/story-fix-plan`).

---

## Cumplimiento DoD — Fase IMPLEMENT

`docs/guardrails/dod-story-implement.md` (`enforcement: error`), 24 criterios.

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de `story.md` pasan | ⚠️ | AC-1 y AC-2 verificados por los contratos 1–7 y 9. AC-3 y AC-4 dependen de TC-006…TC-009, que no se ejecutaron (a criterio humano) |
| 2 | Criterios no funcionales verificados | ⚠️ | CNF-2 (contrato 13) y CNF-3 (`npm test`, `verify:repository`) ✓. CNF-1: evals escritos antes de los `SKILL.md`; su ejecución manual está pendiente |
| 3 | El comportamiento coincide con `design.md` | ✓ | D-1…D-12, con CR-003 y CR-004 registrados |
| 4 | Sin regresiones | ✓ | `npm test` 580/580 y `verify:repository` con código 0 |
| 5 | Convenciones de `constitution.md` | ✓ | Markdown y JSON en español; UTF-8 sin BOM; layout fijo sin cambios |
| 6 | Sin código comentado ni `TODO` sin issue | ✓ | No se agregó código |
| 7 | Sin variables, imports ni funciones sin usar | ✓ | No aplica: no hay código |
| 8 | Linter y formateador sin errores | ✓ | `verify:repository` aprobado |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ✓ | No aplica: no se crearon skills |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ✓ | No aplica: no se crearon skills; el fixture nuevo entra en el tarball (`npm pack --dry-run`) |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | 0 caracteres invisibles o bidi y 0 URLs nuevas en los 19 archivos tocados; las reglas nuevas de `story-creation` no ejecutan comandos, no leen fuera de `REPO_ROOT` y solo proponen un valor que el usuario confirma |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | No aplica: no hay código |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ⚠️ | Deterministas ✓: `SKILL.md` de 371 y 165 líneas, `evals.json` válidos con `input_path` existente, sin rutas absolutas ni URLs. Semántica pendiente: «la historia de git muestra los evals antes que el `SKILL.md`» depende de cómo se haga el commit (no se hizo ninguno) |
| 15 | Skills críticos con `evals/evals.json` | ✓ | Los dos skills que cambian tienen casos nuevos (TC-006…TC-009 y TC-006) |
| 16 | Casos de prueba evaluados automáticamente (`skill-master`) | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement; `npm run test:eval` queda a criterio humano (`AGENTS.md`); el `--dry-run` valida que los 5 casos cargan |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 25/25 `[x]` |
| 18 | README o docs actualizados si cambian contratos | ✓ | El contrato de `kind` se documenta en la constitución, el dominio, NFR-009, `README.md` y cuatro guías |
| 19 | Decisiones no previstas documentadas en `design.md` | ✓ | CR-003 y CR-004 |
| 20 | CHANGELOG actualizado si aplica | ✓ | No aplica: `/epic-ship` escribe el bloque de EPIC-031 (D-12) |
| 21 | Build de CI pasa | ⚠️ | Requiere ejecución de CI — no evaluable por story-implement; el mismo gate (`verify:repository`) pasó localmente |
| 22 | Sin secretos ni credenciales | ✓ | Solo Markdown y JSON de evals |
| 23 | Variables de entorno documentadas | ✓ | No aplica: ninguna nueva |
| 24 | Despliegue reversible sin pérdida de datos | ✓ | Cambios de texto reversibles con `git revert` |

**Resumen:** 19/24 criterios ✓ (5 ⚠️, 0 ❌)

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Esta historia no genera tests de código: los casos nuevos son evals de skills (`evals.json`), que se ejecutan con
`npm run test:eval -- <skill>` a criterio humano.

Pasos recomendados:
1. Ejecutar los evals nuevos con los comandos de «Verificaciones ejecutadas»
2. Si algún caso falla, revisar `skills/story-creation/SKILL.md` (Paso 3 y Paso 7) o el fixture STORY-903
3. Consultar `design.md` (D-4…D-7, D-10) para verificar que la implementación respeta las interfaces definidas
4. Para que la historia de git muestre los evals antes que los `SKILL.md` (CNF-1), hacer primero un commit con los dos
   `evals.json` y el fixture
