---
type: fix-plan-report
id: STORY-207
slug: STORY-207-fix-plan-report
title: "Fix plan: Tipo docs en la plantilla, el dominio y las guías"
story: STORY-207
analyze-updated: 2026-11-28
analyze-verdict: NEEDS-CHANGES
mode: estándar
analyze-status: "ERROR de tipo A; WARNING de tipo E"
plan-files: [design.md, tasks.md, testcases.md]
files-modified: [design.md, tasks.md, testcases.md]
findings-total: 2
findings-applied: 2
findings-resolved: 0
findings-out-of-scope: 0
created: 2026-11-28
updated: 2026-11-28
related:
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

# Fix plan: Tipo docs en la plantilla, el dominio y las guías

## Resumen

| Métrica | Valor |
|---|---|
| Estado previo (analyze.md) | verdict `NEEDS-CHANGES` · ERROR de tipo A; WARNING de tipo E |
| Modo | estándar |
| Archivos del plan | design.md, tasks.md, testcases.md |
| Hallazgos extraídos | 2 (INC 1 · HAL 0 · REC 1 · DOD 0); REC-1 y la fila ⚠️ del DoD («design.md … cubre todos los ACs») se adjuntan a INC-001; REC-3 (volver a analizar) no es un hallazgo |
| Aplicados | 2 |
| Ya resueltos | 0 |
| Fuera de alcance | 0 |
| Archivos modificados | design.md, tasks.md, testcases.md |

## Hallazgos

| Origen | Severidad | Descripción breve | Clasificación | Cambios |
|---|---|---|---|---|
| INC-001 | ERROR | La fila 1 de D-5 llega a `skills/story-creation/SKILL.md` sin `docs`, y el grep de AC-1 esperaba 13 líneas | Aplicable — design.md, tasks.md, testcases.md | C-01…C-05 |
| REC-2 | WARNING (sin tipo) | F-4 cuenta 9 documentos en D-9; sin `README.md` son 8 | Aplicable — design.md | C-06 |

## Plan de cambios aplicado

### C-01 — design.md › D-5, fila 1

- **Origen:** INC-001 [ERROR]
- **Operación:** modificar
- **Antes:** «el defecto actual (`feat`, o `fix`/`chore`/`hotfix` según la naturaleza del trabajo, como hoy)»
- **Después:** «el defecto actual: `feat`, o `fix` si el trabajo es una corrección, `chore` si es una tarea técnica u
  `hotfix` si es urgente en producción (como hoy); no propone `docs`»
- **Referencias actualizadas:** ninguna. T007 lleva la fila a `skills/story-creation/SKILL.md` sin cambios: conserva la
  descripción de los tipos de `SKILL.md:249` y nombra `docs`, así que el grep de AC-1 la devuelve y cumple el contrato 1.

### C-02 — design.md › Context (tras la tabla del estado medido)

- **Origen:** INC-001 [ERROR]
- **Operación:** añadir
- **Antes:** —
- **Después:** «Tras la implementación, el grep devuelve **15 líneas**, todas con `docs`: en
  `skills/story-creation/SKILL.md`, la línea 249 se reemplaza por la pregunta fija de D-6, y se suman la línea del
  resumen de D-6 y la fila 1 de D-5, que también enumeran los tipos (contratos 1 y 2).»
- **Referencias actualizadas:** contrato 2 (C-03)

### C-03 — design.md › Contratos de verificación › contrato 2

- **Origen:** INC-001 [ERROR]
- **Operación:** modificar
- **Antes:** criterio «El grep sigue devolviendo las 13 líneas»; método `… | wc -l` → `13`
- **Después:** criterio «El grep devuelve 15 líneas: las 13 medidas, con `skills/story-creation/SKILL.md:249`
  reemplazada por la pregunta fija de D-6, más la línea del resumen de D-6 y la fila 1 de D-5»; método
  `… | wc -l` → `15`
- **Referencias actualizadas:** T020 (C-04) y E2E-001 (C-05)

### C-04 — tasks.md › T020

- **Origen:** INC-001 [ERROR]
- **Operación:** modificar
- **Antes:** `<grep> | wc -l` → `13` (contratos 1 y 2). Depende de T004, T005, T007, T009…T018.
- **Después:** `<grep> | wc -l` → `15` (contratos 1 y 2). Depende de T004, T005, T007…T018.
- **Referencias actualizadas:** la dependencia suma T008, que escribe la línea del resumen de D-6 que el grep cuenta.

### C-05 — testcases.md › E2E-001

- **Origen:** INC-001 [ERROR]
- **Operación:** modificar
- **Antes:** «El filtro da `0` y el grep sigue dando `13` líneas»
- **Después:** «El filtro da `0` y el grep da `15` líneas»
- **Referencias actualizadas:** ninguna; la columna `Ref` ya cita AC-1 y T020. No se añaden ni eliminan casos, así que
  «Resumen de cobertura» y «Test Cases Progress» no cambian.

### C-06 — design.md › F-4, paso 2

- **Origen:** REC-2 [WARNING]
- **Operación:** modificar
- **Antes:** «Editar los 9 documentos de D-9 y `README.md` (D-11), y `header-aggregation` (D-8).»
- **Después:** «Editar los 8 documentos de D-9 y `README.md` (D-11), y `header-aggregation` (D-8).»
- **Referencias actualizadas:** ninguna

## Alternativas descartadas

| Origen | Alternativa descartada | Motivo |
|---|---|---|
| INC-001 | Recomendación 1 de analyze.md: fila 1 de D-5 «el defecto actual (`feat`, u otro tipo según la naturaleza del trabajo, como hoy)», sin la secuencia `chore`…`hotfix`, con el grep en 14 líneas | T007 reemplaza `SKILL.md:249`, la única línea de `/story-creation` que describe `fix`, `chore` y `hotfix`, y esa redacción la eliminaba. En la confirmación del plan se eligió la otra vía que admite la acción requerida: conservar la descripción y nombrar `docs` en la fila |

## Fuera de alcance

Ninguno.

## Siguiente paso

Ejecutar `/story-analyze STORY-207` para verificar la coherencia del plan corregido.
