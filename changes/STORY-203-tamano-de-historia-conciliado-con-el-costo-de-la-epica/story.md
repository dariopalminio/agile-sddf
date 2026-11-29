---
alwaysApply: false
type: story
id: STORY-203
kind: feat
slug: STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica
title: "Tamaño de historia conciliado con el costo de la épica"
status: CODE-REVIEW
substatus: IN-PROGRESS
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Tamaño de historia conciliado con el costo de la épica

## Narrativa
**Como** Solo Builder que especifica una historia que FINVEST considera demasiado grande  
**Quiero** que `/story-evaluation` no emita `SPLIT` cuando el ADR-0024 lo justifica (umbral de costo, excepción documentada o decisión del PO registrada en la historia) y no cuente como escenarios las filas de datos de un mismo escenario, que `/story-split` no divida cuando el corte comparte archivos o exige coordinar el orden entre hermanas y que `/story-specify` no invoque el split sobre una historia con esa decisión  
**Para** no aprobar a mano un veredicto `SPLIT` ni volver a partir lo que ya se reagrupó

## Contexto y valor *(si aplica)*
La rúbrica de S cuenta cada fila de `Ejemplos` como un escenario (`skills/story-evaluation/SKILL.md:311`) y, con `S = 1`, la fila 3 de la tabla de veredicto emite `SPLIT` (`skills/story-evaluation/SKILL.md:151`). STORY-190 y STORY-191 obtuvieron `S = 1` con 6 y 11 casos contando esas filas, justo la técnica con la que la reagrupación de EPIC-029 las acotó, y sus `finvest-evaluation-report.md` se aprobaron a mano: un reporte que la tabla de veredicto no puede producir. Como `/story-specify` invoca `/story-split` ante `SPLIT` o ante `NEEDS-REFINEMENT` con `S – Small: 1 / 5` (`skills/story-specify/SKILL.md:205`), conciliar el tamaño solo en `/story-evaluation` no basta.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Historia grande con el tamaño conciliado
```gherkin
Escenario: Historia grande conciliada por <vía>
  Dado una historia STORY-NNN con "S – Small = 1" y, en sus notas adicionales, <líneas>
  Cuando el usuario ejecuta "/story-specify STORY-NNN"
  Entonces "finvest-evaluation-report.md" no tiene "verdict: SPLIT", conserva "S – Small: 1 / 5" y registra la línea "Conciliación de tamaño (ADR-0024): <vía> — <evidencia>"
    Y "/story-specify" no invoca "/story-split"
Ejemplos:
  | vía             | líneas                                                                                                     | evidencia                            |
  | umbral          | la línea "Archivos de cambio" con 3 "SKILL.md" y 12 archivos, sin la línea "Tamaño (ADR-0024)"             | 3 "SKILL.md" y 12 archivos de cambio |
  | decisión del PO | la línea "Tamaño (ADR-0024): decisión del PO — <motivo> (<YYYY-MM-DD>)", sin la línea "Archivos de cambio" | <motivo>                             |
```

### AC-2 - Escenario alternativo / error – Sin vía de conciliación
```gherkin
Dado una historia STORY-NNN con "S – Small = 1", sin las líneas "Tamaño (ADR-0024)" ni "Archivos de cambio"
  Y ninguna otra dimensión INVEST con score 1
Cuando el usuario ejecuta "/story-evaluation STORY-NNN"
Entonces "finvest-evaluation-report.md" tiene "verdict: SPLIT", como antes de esta épica
  Pero no registra ninguna línea "Conciliación de tamaño (ADR-0024)"
```

### AC-3 - Escenario alternativo – /story-split no divide un corte que comparte archivos
```gherkin
Dado una historia STORY-NNN cuyo corte propuesto deja dos hermanas con cambios de complejidad local en el mismo "skills/<skill>/SKILL.md"
Cuando el usuario ejecuta "/story-split STORY-NNN" y confirma la propuesta de no dividir, que nombra el criterio C-1 de ADR-0024
Entonces no se crea ningún directorio "STORY-*" nuevo
  Y "story.md" registra en sus notas adicionales la línea "Tamaño (ADR-0024): excepción C-1 — <motivo> (<YYYY-MM-DD>)"
```

