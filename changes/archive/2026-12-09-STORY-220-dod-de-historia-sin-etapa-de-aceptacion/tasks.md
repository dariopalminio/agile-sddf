---
alwaysApply: false
type: tasks
id: STORY-220
slug: STORY-220-dod-de-historia-sin-etapa-de-aceptacion-tasks
title: "Tasks: DoD de historia sin etapa de aceptación"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-220
design: STORY-220
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-220-dod-de-historia-sin-etapa-de-aceptacion
---

<!-- Referencias -->
[[STORY-220-dod-de-historia-sin-etapa-de-aceptacion]]

Historia `kind: feat`, planificada con `--only-tasks` (sin `testcases.md`). La evidencia es `node --test`, el gate `npm run verify:repository` y los greps de los contratos V-1 a V-10 de `design.md`.

- El texto exacto de cada cambio sale de `design.md`: «Interfaces», sus subsecciones y D-01 a D-07.
- Dentro de cada grupo, primero se cambia la prueba que fija el contrato y después el archivo que la cumple.
- Ninguna tarea toca un archivo fuera de C-1 a C-19.
- Ninguna prueba escribe el literal `dod-story-acceptance` (NFR-1).
- Todo archivo editado queda en UTF-8 sin BOM y sin U+FEFF, con sus finales de línea originales.
- Los `evals.json` siguen siendo JSON válido.

## 1. Precondición: STORY-219 implementada (CR-003)

- [x] T001 Comprobar que STORY-219 está implementada antes de editar nada: `skills/story-acceptance/` no existe, `skills/story-delivery/SKILL.md` ya no dice «no está en ACCEPTANCE/DONE» y E2E-002 de `test/dod-story.test.js` no tiene la fila de `story-acceptance`. Si falla, detener la historia y reportarlo: C-17 y la prueba E2E-002 parten de ese estado (AC-2, CNF del orden con STORY-219). Verificación: `test ! -e skills/story-acceptance && ! grep -q "no está en ACCEPTANCE/DONE" skills/story-delivery/SKILL.md && ! grep -q "\['story-acceptance'" test/dod-story.test.js` → código 0

## 2. Tabla de etapas del DoD y sus fixtures (C-13, C-8, C-10)

- [x] T002 En `test/dod-story.test.js`, cambiar las pruebas de la tabla (fila «Pruebas» de Interfaces):
  - `STAGE_SLUGS` sin `acceptance` y el comentario de `saneDodRepo` con «seis DoD migrados».
  - UT-001: título «seis etapas» y lista esperada sin `acceptance`.
  - UT-002: cadena `['SPECIFY', 'PLAN', 'IMPLEMENT', 'CODE-REVIEW', 'VERIFY']`.
  - UT-005: título «seis destinos create».
  - IT-002: `creados: 6`.
  - IT-003: seis `[PRESERVADO]` y `preservados: 6`.
  - IT-008: `story-implement` en lugar de `story-acceptance`, tanto en el `write` como en el `assert.match`.

  Con el código aún sin cambiar, la suite falla (RED) (AC-1, Regla-2). Verificación: `node --test test/dod-story.test.js` → código 1
- [x] T003 En el mismo archivo, las pruebas del legado y del mapeo:
  - UT-018c (D-03): `created` igual a `STAGE_SLUGS` sin `deliver`. `plan.unmigrated` con un único encabezado que cumple `/ACCEPTANCE/` (mensaje «la etapa retirada queda [NO MIGRADO]»). Ningún `entry.slug` termina en `-acceptance`. Se conserva la comparación de criterios de IMPLEMENT.
  - UT-018e: quitar del origen en línea las líneas `'### ACCEPTANCE'`, `'- [ ] Criterio de acceptance'` y su línea vacía.
  - UT-019: `CONFIG` sin la línea `acceptance:` y `size` 6 en LF y CRLF.
  - UT-019b nueva (D-06): las claves de `readDodMapping` de `sddf.config.yaml`, `skills/sddf-init/assets/sddf.config.yaml.template` y `skills/sddf-init/assets/sddf.config.yaml.example` son exactamente `DOD_STAGES.map((s) => s.stage)`, en el mismo orden.
  - UT-023: el mapeo escrito suma `      acceptance: dod-story-po`, con la aserción `'../sddf.config.yaml — acceptance: etapa desconocida'` (decisión del PO).

  Depende de T002 (AC-1, Regla-2). Verificación: `grep -c "dod-story-acceptance" test/dod-story.test.js` → 0
