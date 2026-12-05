---
alwaysApply: false
type: tasks
id: STORY-207
slug: STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias-tasks
title: "Tasks: Tipo docs en la plantilla, el dominio y las guías"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-207
design: STORY-207
created: 2026-11-28
updated: 2026-11-28
related:
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias]]

Los comandos se ejecutan desde `REPO_ROOT`. «Grep de AC-1» es
`git grep -h -i -E "chore.{0,40}hotfix" -- README.md docs skills ':!docs/decisions' ':!docs/index.md' ':!**/evals.json' ':!skills/epic-generate-stories' ':!skills/epic-generate-all-stories'`.

## 1. Evals primero (CNF-1)

- [x] T001 [P] En `skills/story-creation/evals/evals.json`, añadir TC-006 (necesidad que reescribe `docs/guides/branching-strategy-sddf-git-flow.md` y `docs/guides/organization-of-artifacts.md`; el usuario acepta la propuesta), TC-007 (`skills/story-split/SKILL.md`), TC-008 (`docs/policies/validation-contract-policy.md`) y TC-009 (necesidad sin archivos citados), con los `contains`/`not_contains` de la tabla de D-10, y subir `version` a `1.2.0`. Cada `description` empieza por `[STORY-207 AC-<n>]` o `[STORY-207 Regla-4]`. Verificación: `node -e` que carga el JSON y comprueba `version === '1.2.0'` y los ids TC-001…TC-009 → código `0`. // AC-3, AC-4, CNF-1
- [x] T002 [P] Crear el fixture `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md` con frontmatter parcial (`type: story`, `kind: docs`, `slug`, `title`, `status`; sin `id`, `substatus`, `parent`, `created` ni `updated`) y un cuerpo mínimo `Como/Quiero/Para` que explique el propósito del fixture (D-10, CR-001). Verificación: `grep -c "^kind: docs$"` sobre el fixture → `1`. // CNF-1
- [x] T003 En `skills/header-aggregation/evals/evals.json`, añadir TC-006 sobre el fixture de T002 (`repo_root: skills/header-aggregation/examples/con-frontmatter`, `user_choice: "Sobrescribir con propuesta"`), con `contains` `kind: docs`, `STORY-903`, `Frontmatter aplicado` y `not_contains` `kind: feat`, y subir `version` a `1.3.0` (D-10). Depende de T002. Verificación: `node -e` que comprueba `version === '1.3.0'` y que TC-006 apunta a un `input_path` existente → código `0`. // AC-1, CNF-1

## 2. Plantilla de historia (seed y copia del proyecto)

- [x] T004 En `skills/story-creation/assets/story-template.md`: cambiar la línea 5 a `kind: <feat | fix | chore | hotfix | docs>` y añadir al final de su comentario «; docs activa la vía ligera (ADR-0024)», conservando los escritores (D-1, D-2). Al final de `## 🔗 Notas adicionales …`, añadir las líneas `- **Archivos de cambio:** …` con `<!-- línea opcional · escritor: defecto · autoría manual -->` y `- **Tamaño (ADR-0024):** …` con `<!-- línea opcional · escritor: autoría manual -->`, con los placeholders de D-2. Verificación: `grep -c "^kind: <feat | fix | chore | hotfix | docs>"` → `1`; `grep -F "**Archivos de cambio:**"` contiene `escritor: defecto · autoría manual`; `grep -F "**Tamaño (ADR-0024):**"` contiene `escritor: autoría manual`. // AC-2
- [x] T005 Copiar por bytes el seed a `docs/templates/story-template.md` (`cp`), sin editarla a mano (D-3). Depende de T004. Verificación: `git diff --no-index --quiet docs/templates/story-template.md skills/story-creation/assets/story-template.md` → código `0`. // AC-2 (Regla-5)

## 3. `/story-creation` y `/header-aggregation`

- [x] T006 En `skills/story-creation/SKILL.md`, Paso 3 «Recopilar contexto»: añadir la identificación de archivos de cambio de D-4 (rutas literales de archivo con extensión, relativas a `REPO_ROOT`, citadas como archivos a crear, modificar o borrar; un directorio, un glob o un skill nombrado por su comando no identifican un archivo; los artefactos de `changes/STORY-NNN-<slug>/` no cuentan). Depende de T001. Verificación: `grep -c "rutas literales de archivo" skills/story-creation/SKILL.md` → ≥ `1`. // AC-3, AC-4
- [x] T007 En `skills/story-creation/SKILL.md`, Paso 7 «Completar frontmatter»: reemplazar el bullet de `kind` (línea 249) por la tabla de propuesta de tres filas de D-5, con el límite de `docs` de ADR-0024 y los dos motivos de forma fija; la pregunta fija de modo manual y el uso de la propuesta en modo automático (D-6). Depende de T006. Verificación: `grep -c -F "¿Tipo de la historia? feat | fix | chore | hotfix | docs (propuesto: <kind>)" skills/story-creation/SKILL.md` → `1`; `grep -c -F "sale del límite de docs (ADR-0024)"` → ≥ `1`. // AC-1, AC-3, AC-4
- [x] T008 En `skills/story-creation/SKILL.md`: regla de D-7 (escribir `- **Archivos de cambio:**` solo con archivos identificados, nunca `Tamaño (ADR-0024)`, y omitir las líneas opcionales sin contenido), y en «Mostrar resumen», la línea `**Tipo de la historia:** <kind> — opciones: feat | fix | chore | hotfix | docs` con el motivo de D-5 si lo hay (D-6). Depende de T007. Verificación: `grep -c -F "**Tipo de la historia:** <kind> — opciones: feat | fix | chore | hotfix | docs" skills/story-creation/SKILL.md` → `1`. // AC-3
- [x] T009 [P] En `skills/header-aggregation/SKILL.md:23`, cambiar a `kind: <feat | fix | chore | hotfix | docs | functional | non-functional>` sin tocar la tabla de derivación del Paso 2 (D-8). Depende de T003. Verificación: `grep -c -F "kind: <feat | fix | chore | hotfix | docs | functional | non-functional>" skills/header-aggregation/SKILL.md` → `1`. // AC-1

