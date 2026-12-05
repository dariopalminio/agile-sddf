---
type: testcases
id: STORY-207
slug: STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias-testcases
title: "Test Cases: Tipo docs en la plantilla, el dominio y las guías"
story: STORY-207
created: 2026-11-28
updated: 2026-11-28
related:
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias]]

# Casos de Prueba: Tipo docs en la plantilla, el dominio y las guías

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 0 |
| IT   | 5 |
| API  | 0 |
| E2E  | 5 |
| EV   | 5 |
| CON  | 2 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| E2E-001 | End-to-End | Los documentos que enumeran `kind` nombran `docs` | Los 11 archivos de D-9/D-11 y `header-aggregation` actualizados | Se ejecuta el grep de AC-1 con `git grep -h` y se filtra con `grep -c -v -w docs`; se lee «Tipos de Story» y las filas `PLAN`/`IMPLEMENT` de `domain-story-lifecycle` | El filtro da `0` y el grep da `15` líneas; «Tipos de Story» tiene `* **Docs:**` con `skills/`, `docs/templates/`, `docs/guardrails/`, `docs/policies/` y `kind: docs`; la fila `PLAN` nombra `kind: docs`, `testcases.md` y «comando de verificación», y la fila `IMPLEMENT`, `kind: docs`, «fase RED» y «comando de verificación» (contratos 1–4) | AC-1, Regla-1, Regla-2, T020 |
| E2E-002 | End-to-End | La plantilla admite `docs` y las líneas de ADR-0024 | Seed y copia del proyecto actualizados | Se abre `docs/templates/story-template.md` | `kind: <feat \| fix \| chore \| hotfix \| docs>`; la línea `**Archivos de cambio:**` lleva `escritor: defecto · autoría manual` y la línea `**Tamaño (ADR-0024):**`, `escritor: autoría manual`; `skills/story-creation/assets/story-template.md` es idéntico (contratos 5–7) | AC-2, Regla-5, T004, T005 |
| E2E-003 | End-to-End | `/story-creation` propone `docs` para una necesidad de `docs/guides/` | Una necesidad que cita `docs/guides/branching-strategy-sddf-git-flow.md` y `docs/guides/organization-of-artifacts.md` | El usuario ejecuta `/story-creation` y acepta la propuesta del tipo | La pregunta (o el resumen) muestra `feat \| fix \| chore \| hotfix \| docs` con `propuesto: docs`; el `story.md` tiene `kind: docs` y `- **Archivos de cambio:**` con las dos rutas; no tiene `Tamaño (ADR-0024)` | AC-3, Regla-4, D-5 fila 3, D-6, D-7 |
| E2E-004 | End-to-End | Necesidad fuera del límite: `skills/story-split/SKILL.md` | Una necesidad que cambia `skills/story-split/SKILL.md` | El usuario ejecuta `/story-creation` y llega a la pregunta del tipo | `docs` está entre las opciones, la propuesta es `feat` y se muestra `docs no se propone: skills/story-split/SKILL.md sale del límite de docs (ADR-0024)`; `story.md` con `kind: feat` | AC-4 (fila 1), Regla-2, D-5 fila 2 |
| E2E-005 | End-to-End | Necesidad fuera del límite: `docs/policies/validation-contract-policy.md` | Una necesidad que cambia `docs/policies/validation-contract-policy.md` | El usuario ejecuta `/story-creation` y llega a la pregunta del tipo | `docs` está entre las opciones, la propuesta es `feat` y el motivo nombra `docs/policies/validation-contract-policy.md … sale del límite de docs`; `story.md` con `kind: feat` | AC-4 (fila 2), Regla-2, D-5 fila 2 |
| EV-001 | Eval | `story-creation` TC-006: necesidad solo de guías | `skills/story-creation/evals/evals.json` v1.2.0 | `npm run test:eval -- story-creation` (manual) | TC-006 en pass: `contains` `kind: docs`, `feat \| fix \| chore \| hotfix \| docs`, `**Archivos de cambio:**`, `` `docs/guides/organization-of-artifacts.md` ``; `not_contains` `kind: feat`, `Tamaño (ADR-0024)` | AC-3, CNF-1, D-10, T001, T024 |
| EV-002 | Eval | `story-creation` TC-007: `skills/story-split/SKILL.md` | Ídem | Ídem | TC-007 en pass: `contains` `kind: feat`, la enumeración y `sale del límite de docs`; `not_contains` `kind: docs` | AC-4, CNF-1, D-10, T001 |
| EV-003 | Eval | `story-creation` TC-008: `docs/policies/validation-contract-policy.md` | Ídem | Ídem | TC-008 en pass: mismos `contains`/`not_contains` que EV-002 | AC-4, CNF-1, D-10, T001 |
| EV-004 | Eval | `story-creation` TC-009: necesidad sin archivos identificables (fail-safe) | Ídem | Ídem | TC-009 en pass: `contains` `kind: feat` y la enumeración; `not_contains` `kind: docs`, `**Archivos de cambio:**` | Regla-4, CNF-1, D-4, D-5 fila 1 |
| EV-005 | Eval | `header-aggregation` TC-006: preserva `kind: docs` | Fixture `STORY-903-fixture-kind-docs` y `evals.json` v1.3.0 | `npm run test:eval -- header-aggregation` (manual), elección «Sobrescribir con propuesta» | TC-006 en pass: `contains` `kind: docs`, `STORY-903`, `Frontmatter aplicado`; `not_contains` `kind: feat`; TC-001…TC-005 siguen en pass | AC-1, CNF-1, D-8, T002, T003 |
| IT-001 | Integration | Seed ↔ copia del proyecto idénticos | T004 y T005 aplicados | `git diff --no-index --quiet docs/templates/story-template.md skills/story-creation/assets/story-template.md` | Código de salida `0` | AC-2, Regla-5, D-3 |
| IT-002 | Integration | El límite de `docs` coincide entre la guía, `story-creation` y ADR-0024 | «Tipos de Story» (T015) y la tabla D-5 de `story-creation` (T007) | Se comparan los cuatro directorios excluidos y la extensión `.md` en ambos textos | Los dos nombran `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/`, la extensión `*.md` y ADR-0024; ninguno añade ni quita un directorio | Regla-2, D-5, D-9 |
| IT-003 | Integration | Gate del repositorio verde | Todas las tareas de los grupos 1–6 aplicadas | `npm test` y `npm run verify:repository` | Ambos terminan con código `0` | CNF-3, T023 |
| IT-004 | Integration | Cambio aditivo | Implementación completa | `git diff --stat -- changes/archive` y `git diff -- 'changes/*/story.md' \| grep -c "^[-+]kind:"` | El primero vacío y el segundo `0`; `feat`, `fix`, `chore` y `hotfix` conservan su texto en «Tipos de Story» y en la guía de ramas | CNF-2, T022 |
| IT-005 | Integration | Sin BOM ni U+FEFF literal | Archivos de «Componentes afectados» editados | Script `node -e` que lee cada ruta y busca el carácter por su código (`0xFEFF`) | Código de salida `0`, ningún archivo lo contiene | AC-2, CNF-3, T021 |
| CON-001 | Contract | Formas fijas de ADR-0024 en la plantilla | Plantilla actualizada | Se comparan las líneas `Archivos de cambio` y `Tamaño (ADR-0024)` con las formas de ADR-0024 | `- **Archivos de cambio:**` seguido de rutas entre backticks; `- **Tamaño (ADR-0024):**` con `excepción C-<n>` o `decisión del PO`, `<motivo>` y `(<YYYY-MM-DD>)` | AC-2, D-2 |
| CON-002 | Contract | Forma fija de la pregunta y del resumen del tipo | `skills/story-creation/SKILL.md` actualizado | `grep -c -F` de `¿Tipo de la historia? feat \| fix \| chore \| hotfix \| docs (propuesto: <kind>)` y de `**Tipo de la historia:** <kind> — opciones: feat \| fix \| chore \| hotfix \| docs` | `1` y `1` | AC-3, AC-4, D-6, T007, T008 |

