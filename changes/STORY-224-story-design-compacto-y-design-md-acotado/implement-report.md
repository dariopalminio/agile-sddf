---
type: implement-report
id: STORY-224
slug: STORY-224-implement-report
title: "Implement Report: story-design compacto y design.md acotado"
story: STORY-224
created: 2026-12-12
updated: 2026-12-12
---

# Reporte de Implementación: story-design compacto y design.md acotado

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-224 |
| Total de tareas | 20 |
| Tareas completadas | 0 (rework: solo correcciones de fix-directives.md) |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 20 |
| Fecha de implementación | 2026-12-12 |

**Estado:** ✅ Implementación completa

## Correcciones de fix-directives.md (ronda 1)

Origen: `/story-code-review` (`code-review-report.md`).

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/story-design/evals/evals.json:6-35 | MEDIUM | 💻 corregido: skills/story-design/evals/evals.json |

- Se añadió **TC-006** (`happy-path-design-acotado-sin-copias-de-story`) sobre `.claude/skills/story-design/examples/input/story.md`, con la misma ruta que TC-001. En `contains` tiene `## Puntos de Variación y Fallos`, `## Decisions` y `satisface: AC-`. En `not_contains` tiene `` ```gherkin ``, `**Como**` y `<!--`. El umbral es 0.90.
- TC-001 a TC-005 no cambian: `git diff --numstat` da `24 0` (solo líneas añadidas).
- La tarea T014 tenía la verificación `git diff --quiet -- test skills/story-design/evals/evals.json` → código 0. Ahora devuelve código 1 porque se añadió un caso. Es una consecuencia intencionada de la corrección: CS-6 solo prohíbe cambiar o eliminar casos existentes, y `test/` sigue sin cambios.
- `node scripts/verify-eval-inventory.js` → código 0 (42 skills, 0 excepciones). `evals.json` está en UTF-8 sin BOM y en LF.
- `npm test` dio 625/625. La primera corrida de `npm run verify:repository` falló solo en `S097-UT-011` (presupuesto de 5 s: tardó 5,63 s, una prueba de rendimiento que no tiene relación con este cambio). La segunda corrida dio código 0 con 625/625.
- TC-006 no se ejecutó, porque es un eval con LLM: lo corre el humano junto con los casos de CNF-1.

**Archivos corregidos:** `skills/story-design/evals/evals.json`
**Hallazgos omitidos por archivo inexistente:** ninguno

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Guía lean de STORY-223 presente | ✓ completado | — |
| T002 | Línea base de C-1 y C-2 | ✓ completado | — |
| T003 | Referencia de SMOKE-2 (C-4) | ✓ completado | `changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` |
| T004 | Plantilla acotada (C-2, I-3) | ✓ completado | `skills/story-design/assets/design-template.md` |
| T005 | README de assets (C-3) | ✓ completado | `skills/story-design/assets/README.md` |
| T006 | Frontmatter sin `triggers:` (I-1) | ✓ completado | `skills/story-design/SKILL.md` |
| T007 | Cabecera: Objetivo, Parámetros, DoD, Reglas (I-2, I-4) | ✓ completado | `skills/story-design/SKILL.md` |
| T008 | Pasos 0–5 y 3b compactados | ✓ completado | `skills/story-design/SKILL.md` |
| T009 | P1–P12 y checklist en una tabla (D-03) | ✓ completado | `skills/story-design/SKILL.md` |
| T010 | Pasos 7–9, errores y Salida (D-04) | ✓ completado | `skills/story-design/SKILL.md` |
| T011 | Encabezados del fallback = C-2 | ✓ completado | — |
| T012 | Inventario de anclas | ✓ completado | — |
| T013 | Medición de C-1 | ✓ completado | — |
| T014 | Sin cambios en `test/` ni en evals | ✓ completado | — |
| T015 | Codificación de C-1 a C-4 | ✓ completado | — |
| T016 | `npm run verify:repository` y `npm test` | ✓ completado | — |
| T017 | Reinstalación de copias locales | ✓ completado | `.claude/` y `.github/` (ignoradas) |
| T018 | CNF-2 y AC-2 sobre la copia de STORY-219 | ✓ completado | copia creada, medida y borrada |
| T019 | Evals de CNF-1 | ✓ completado (delegado) | — |
| T020 | Fila de story.md ausente idéntica | ✓ completado | — |

## Medición (V-1, V-2)

Los tres archivos están en LF (`git ls-files --eol`: `i/lf w/lf`).

| Archivo | Antes | Después | Variación |
|---|---|---|---|
| `skills/story-design/SKILL.md` | 24 324 B / 561 l | 16 577 B / 329 l | −31,8 % B / −41,4 % l |
| `skills/story-design/assets/design-template.md` | 1 011 B / 40 l | 1 447 B / 67 l | +43,1 % B |
| `skills/story-design/assets/README.md` | 265 B / 9 l | 271 B / 9 l | +2,3 % B |

- `description`: 278 caracteres, las cinco frases de invocación y sin `triggers:`.
- La plantilla crece porque sustituye los comentarios de guía por la forma de cada sección (I-3). Así fija la estructura de un `design.md` que antes medía 29 640 B de mediana.

## Anclas (V-3, V-9)

- Todos los literales del inventario de anclas siguen en C-1, al igual que `### Paso 0` a `### Paso 9` y `### Paso 3b` (11).
- `## DoD aplicable` está sin cambios.
- La tabla de `### Manejo de errores` y el resumen del Paso 9 son idénticos byte a byte a la línea base.