## 4. Dominio, constitución y requisitos

- [x] T010 [P] En `docs/constitution.md` §7 (l. 178) y §8 (l. 187), añadir `docs` a las dos enumeraciones (D-1, D-9) y actualizar `updated:`. Verificación: `grep -c "hotfix.*docs" docs/constitution.md` → `2`. // AC-1
- [x] T011 [P] En `docs/guides/skill-structural-pattern.md` (l. 111 y 120), aplicar el mismo texto que T010. Verificación: `grep -c "hotfix.*docs" docs/guides/skill-structural-pattern.md` → `2`. // AC-1
- [x] T012 [P] En `docs/domains/domain.md`, BR-007 (l. 161): `` (`feat`, `fix`, `chore`, `hotfix`, `docs`) `` (D-9) y actualizar `updated:`. Verificación: `grep -c "BR-007.*hotfix.*docs" docs/domains/domain.md` → `1`. // AC-1
- [x] T013 [P] En `docs/requirements/non-functional/NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos.md` (l. 21), añadir `` | `docs` `` a la enumeración (D-9) y actualizar `updated:`. Verificación: `grep -c "hotfix.*docs" <archivo>` → `1`. // AC-1
- [x] T014 [P] En `docs/domains/domain-story-lifecycle.md` §5, añadir a la fila `PLAN` y a la fila `IMPLEMENT` las frases de D-9 sobre `kind: docs` (sin `testcases.md`, comando de verificación por tarea; sin fase RED, comprobación con ese comando). Verificación: contrato 4 de `design.md` → `1` y `1`. // AC-1

## 5. Guías y README

- [x] T015 [P] En `docs/guides/flight-leves-model.md`, «Tipos de Story»: añadir tras Hotfix la viñeta `* **Docs:** …` de D-9 (límite con los cuatro directorios excluidos y activación única con `kind: docs`; un `chore` que solo cambia Markdown sigue el recorrido completo). Verificación: contrato 3 de `design.md` → `1`. // AC-1, AC-4 (Regla-2)
- [x] T016 [P] En `docs/guides/branching-strategy-sddf-git-flow.md` (l. 68): `` `feat/`, `fix/`, `chore/`, `hotfix/` o `docs/` `` y la frase «una historia `docs` usa `docs/<STORY-NNN>-<slug>`»; la línea 71 no cambia (D-9, Regla-3). Verificación: `grep -c -F "docs/<STORY-NNN>-<slug>" docs/guides/branching-strategy-sddf-git-flow.md` → ≥ `1`. // AC-1
- [x] T017 [P] En `docs/guides/organization-of-artifacts.md` (l. 107): `kind: feat | fix | chore | hotfix | docs` para historias (D-9). Verificación: `grep -c -F "kind: feat | fix | chore | hotfix | docs" docs/guides/organization-of-artifacts.md` → `1`. // AC-1
- [x] T018 [P] En `README.md` (l. 518), aplicar el texto de D-11 (`docs` no se asigna a las historias migradas, ADR-0024). Verificación: `grep -c "hotfix.*docs.*no se asigna" README.md` → `1`. // AC-1

## 6. Story.md (CR-001)

- [x] T019 Proponer al PO añadir `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md` a la línea `Archivos de cambio` de `story.md` (autoría manual) y aplicarlo solo con su confirmación. Verificación: `grep -c "STORY-903-fixture-kind-docs" changes/STORY-207-*/story.md` → `1` si el PO confirma. // CNF-1

## 7. Verificación

- [x] T020 Ejecutar el grep de AC-1: `<grep> | grep -c -v -w docs` → `0` y `<grep> | wc -l` → `15` (contratos 1 y 2). Depende de T004, T005, T007…T018. // AC-1
- [x] T021 [P] Comprobar que ningún archivo de «Componentes afectados» contiene U+FEFF ni BOM (`node -e` que lee cada ruta y busca el carácter por su código, contrato 8) → código `0`. // AC-2, CNF-3
- [x] T022 [P] Comprobar el cambio aditivo: `git diff --stat -- changes/archive` vacío y `git diff -- 'changes/*/story.md' | grep -c "^[-+]kind:"` → `0` (contrato 13). // CNF-2
- [x] T023 Ejecutar `npm test` y `npm run verify:repository` → código `0` (contrato 12). Depende de T001…T018. // CNF-3
- [x] T024 Pedir al humano que ejecute `npm run test:eval -- story-creation` y `npm run test:eval -- header-aggregation` (principio 14) y registrar el resultado de TC-006…TC-009 y TC-006 en `implement-report.md` (contrato 11). // AC-3, AC-4, CNF-1 — solicitado; ejecución real pendiente a criterio humano (el `--dry-run` de los 5 casos carga, código 0)
- [x] T025 Ejecutar `graphify update .` para actualizar el grafo tras los cambios → código `0` (contrato 14). Depende de T001…T018. // CNF-3
