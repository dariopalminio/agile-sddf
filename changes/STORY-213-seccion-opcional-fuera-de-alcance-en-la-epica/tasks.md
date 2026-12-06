---
alwaysApply: false
type: tasks
id: STORY-213
slug: STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica-tasks
title: "Tasks: Sección opcional «Fuera de alcance» en la épica"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-213
design: STORY-213
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica
---

<!-- Referencias -->
[[STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica]]

## 1. Tests del contrato de plantilla — RED

- [x] T001 En `test/epic-template.test.js`: añadir `TEMPLATE_HEADINGS`, `TEMPLATE_CLAVES` (7 entradas, `Fuera de alcance`/`fuera-de-alcance` en 3.ª posición) y `OPTIONAL_CLAVES`; actualizar UT-001 (≤ 49 líneas), UT-003 (7 encabezados, 1 `sección opcional`), UT-003b (orden y guía «Opcional») y UT-020 (7 entradas, `obligatoria: false` solo en `fuera-de-alcance`) (D-3, AC-1, Regla-1)
- [x] T002 En el mismo archivo, añadir UT-023: `planEpicMigration` no inserta la sección en una épica v2 sin ella y conserva una existente tras Alcance, ambos con `changed === false` (D-3, AC-1, AC-2, Regla-2)
- [x] T003 En el mismo archivo, ampliar UT-003e: §9 de `domain-epic-lifecycle` tiene una fila con `` `fuera-de-alcance` `` y «opcional» (D-3, D-4, Regla-1)
- [x] T004 Ejecutar `node --test test/epic-template.test.js` y confirmar que T001–T003 fallan por la plantilla y §9 actuales (RED)

## 2. Plantilla y dominio — GREEN

- [x] T005 Insertar el bloque de D-1 (encabezado con marcador `sección opcional · clave: fuera-de-alcance · escritor: epic-creation`, guía, ejemplo, línea en blanco) entre `## Alcance` y `## Features/Historias` en `docs/templates/epic-template.md` (D-1, D-2, AC-1, Regla-1)
- [x] T006 Copiar byte a byte `docs/templates/epic-template.md` sobre `skills/epic-creation/assets/epic-template.md` y verificar por bytes que no hay U+FEFF ni CR (D-1, Riesgos)
- [x] T007 En `docs/domains/domain-epic-lifecycle.md` §9: fila `fuera-de-alcance` y aclaración de `sección obligatoria`/`sección opcional` en «Contrato por claves» (D-4, Regla-1, Regla-2)
- [x] T008 Ejecutar `node --test test/epic-template.test.js` y confirmar que pasa (GREEN)

## 3. Evals primero (principio 11) y skills

- [x] T009 En `skills/epic-creation/evals/evals.json`: añadir TC-011 (completa la sección en Paso 5) y TC-012 (responde `no`), actualizar TC-002 (`not_contains` `## Fuera de alcance`, `context` con la plantilla real), `version` 1.4.0 y `description` (D-6, AC-1, AC-2, Regla-3)
- [x] T010 Comprobar que `evals.json` es JSON válido sin BOM, con IDs únicos, y que `node scripts/verify-eval-inventory.js` termina con código 0 (D-6)
- [x] T011 En `skills/epic-creation/SKILL.md` (Paso 2, líneas 175-176): sustituir la frase «no hay secciones opcionales» por la descripción de D-5 (D-5, AC-1, AC-2, Regla-3)
- [x] T012 En `skills/epic-from-project-plan/SKILL.md` (Fase 3): aclarar que las secciones opcionales sin fila de mapeo no se escriben (D-5, AC-2)

## 4. Verificación

- [x] T013 Ejecutar `npm test` y `npm run verify:repository`; ambos terminan con código 0 (Contratos de verificación #5)
- [x] T014 Ejecutar `graphify update .` (AGENTS.md)