- [x] T004 En `skills/memory-system/scripts/dod-story.js`, borrar la línea `transition('acceptance', 'ACCEPTANCE', 'error', ['story-acceptance']),` de `DOD_STAGES`. El comentario de la tabla dice «orden canónico SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY.», sin otros cambios de lógica (D-01) (AC-1). Verificación: `node -e "console.log(require('./skills/memory-system/scripts/dod-story.js').DOD_STAGES.map((s) => s.stage).join(','))"` → "specify,plan,implement,code-review,verify,deliver"
- [x] T005 [P] En `skills/memory-system/examples/dod-monolithic/docs/guardrails/dod-story-checklist.md`, `skills/memory-system/examples/dod-legacy/docs/policies/dod-story.md` y `skills/memory-system/examples/dod-custom/docs/guardrails/dod-story-checklist.md`, aplicar D-02:
  - Borrar desde `### Definition of Done para el estado ACCEPTANCE` hasta justo antes de `### Definition of Done para el estado CODE-REVIEW`, con su separador `---`.
  - La introducción de los tres archivos (líneas 18 y 19) termina en `… CODE-REVIEW → VERIFY):`, sin `ACCEPTANCE`.
  - El comentario de VERIFY dice «antes de avanzar a DELIVER».
  - `dod-template` no se toca (D-03).

  (AC-1, Regla-2). Verificación: `git grep -n "ACCEPTANCE\|acceptance" -- skills/memory-system/examples/dod-monolithic skills/memory-system/examples/dod-legacy skills/memory-system/examples/dod-custom` → código 1
- [x] T006 [P] En `skills/memory-system/references/dod-rules.md`:
  - Borrar la fila `acceptance` de la tabla de etapas.
  - Línea 24: «tras `VERIFY` viene `DELIVER`».
  - Línea 42: la lista de tokens termina en «`CODE-REVIEW` o `VERIFY`».
  - §3: `superseded-by` con «los seis slugs».
  - Al final de §2, una nota del legado: una clave `acceptance` en `guardrails.dod.story` se informa como «etapa desconocida». Una sección `ACCEPTANCE` de un monolítico queda `[NO MIGRADO]`. Las dos se borran a mano (decisión del PO, ADR-0025).

  (AC-1, NFR-1). Verificación: `git grep -n "story-acceptance\|siete\|ACCEPTANCE/" -- skills/memory-system/references/dod-rules.md` → código 1
- [x] T007 [P] En `skills/memory-system/evals/evals.json` (CR-001), ajustar los conteos:
  - EV-001: «seis [CREADO] guardrails/dod-story-<etapa>.md» y «creados: 6» en la descripción.
  - EV-001: `creados: 6` en `contains`.
  - TC-020: `creados: 6` en `not_contains`.

  Sin casos nuevos (Regla-2). Verificación: `node -e "const t = require('fs').readFileSync('skills/memory-system/evals/evals.json', 'utf8'); JSON.parse(t); process.exit(/creados: 7|siete \[CREADO\]/.test(t) ? 1 : 0)"` → código 0

## 3. Configuración sin la clave `acceptance` (C-6, C-7)

- [x] T008 [P] Borrar la línea `      acceptance: dod-story-acceptance` del bloque `guardrails.dod.story` en `sddf.config.yaml`, `skills/sddf-init/assets/sddf.config.yaml.template` y `skills/sddf-init/assets/sddf.config.yaml.example`, sin tocar el resto del archivo (AC-1, NFR-1). Verificación: `git grep -n "acceptance:" -- sddf.config.yaml skills/sddf-init/assets` → código 1
- [x] T009 Ejecutar la suite del DoD con la tabla, los fixtures y la configuración ya cambiados (GREEN). Depende de T002 a T005 y T008 (AC-1, Regla-2). Verificación: `node --test test/dod-story.test.js` → código 0

