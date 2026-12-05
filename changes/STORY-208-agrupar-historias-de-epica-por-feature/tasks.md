---
alwaysApply: false
type: tasks
id: STORY-208
slug: STORY-208-agrupar-historias-de-epica-por-feature-tasks
title: "Tasks: Agrupar las historias de la épica por feature"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-208
design: STORY-208
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-208-agrupar-historias-de-epica-por-feature]]

> Precondición resuelta (2026-12-05): el PO confirmó CR-002 de `design.md` («Features/Historias» es compatible con
> ADR-0005); no hace falta ADR nuevo antes de T007.

## 1. Evals y pruebas primero (principio 11) — RED

- [ ] T001 [P] Añadir a `skills/epic-format-validation/evals/evals.json` los casos TC-017 (agrupada → `APPROVED`) y TC-018 (plana bajo `## Features/Historias` → `APPROVED`) con `template_content` del template nuevo y `epic_content` inline, mismo esquema que TC-013 (D-7) (AC-2, Regla-2, Regla-4, Regla-5)
- [ ] T002 Añadir al mismo `evals.json` TC-019 (`### Compras-Gestionar pedidos-Cancelar pedido:` en la línea física 20 sin historias → `feature-sin-historias`, `línea 20`, `al menos una historia F1, F2 o F3 bajo la feature`, `defects: 1`) y TC-020 (`### Cancelar pedido:` en la línea 20 con la línea F2 de STORY-901 → `formato-feature`, `línea 20`, `### <Dominio>-<Capacidad>-<Feature>:`, `defects: 1`), y subir `version` a 3.1.0 (AC-3, Regla-2, Regla-3)
- [ ] T003 [P] Añadir a `skills/epic-analyze/evals/evals.json` TC-043 (sección agrupada, STORY-901…903 F2 con `parent` a la épica y `SPECIFY/DONE` → sin INT-01, INT-02, INT-03, INT-04 ni INT-06 ni nota de línea no reconocida) y TC-044 (la misma sección en plano → mismo resultado), con el esquema de TC-001, y subir `version` a 1.9.0 (AC-2, Regla-4, Regla-5)
- [ ] T004 [P] Actualizar `test/epic-template.test.js`: `V2_HEADINGS` con `'Features/Historias'`; en UT-003b, `indexOf('## Historias')` y `block('Historias')` → `Features/Historias`; en UT-006, cortar la salida migrada por `'## Features/Historias'` (las épicas v1 de entrada conservan `## Historias`) (D-8, AC-1)
- [ ] T005 Añadir a `test/epic-template.test.js` UT-003d (dos `###` que casan `^### [^-\n]+-[^-\n]+-[^-\n]+:$`, cada uno seguido de una línea `- `; guía con `Compras`, `Gestionar pedidos`, `Cancelar pedido`, `F1`, `F2`, `F3`) y una prueba que lea `docs/domains/domain-epic-lifecycle.md` y exija `### <Dominio>-<Capacidad>-<Feature>:` y la fila `historias` con «Features/Historias» (D-8, AC-1, Regla-1)
- [ ] T006 Ejecutar `node --test test/epic-template.test.js` y confirmar que UT-003, UT-003b, UT-003d, UT-020, la prueba de §9 y UT-005…UT-012 fallan por la razón esperada (título y encabezados aún ausentes) (AC-1)

## 2. Plantilla y contrato de dominio — GREEN de AC-1

- [ ] T007 Reemplazar la sección de clave `historias` de `docs/templates/epic-template.md` por el bloque exacto de D-1 (título «Features/Historias», marcador con la lista de escritores sin cambios, guía de 2 líneas, dos `###` de ejemplo con una línea F1 cada uno) y comprobar que el archivo queda en 45 líneas (AC-1, Regla-1, Regla-4)
- [ ] T008 Copiar byte a byte `docs/templates/epic-template.md` sobre `skills/epic-creation/assets/epic-template.md` y verificar con `cmp` que son idénticos y sin BOM (D-2, AC-1)
- [ ] T009 Editar `docs/domains/domain-epic-lifecycle.md` §9 «Estructura de `epic.md`»: fila `historias` → «Features/Historias» · «Formatos F1/F2/F3 y encabezados de feature (abajo)»; «Es contrato fijo» con el encabezado de feature; párrafo nuevo «Encabezados de feature» con los cuatro términos (Compras / Gestionar pedidos / Cancelar pedido, `[[glossary]]`), las reglas de forma y de feature no vacía, F1/F2/F3 bajo la feature, validez de la lista plana y de las líneas sueltas previas, y que los lectores ignoran los `###` (D-3, AC-1, Regla-2…Regla-5)
- [ ] T010 [P] Cambiar `## Historias` por `## Features/Historias` en los cinco `skills/memory-system/examples/epic-template-v1/docs/specs/epics/EPIC-0{1..5}-*/expected.md`, sin tocar `expected-custom.md` (D-8, AC-1)
- [ ] T011 [P] Cambiar `## Historias` por `## Features/Historias` en `changes/EPIC-032-agrupar-historias-por-feature/epic.md` (línea 27), sin modificar sus líneas de historia (D-9, CR-001, Regla-5)
- [ ] T012 Ejecutar `node --test test/epic-template.test.js` y confirmar que todas las pruebas pasan (AC-1)