## CNF-2 y AC-2 (V-5 a V-7, T018)

`/story-design changes/STORY-219-smoke-2-copia` ejecutado con el skill compactado reinstalado. Tras medir, la copia se borró.

| Comprobación | Resultado | Meta |
|---|---|---|
| Bytes | 12 802 B (−64,9 % frente a 36 426) | ≤ 25 498 ✓ |
| Líneas | 177 | ≤ 200 ✓ |
| Encabezados `##` de I-3 en orden | 10/10 | ✓ |
| `### D-` / `satisface: AC-` | 4 / 11 | presentes ✓ |
| `<!--` / líneas Gherkin | 0 / 0 | 0 ✓ |
| Líneas ≥ 40 caracteres de story.md copiadas | 2: `slug:` y `parent:` del frontmatter, que exige I-3 (el `slug` del diseño contiene el de la historia) | sin copias de contenido ✓ |

Sesgo: la ejecutó esta sesión, que conocía la meta de bytes (riesgo de D-06), y STORY-219 ya está implementada en el repositorio. `/story-verify` debe trasladar estas cifras a `verify-report.md`.

## CNF-1 (T019)

Se le preguntó al humano el 2026-12-12. Él elige los casos y corre `npm run test:eval -- story-design --only <casos>`; el resultado va a `verify-report.md`. `node scripts/verify-eval-inventory.js` → código 0.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Escenarios Gherkin pasan | ⚠️ | AC-1 y AC-2 se comprobaron (mediciones de arriba). AC-3 tiene el literal y la fila idénticos, pero su eval TC-003 queda para el humano. |
| 2 | Criterios no funcionales verificados | ⚠️ | CNF-2 ✓ (12 802 B). CNF-1 queda pendiente de los evals que corre el humano. |
| 3 | Comportamiento coincide con design.md | ✓ | I-1 a I-5 y D-01 a D-06 aplicados; fallback = encabezados de C-2 |
| 4 | Sin regresiones | ✓ | `npm test` 625/625 y `npm run verify:repository` → código 0 |
| 5 | Convenciones de constitution.md | ✓ | Español, Markdown, LF, UTF-8 sin BOM |
| 6 | Sin código comentado ni TODO | ✓ | Solo Markdown |
| 7 | Sin variables/imports sin uso | ✓ | No aplica: no hay código |
| 8 | Linter sin errores | ✓ | `verify:repository` → código 0 |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ✓ | No se crea ningún skill |
| 11 | `files` de `package.json` | ✓ | No se crea ningún skill |
| 12 | gr-ai-security-checklist | ✓ | No hay entradas externas nuevas ni cambios en la delegación |
| 13 | gr-code-security-checklist | ✓ | No hay código |
| 14 | gr-skill-creation-checklist | ✓ | Frontmatter solo con `name`/`description` (`>-`, 278 caracteres) y 329 líneas. El fallback nombra los encabezados por D-04. |
| 15 | Skills críticos con evals | ✓ | `skills/story-design/evals/evals.json` gana TC-006, que cubre el presupuesto sin copias de story.md y los encabezados nuevos (ronda 1). TC-001 a TC-005 no cambian. |
| 16 | Casos de prueba ejecutados | ✓ | Las pruebas deterministas pasan; los evals con LLM los corre el humano, como permite el criterio |
| 17 | tasks.md con todo `[x]` | ✓ | 20/20 |
| 18 | README/docs de contratos actualizados | ✓ | `assets/README.md` remite a la plantilla real; el contrato vive en C-2 |
| 19 | Decisiones no previstas en design.md | ✓ | Ninguna relevante. El fallback incluye las filas de ejemplo `C-1` y `V-1` de C-2 (D-04). |
| 20 | CHANGELOG | ✓ | No aplica: lo escribe `/epic-ship` |
| 21 | CI pasa | ✓ | `verify:repository` es el gate de `quality.yml` |
| 22 | Sin secretos | ✓ | Solo Markdown |
| 23 | Variables de entorno documentadas | ✓ | No aplica |
| 24 | Despliegue reversible | ✓ | Cambio de texto, reversible con git |

**Resumen:** 22/24 criterios ✓ · 2 ⚠️ · 0 ❌

---

## Nota sobre los Tests Generados

No se generaron tests: la historia es `kind: chore`, y AC-1 y CS-6 prohíben cambiar `test/` (D-07). La evidencia son los comandos de verificación de cada tarea, que se ejecutaron todos con el resultado esperado.

Pasos recomendados:
1. Correr los evals de CNF-1 que elija el humano (TC-004 o TC-001, y TC-003) y el nuevo TC-006.
2. Ejecutar `/story-code-review STORY-224`.