## 4. `sddf-constitution` y `sddf-init` (C-14, C-2, C-3, C-4, C-5)

- [x] T010 En `test/sddf-constitution.test.js`:
  - Quitar `'assets/dod-story/dod-story-acceptance.md'` de `requiredArtifacts`.
  - Agregar una prueba según la que `fs.readdirSync` de `skills/sddf-constitution/assets/dod-story` ordenado es exactamente `['dod-story-code-review.md', 'dod-story-implement.md', 'dod-story-plan.md', 'dod-story-specify.md', 'dod-story-verify.md']`.

  Con la plantilla aún presente, falla (RED) (AC-1). Verificación: `node --test test/sddf-constitution.test.js` → código 1
- [x] T011 Borrar la semilla con `git rm skills/sddf-constitution/assets/dod-story/dod-story-acceptance.md` (C-2). Depende de T010 (AC-1). Verificación: `node --test test/sddf-constitution.test.js` → código 0
- [x] T012 [P] En `skills/sddf-constitution/SKILL.md`, según la fila «Plantillas de `sddf-constitution`» de Interfaces:
  - «cinco» en lugar de «seis» en las líneas 43, 55, 280 y 284.
  - Borrar la fila ACCEPTANCE de la tabla del Paso 3.
  - La Salida dice `docs/guardrails/dod-story-{specify,plan,implement,code-review,verify}.md`.

  (AC-1). Verificación: `grep -c "seis\|acceptance" skills/sddf-constitution/SKILL.md` → 0
- [x] T013 [P] En `skills/sddf-constitution/README.md` y `skills/sddf-constitution/evals/evals.json` (CR-001):
  - README, línea 8: termina en «`code-review` y `verify`».
  - README, línea 38: «Cinco plantillas fuente …».
  - README, línea 62: `dod-story-{specify,plan,implement,code-review,verify}.md`.
  - `evals.json`: «los cinco docs/guardrails/dod-story-<etapa>.md» en los cuatro `context`.

  (AC-1). Verificación: `node -e "const fs = require('fs'); const e = fs.readFileSync('skills/sddf-constitution/evals/evals.json', 'utf8'); JSON.parse(e); const r = fs.readFileSync('skills/sddf-constitution/README.md', 'utf8'); process.exit(/los seis docs/.test(e) || /acceptance|Seis plantillas/.test(r) ? 1 : 0)"` → código 0
- [x] T014 [P] En `skills/sddf-init/SKILL.md`, la línea del informe de ejemplo pasa a `[CREADO]     docs/guardrails/dod-story-specify.md … dod-story-verify.md (5)` (C-5) (AC-1). Verificación: `grep -c "dod-story-verify.md (5)" skills/sddf-init/SKILL.md` → 1

## 5. Guardrails del repositorio y nota de aceptación del PO (C-15, C-16, C-1, C-18, C-19)

- [x] T015 En `docs/guardrails/README.md`, según su subsección de Interfaces (D-04):
  - La lista de skills del párrafo del transition guardrail termina en `story-verify`.
  - Borrar la fila `dod-story-acceptance.md` de «Transition guardrails».
  - «`/sddf-constitution` genera las cinco etapas desde sus plantillas.»
  - Nueva subsección `#### Aceptación del PO en el DoD de entrega`, bajo «Content guardrails del DoD». Lleva el criterio literal en un bloque de código (`- [ ] El Product Owner aceptó la historia contra sus criterios de aceptación`), el comportamiento de `/story-delivery` ante «n», la advertencia de no dejarla comentada en el DoD y el enlace a ADR-0025.

  (AC-3, Regla-1). Verificación: `grep -c "El Product Owner aceptó la historia contra sus criterios de aceptación" docs/guardrails/README.md` → ≥ 1