### AC-4 - Escenario con datos – Las filas de Ejemplos no cuentan como escenarios
```gherkin
Dado una historia STORY-NNN con dos escenarios independientes y un escenario con 6 filas de "Ejemplos"
Cuando el usuario ejecuta "/story-evaluation STORY-NNN"
Entonces la rúbrica de S cuenta 3 escenarios, no 8
  Y la tabla de 6 filas baja S como máximo un nivel respecto del que dan esos 3 escenarios, sin producir "S – Small = 1"
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** con `S – Small = 1`, `/story-evaluation` MUST evaluar las tres vías de ADR-0024 (umbral, excepción documentada y decisión del PO) y registrar en `finvest-evaluation-report.md` la primera que aplica con la línea `**Conciliación de tamaño (ADR-0024):** <vía> — <evidencia>`; sin la línea `Archivos de cambio` en `story.md`, la vía del umbral no aplica → cubierta por [AC-1, AC-2]
- **Regla-2:** la conciliación MUST cambiar solo la aplicación de la fila 3 de la tabla de veredicto: el score de S se conserva, el veredicto sale de las filas siguientes y no se crean valores de veredicto (G-03 de `validation-contract-policy`) → cubierta por [AC-1, AC-2]
- **Regla-3:** un escenario con `Ejemplos` MUST contar como un escenario; sus filas solo pueden bajar S un nivel y nunca producen `S – Small = 1` por sí solas → cubierta por [AC-4]
- **Regla-4:** `/story-split` MUST evaluar C-1 a C-4 de ADR-0024 sobre su corte antes de escribir y, si el corte viola alguno, proponer no dividir y no crear archivos sin confirmación humana; con esa confirmación, registra la línea `Tamaño (ADR-0024): excepción C-<n>` → cubierta por [AC-3]
- **Regla-5:** `/story-specify` MUST NOT invocar `/story-split` cuando `finvest-evaluation-report.md` registra una conciliación de tamaño; la línea `Tamaño (ADR-0024): decisión del PO` la escribe solo el PO, a mano → cubierta por [AC-1]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos de la conciliación se escriben en el `evals/evals.json` de `story-evaluation`, `story-split` y `story-specify` antes de cambiar sus `SKILL.md` (principio 11 de la constitución); `npm run test:eval` de esos skills se ejecuta a mano (principio 14).

- **CNF-2 — FINVEST sin relajar:** las rúbricas de F y de las demás dimensiones INVEST, los pesos y las filas 1, 2, 4 y 5 de la tabla de veredicto no cambian; S sigue midiendo el tamaño.

- **CNF-3 — Plantilla idéntica:** tras añadir `story-split` a la anotación `escritor:` de la línea `Tamaño (ADR-0024)`, `docs/templates/story-template.md` y `skills/story-creation/assets/story-template.md` siguen siendo idénticas.

- **CNF-4 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Proponer fusiones de líneas F1 al generar historias: STORY-202.
- Un valor de veredicto nuevo (`APPROVED-WITH-EXCEPTION`) o quitar la fila 3 de la tabla de veredicto, alternativas que descarta ADR-0024.
- Cambiar el umbral de tamaño: solo se revisa con un ADR nuevo.
- Editar los `finvest-evaluation-report.md` aprobados a mano de STORY-190 y STORY-191, que son registros históricos.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** generada por `/epic-generate-stories` el 2026-11-28 desde `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, historia «Tamaño de historia conciliado con el costo de la épica».
- Cubre **CS-3** y **SMOKE-2** de la épica; de **CS-6**, FR-031, FR-032 y FR-034; y de **CS-7**, los `evals.json` de `story-evaluation`, `story-split` y `story-specify`.
- **Dependencia:** STORY-207, que añade la línea `Tamaño (ADR-0024)` a la plantilla de historia; esta historia solo añade `story-split` a la anotación `escritor:` de esa línea.
- **Punto de partida:** `/story-split` ya nombra el over-splitting como anti-patrón, sin un criterio operativo (`skills/story-split/SKILL.md:90`).
- **Rúbrica FINVEST:** esta historia se especifica con la rúbrica actual, que todavía no concilia el tamaño; si obtiene `SPLIT`, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `skills/story-evaluation/SKILL.md`, `skills/story-evaluation/assets/evaluation-output-template.md`, `skills/story-evaluation/evals/evals.json`, `skills/story-split/SKILL.md`, `skills/story-split/evals/evals.json`, `skills/story-specify/SKILL.md`, `skills/story-specify/evals/evals.json`, `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md`, `docs/requirements/functional/FR-031-evaluacion-de-calidad-con-rubrica-finvest.md`, `docs/requirements/functional/FR-032-division-de-historias-grandes-story-splitting.md`, `docs/requirements/functional/FR-034-orquestacion-del-ciclo-de-especificacion-con-gate.md`
