---
type: implement-report
id: STORY-213
slug: STORY-213-implement-report
title: "Implement Report: Sección opcional «Fuera de alcance» en la épica"
story: STORY-213
created: 2026-12-06
updated: 2026-12-06
---

# Reporte de Implementación: Sección opcional «Fuera de alcance» en la épica

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-213 |
| Total de tareas | 14 |
| Tareas completadas | 14 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-06 |

**Estado:** ✅ Implementación completa

La plantilla de épica (central y seed, idénticas byte a byte) declara `## Fuera de alcance` como sección opcional con la clave `fuera-de-alcance`, entre Alcance y Features/Historias. No se tocó el motor: `readTemplateContract`, `planEpicMigration`, `/epic-format-validation` y `/epic-creation` (Paso 5) ya trataban las secciones opcionales de forma genérica. Se actualizaron los tests que fijan el contrato de la plantilla, §9 del dominio, el texto de `/epic-creation` y sus evals, y se añadió una aclaración en `/epic-from-project-plan`.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos |
|---|---|---|---|
| T001 | Constantes `TEMPLATE_*`/`OPTIONAL_CLAVES`; UT-001 (≤ 49), UT-003, UT-003b, UT-020 | ✓ completado | `test/epic-template.test.js` |
| T002 | UT-023: la migración no inserta la opcional y conserva una existente | ✓ completado | `test/epic-template.test.js` |
| T003 | UT-003e: §9 declara `fuera-de-alcance` como opcional | ✓ completado | `test/epic-template.test.js` |
| T004 | RED: 5 fallos esperados (UT-003, UT-003b, UT-003e, UT-020, UT-023) | ✓ completado | — |
| T005 | Bloque de la sección en la plantilla central | ✓ completado | `docs/templates/epic-template.md` |
| T006 | Seed idéntico; 49 líneas, sin U+FEFF ni CR (verificado por bytes) | ✓ completado | `skills/epic-creation/assets/epic-template.md` |
| T007 | §9: fila `fuera-de-alcance` y marcador obligatoria/opcional | ✓ completado | `docs/domains/domain-epic-lifecycle.md` |
| T008 | GREEN: `test/epic-template.test.js` 35/35 | ✓ completado | — |
| T009 | TC-011, TC-012, TC-002 actualizado, versión 1.4.0 | ✓ completado | `skills/epic-creation/evals/evals.json` |
| T010 | JSON válido sin BOM; `verify-eval-inventory.js` exit 0 | ✓ completado | — |
| T011 | Paso 2: la plantilla v2 declara la opcional `fuera-de-alcance` | ✓ completado | `skills/epic-creation/SKILL.md` |
| T012 | Fase 3: las opcionales sin mapeo no se escriben | ✓ completado | `skills/epic-from-project-plan/SKILL.md` |
| T013 | `npm test` y `npm run verify:repository` | ✓ completado | — |
| T014 | `graphify update .` | ✓ completado | — |

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test test/epic-template.test.js` (antes de la plantilla) | 30 pass · 5 fail (RED esperado) |
| `node --test test/epic-template.test.js` (después) | 35 pass · 0 fail |
| `node scripts/verify-eval-inventory.js` | `[OK] Inventario de evals válido: 43 skills` |
| `npm test` | 615 pass · 0 fail |
| `npm run verify:repository` | `[OK] Verificación determinista del repositorio aprobada.` |

`npm run test:eval -- epic-creation` (TC-011, TC-012, TC-002) no se ejecutó: queda a criterio humano para ahorrar cuota (AGENTS.md).

## Notas

- Las copias de runtime (`.claude/`, `.codex/`, `.github/`, `.opencode/`, `.agents/`) no se editaron: se regeneran con `npx agile-sddf install`.
- La viñeta «Fuera de alcance:» de las Notas de EPIC-032 no se movió a la nueva sección (fuera de alcance de la historia).