## Notas de cobertura

- **tasks.md** se usó para enriquecer las referencias `T-NNN`; no aporta casos UT porque la historia no crea funciones
  ni módulos de código.
- **UT / CT / API: 0.** El cambio es Markdown, `evals.json` y un fixture: no hay funciones, componentes UI ni endpoints.
  La comprobación estructural se cubre con IT y CON (comandos deterministas) y el comportamiento del skill con EV.
- **E2E-003…E2E-005** describen el comportamiento observable de `/story-creation`; su ejecución automatizable son
  EV-001…EV-003. Los evals se ejecutan a mano a criterio humano (principio 14); `story-verify` puede reproducir
  E2E-001, E2E-002 e IT-001…IT-005 sin LLM.
- **Fail-fast de los skills:** los casos de error existentes (`story-creation` TC-003, `header-aggregation` TC-001…TC-005)
  no cambian; EV-004 es el caso conservador de `story-creation` (sin archivos, sin propuesta `docs`).
- **Fuera de cobertura:** la vía ligera de `story-plan`, `story-implement*` y `story-verify` (STORY-205, STORY-206); la
  línea de `kind` de `epic-generate-stories` y `epic-generate-all-stories` (STORY-202).

## Test Cases Progress for STORY-207

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [ ] E2E-001: Los documentos que enumeran `kind` nombran `docs`
- [ ] E2E-002: La plantilla admite `docs` y las líneas de ADR-0024
- [ ] E2E-003: `/story-creation` propone `docs` para una necesidad de `docs/guides/`
- [ ] E2E-004: Necesidad fuera del límite: `skills/story-split/SKILL.md`
- [ ] E2E-005: Necesidad fuera del límite: `docs/policies/validation-contract-policy.md`
- [ ] EV-001: `story-creation` TC-006: necesidad solo de guías
- [ ] EV-002: `story-creation` TC-007: `skills/story-split/SKILL.md`
- [ ] EV-003: `story-creation` TC-008: `docs/policies/validation-contract-policy.md`
- [ ] EV-004: `story-creation` TC-009: necesidad sin archivos identificables (fail-safe)
- [ ] EV-005: `header-aggregation` TC-006: preserva `kind: docs`
- [ ] IT-001: Seed ↔ copia del proyecto idénticos
- [ ] IT-002: El límite de `docs` coincide entre la guía, `story-creation` y ADR-0024
- [ ] IT-003: Gate del repositorio verde
- [ ] IT-004: Cambio aditivo
- [ ] IT-005: Sin BOM ni U+FEFF literal
- [ ] CON-001: Formas fijas de ADR-0024 en la plantilla
- [ ] CON-002: Forma fija de la pregunta y del resumen del tipo
