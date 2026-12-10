---
type: fix-plan-report
id: STORY-221
slug: STORY-221-fix-plan-report
title: "Fix plan: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
story: STORY-221
analyze-updated: 2026-12-08
analyze-verdict: NEEDS-CHANGES
mode: estándar
analyze-status: "ERROR de tipo A, E"
plan-files: [design.md, tasks.md]
files-modified: [tasks.md, design.md]
findings-total: 5
findings-applied: 3
findings-resolved: 2
findings-out-of-scope: 0
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
---

# Fix plan: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE

## Resumen

| Métrica | Valor |
|---|---|
| Estado previo (analyze.md) | verdict `NEEDS-CHANGES` · ERROR de tipo A, E |
| Modo | estándar |
| Archivos del plan | design.md, tasks.md (testcases.md no existe: `--only-tasks`) |
| Hallazgos extraídos | 5 (INC 2 · HAL 0 · REC 3 · DOD 0; las filas DoD `❌` remiten a INC-001 y se adjuntan a él) |
| Aplicados | 3 |
| Ya resueltos | 2 |
| Fuera de alcance | 0 |
| Archivos modificados | tasks.md, design.md (y `story.md` por instrucción expresa del usuario, fuera de `$PLAN_FILES`) |

## Hallazgos

| Origen | Severidad | Descripción breve | Clasificación | Cambios |
|---|---|---|---|---|
| INC-001 | ERROR | AC-4, Regla-4 y la nota del PO contradicen ADR-0025 (decisión n.º 5): `ACCEPTANCE/DONE` cae en MAD-03 sin nota | Aplicable — story.md (por instrucción del usuario) y design.md (cierre de CR-001) | C-02, C-03 |
| INC-002 | ERROR | DoD PLAN: design.md no cubría AC-4 tal como estaba escrito | Aplicable — se resuelve con INC-001 | C-02 |
| REC-2 | WARNING | La verificación de T014 devolvería 1 por la cita de ADR-0022 en `skills/epic-analyze/SKILL.md:78`, fuera de C-10 | Aplicable — tasks.md | C-01 |
| REC-3 | WARNING | TC-035 de `epic-analyze` aparece en el grep de NFR-1 | Ya resuelto — la nota de V-6 en design.md ya lo admite y T020 lo lista | — |
| REC-4 | WARNING | Implementar solo con STORY-217 en `VERIFY/DONE` o posterior | Ya resuelto — precondición en la cabecera de tasks.md | — |

## Plan de cambios aplicado

### C-01 — tasks.md › T014 › Verificación

- **Origen:** REC-2 [WARNING]
- **Operación:** modificar
- **Antes:** `grep -cE "valor legado|ADR-0022|VERIFY → ACCEPTANCE" skills/epic-analyze/SKILL.md` → 0
- **Después:** `grep -cE "valor legado|VERIFY → ACCEPTANCE" skills/epic-analyze/SKILL.md` → 0
- **Referencias actualizadas:** ninguna

### C-02 — story.md › AC-4, Regla-4 y nota del PO (decisión n.º 5)

- **Origen:** INC-001 [ERROR], INC-002 [ERROR]. Aplicado por instrucción expresa del usuario: `story.md` queda fuera de `$PLAN_FILES`. Copia previa en el scratchpad de la sesión, no en `story.md.bak`, para conservar el backup de `/story-refine`.
- **Operación:** modificar
- **Antes:** AC-4: «la historia en ACCEPTANCE/DONE cuenta como lista con una nota de valor legado que la lee como VERIFY/DONE y no cuenta para el veredicto»; Regla-4: `ACCEPTANCE` con nota de valor legado, no MAD-03; nota del PO: nota de valor legado «registrada» por ADR-0025.
- **Después:** AC-4: «la historia en ACCEPTANCE/DONE también queda no-clasificable y se reporta como hallazgo MAD-03»; Regla-4: `READY-FOR-IMPLEMENT` y `ACCEPTANCE` → `no-clasificable` (MAD-03), sin nota de valor legado; nota del PO: MAD-03 desde 7.0.0, sin fila ni nota, según ADR-0025, decisión n.º 5.
- **Referencias actualizadas:** ninguna (AC-4 y Regla-4 conservan sus IDs).

### C-03 — design.md › CR-001 y menciones de la contradicción

- **Origen:** INC-001 [ERROR] (cierre de CR-001, recomendación 1 de analyze.md)
- **Operación:** modificar
- **Antes:** CR-001 abierto; Context, D-01, «Risks / Trade-offs» y «Open Questions» lo daban como pendiente.
- **Después:** CR-001 con `Estado: cerrado (2026-12-08)` y `Resolución`; Context y D-01 dicen que la historia ya se alineó; se quita el riesgo de CR-001 de «Risks / Trade-offs»; «Open Questions» lo menciona como cerrado. D-01, I-4, C-10, C-11, TC-036 y V-5 no cambian.
- **Referencias actualizadas:** las menciones «AC-4 (CR-001)» de C-10, C-11, I-4, el mapeo de evals y V-5 se conservan como traza. La precondición de tasks.md sobre CR-001 queda cumplida.

### C-04 — tasks.md › T022 › Verificación (corrección de encoding)

- **Origen:** regla de encoding del skill; no viene de analyze.md. La verificación posterior a la escritura encontró un U+FEFF literal previo en el comando de T022.
- **Operación:** modificar
- **Antes:** `includes('<U+FEFF literal>')`
- **Después:** `includes('\uFEFF')` (escape de seis caracteres); `tasks.md` ya no contiene U+FEFF
- **Referencias actualizadas:** ninguna

## Alternativas descartadas

| Origen | Alternativa descartada | Motivo |
|---|---|---|
| REC-2 | Añadir a C-10 e I-4 el cambio de la cita de ADR-0022 a ADR-0025 en `skills/epic-analyze/SKILL.md:78` | Sin preferencia en analyze.md; quitar el término del patrón es el cambio menor y no amplía el alcance |
| INC-001 | Conservar la nota de valor legado con un ADR nuevo que reemplace a ADR-0025 y rehacer D-01, I-4, T013 y T014 | El PO eligió alinear la historia con ADR-0025 |

## Fuera de alcance

Ninguno.

## Siguiente paso

Ejecutar `/story-analyze STORY-221` para verificar la coherencia del plan corregido.