- [x] T016 Borrar `docs/guardrails/dod-story-acceptance.md` con `git rm` (C-1). En el índice deprecado `docs/guardrails/dod-story-checklist.md` (C-16), quitar la entrada de `superseded-by` y el wikilink de la etapa retirada, sin cambiar `removal` ni las fechas. Depende de T015 (NFR-1). Verificación: `git grep -n "dod-story-acceptance" -- docs/guardrails` → código 1
- [x] T017 Regenerar el índice de la wiki con `node skills/memory-system/scripts/memory-system.js index --root docs` (C-18, D-07). Revisar `git diff docs/index.md`: debe quitar la entrada del guardrail retirado. Cualquier otra diferencia se anota en `implement-report.md` como deriva previa del índice. Depende de T016 (NFR-2). Verificación: `git grep -n "guardrails/dod-story-acceptance" -- docs/index.md` → código 1
- [x] T018 Comprobar que el DoD de entrega no cambió y no contiene la nota (C-19, D-04) (AC-3, Regla-1). Verificación: `git diff --quiet HEAD -- docs/guardrails/dod-story-deliver.md && ! grep -qi "product owner" docs/guardrails/dod-story-deliver.md` → código 0

## 6. README de `story-delivery` (C-17)

- [x] T019 En `skills/story-delivery/README.md`, según su subsección de Interfaces:
  - «What it does»: «historia verificada».
  - Tabla «Precondición y bloqueos» con `VERIFY/DONE`.
  - «When to use» con `VERIFY/DONE` y el veredicto `APPROVED` de `story-verify`.
  - «Do NOT use it when» remite a `[[story-verify]]`.
  - Sección `--force` y su tabla con `VERIFY/DONE`.

  Depende de T001 (AC-2). Verificación: `grep -nE "ACCEPTANCE/DONE|story-acceptance" skills/story-delivery/README.md` → código 1
- [x] T020 En el mismo README:
  - Fila nueva en «Precondición y bloqueos»: el criterio de aceptación del PO respondido con «n» bloquea como DoD incumplido.
  - Sección nueva `## Aceptación del PO`, con el criterio literal en un bloque de código, el comportamiento ante «n», la advertencia de no comentarlo en `dod-story-deliver.md` y el enlace a `docs/guardrails/README.md` y a ADR-0025.

  Depende de T019 (AC-2, AC-3, Regla-1). Verificación: `grep -c "El Product Owner aceptó la historia contra sus criterios de aceptación" skills/story-delivery/README.md` → ≥ 1

## 7. Verificación final (V-1 a V-10)

- [x] T021 Trazar AC-2 y AC-4 (D-05, V-9) en `implement-report.md`:
  - El criterio literal no cita publicación ni despliegue, ni un comando entre backticks, ni un archivo. Por eso cae en la fila 4 (`confirmación`) de la tabla 4a de `skills/story-delivery/SKILL.md`.
  - «n» → ❌; con `enforcement: error`, el Paso 5 bloquea sin escribir `story.md`.
  - La ejecución de punta a punta es SMOKE-3 de la épica (AC-4), y `/story-verify` la registra con STORY-219 al menos en `VERIFY/DONE`.

  (AC-2, AC-4). Verificación: `grep -c "El Product Owner aceptó la historia contra sus criterios de aceptación" changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/implement-report.md` → ≥ 1
- [x] T022 Ejecutar el grep de NFR-1 (V-5). Depende de T003 a T017 (NFR-1). Verificación: `git grep -n "dod-story-acceptance" -- skills scripts test docs/guardrails sddf.config.yaml` → código 1
- [x] T023 Comprobar la codificación de los archivos cambiados: ninguno empieza con BOM ni contiene U+FEFF (lectura por bytes con Node) (NFR-2). Verificación: `node -e "const fs = require('fs'); const files = require('child_process').execSync('git diff --name-only --diff-filter=AM HEAD', { encoding: 'utf8' }).split('\n').filter(Boolean); process.exit(files.some((f) => fs.readFileSync(f).includes(Buffer.from([0xef, 0xbb, 0xbf]))) ? 1 : 0)"` → código 0
- [x] T024 Ejecutar la suite completa (NFR-2). Verificación: `npm test` → código 0
- [x] T025 Ejecutar el gate del repositorio y, después, `graphify update .` para mantener el grafo al día (NFR-2). Verificación: `npm run verify:repository` → código 0