## 3. Gate de formato `/epic-format-validation` — GREEN de AC-2 y AC-3

- [ ] T013 En `skills/epic-format-validation/SKILL.md`, dividir el Paso 4c en 4c.1 (líneas F1/F2/F3, regla actual, con la sección delimitada hasta el siguiente `## ` fuera de bloques de código y sin que `###` la cierre) y 4c.2 (encabezados de feature: forma con exactamente tres partes no vacías separadas por `-` y `:` final → `formato-feature`; al menos una línea `- ` de nivel superior antes del siguiente `###` o del fin de la sección → `feature-sin-historias`; ambas independientes; sin `###` solo aplica 4c.1; líneas sueltas previas aceptadas; `####` ignorado) (D-4, AC-2, AC-3, Regla-2, Regla-3, Regla-5)
- [ ] T014 En el mismo `SKILL.md`, Paso 5: añadir las filas `formato-feature` y `feature-sin-historias` a la tabla de tipos (ubicación `línea <n> (## <título>)`, encontrado el encabezado literal, correcciones de D-5), fijar el orden 4c por línea con `formato-feature` antes de `feature-sin-historias` en la misma línea, incluir ambos tipos en el bloque `Formato inválido:` de consola y en la comprobación final de ubicaciones (D-4, D-5, AC-3)
- [ ] T015 En el mismo `SKILL.md`, actualizar la `description` del frontmatter (mención breve de los encabezados de feature), el bullet de «Qué hace» y la regla «Contrato fijo de dominio» para nombrar el encabezado de feature de §9 (D-5, AC-3)
- [ ] T016 [P] Actualizar el comentario de `## Defectos` en `skills/epic-format-validation/assets/epic-format-validation-report-template.md` con los dos tipos nuevos y sus correcciones esperadas (D-5, AC-3)
- [ ] T017 [P] Actualizar «What it does» de `skills/epic-format-validation/README.md` para mencionar la validación de los encabezados de feature y la feature sin historias (D-5, AC-3)

## 4. Gate de integridad `/epic-analyze` y requisito

- [ ] T018 [P] En `skills/epic-analyze/SKILL.md` Paso 3, añadir la frase de D-6: los encabezados `### <Dominio>-<Capacidad>-<Feature>:` agrupan entradas, no son entradas ni líneas no reconocidas y no cierran la sección; su forma la valida `/epic-format-validation` (D-6, AC-2, Regla-4, Regla-5)
- [ ] T019 [P] Actualizar `docs/requirements/functional/FR-027-validacion-de-formato-de-epica-gate.md`: frase SHALL de D-10 sobre encabezados de feature mal formados, feature sin historias y validez de la sección plana; añadir `STORY-208 · EPIC-032` a Fuente y `updated: 2026-12-05` (D-10, AC-2, AC-3)

## 5. Verificación

- [ ] T020 Verificar por bytes que ningún archivo editado tiene BOM ni caracteres U+FEFF literales y que el raya `—` (U+2014) de las líneas F2/F3 se conservó (Node, no `grep`) (todos)
- [ ] T021 Ejecutar `npm test` y `npm run verify:repository` y confirmar código 0 (todos)
- [ ] T022 Comprobar con `git status` que los cambios están solo en las fuentes de los Componentes afectados de `design.md` (ningún destino de runtime editado a mano) y ejecutar `graphify update .` (todos)
- [ ] T023 Validación manual (a criterio humano): `/epic-format-validation EPIC-032` → `APPROVED` con el título nuevo; opcionalmente `npm run test:eval -- epic-format-validation --only TC-017` … `TC-020` y `npm run test:eval -- epic-analyze --only TC-043` / `TC-044` (AC-2, AC-3, CR-001)
