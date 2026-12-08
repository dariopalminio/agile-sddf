---
alwaysApply: false
type: tasks
id: STORY-214
slug: STORY-214-avisar-historia-fuera-de-alcance-epica-tasks
title: "Tasks: Aviso de historia que aborda lo que la épica deja fuera de alcance"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-214
design: STORY-214
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-214-avisar-historia-fuera-de-alcance-epica
---

<!-- Referencias -->
[[STORY-214-avisar-historia-fuera-de-alcance-epica]]

## 1. Evals primero (principio 11) — RED

- [x] T001 En `skills/story-analyze/evals/evals.json`, añadir TC-012 `fuera-de-alcance-abordado-emite-d` (happy-path): épica `changes/EPIC-20-gestion-pedidos/epic.md` «Gestión de pedidos» con `## Fuera de alcance` y `- Devoluciones de pedidos entregados`; historia «Devolver un pedido entregado» que quiere «devolver un pedido ya entregado»; `contains` `type: analyze`, `Devoluciones de pedidos entregados`, `❌`, `WARNING`, `verdict: APPROVED`; `not_contains` `verdict: NEEDS-CHANGES`; `threshold` 0.92; `description` con `[STORY-214 AC-1 / Regla-2]` (D-6, AC-1, Regla-2)
- [x] T002 En el mismo archivo, añadir TC-013 `epica-sin-fuera-de-alcance-sin-aviso` (épica sin la sección; `not_contains` `**Tipo:** D`), TC-014 `historia-no-aborda-exclusion-sin-aviso` («Cancelar un pedido pendiente»; `not_contains` `**Tipo:** D`, `Devoluciones de pedidos entregados`) y TC-015 `mencion-en-exclusion-propia-no-cuenta` (la mención vive solo en la sección «🚫 Fuera de alcance (Non-Goals)» de la historia; `not_contains` `**Tipo:** D`); los tres con `contains` `type: analyze`, `verdict: APPROVED`, fixture `context` como D-6 y `threshold` 0.92 (D-6, AC-2, Regla-3, Regla-4)
- [x] T003 En el mismo archivo, añadir TC-016 `titulo-personalizado-por-clave`: `docs/templates/epic-template.md` declara `## Exclusiones <!-- sección opcional · clave: fuera-de-alcance -->` y la épica usa `## Exclusiones` con «Devoluciones de pedidos entregados»; historia como TC-012; `contains` `type: analyze`, `Exclusiones`, `Devoluciones de pedidos entregados`, `verdict: APPROVED`; `not_contains` `verdict: NEEDS-CHANGES` (D-6, Regla-1)
- [x] T004 Subir `version` 1.3.0 → 1.4.0 y mencionar STORY-214 en la `description` del archivo; comprobar que es JSON válido sin BOM, con IDs TC-001…TC-016 únicos, y que `node scripts/verify-eval-inventory.js` termina con código 0 (D-6, Contratos de verificación #4)

## 2. Contrato de `/story-analyze` — GREEN

- [x] T005 En `skills/story-analyze/SKILL.md` Paso 0: añadir la línea de `CLI_ROOT` (solo para leer el seed del template de épica; nunca derivado de `REPO_ROOT`), con la redacción de `skills/epic-analyze/SKILL.md:98`; en `## Entrada`, añadir el template de épica opcional (`docs/templates/epic-template.md` → seed `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`) para el título de la clave `fuera-de-alcance` (D-2, Regla-1)
- [x] T006 En el Paso 2: añadir la extracción de las reglas `Regla-N` y definir el **ámbito comparado** (narrativa + AC-1…AC-N + Regla-N; ninguna otra sección, tampoco la «🚫 Fuera de alcance» de la historia) (D-1, Regla-2, Regla-3)
- [x] T007 En el Paso 5b: añadir el bloque «Exclusiones de la épica» con los 4 puntos de D-2 (título por clave desde el template, `## <título>` en `epic.md` fuera de bloques de código, `$EPIC_EXCLUSIONS` con las líneas `- ` de nivel superior, vacío y omisión silenciosa en los cuatro casos de ausencia), sin escribir ningún título literal (D-2, AC-1, AC-2, Regla-1, Regla-4)
- [x] T008 En el Paso 5c: añadir la pregunta sobre `$EPIC_EXCLUSIONS`, la definición de «abordar» con el ejemplo negativo «Cancelar un pedido pendiente», la regla «solo con evidencia clara», el registro `{elemento, ubicación}` y el formato del detalle de «Restricciones respetadas» de D-3 (D-3, AC-1, AC-2, Regla-2, Regla-3)
- [x] T009 En la Correlación 4: un hallazgo TIPO D (WARNING) independiente por elemento abordado, con los campos de la tabla de D-4, y la frase «Un hallazgo D por fuera de alcance nunca es ERROR (STORY-214)»; sin tocar la tabla de severidad ni las reglas del veredicto (D-4, AC-1, Regla-2)
- [x] T010 [P] En `## Objetivo › Qué hace este skill`: añadir la viñeta de D-5 tras «Detecta objetivos de la historia desalineados con la épica padre» (D-5, AC-1)
- [x] T011 [P] En `### Manejo de errores`: añadir la fila «Template de épica sin la clave `fuera-de-alcance`, o épica sin esa sección» → sin mensaje → «Omitir la comprobación de exclusiones y continuar» (D-5, Regla-4)

## 3. Verificación

- [x] T012 Verificar por bytes que `skills/story-analyze/SKILL.md` y `skills/story-analyze/evals/evals.json` no contienen U+FEFF ni CR, que `grep -c "## Fuera de alcance" skills/story-analyze/SKILL.md` da 0 y que `fuera-de-alcance` aparece en el Paso 5b (Riesgos, Contratos de verificación #1)
- [x] T013 Revisar el `SKILL.md` contra AC-1 y los tres ejemplos de AC-2 recorriendo los flujos F-1…F-5 de `design.md`, y confirmar que la tabla de severidad conserva D = WARNING (Contratos de verificación #2, #3)
- [x] T014 Ejecutar `npm test` y `npm run verify:repository`; ambos terminan con código 0 (Contratos de verificación #5) — `npm test` código 0; `npm run verify:repository` código 1 solo por S097-UT-011 (límite de 5 s, 7077 ms; pasa aislado en 4910 ms, ajeno a esta historia); los 13 pasos restantes del gate, ejecutados uno a uno, código 0
- [x] T015 Ejecutar `graphify update .` (AGENTS.md)
- [x] T016 Proponer al humano ejecutar `npm run test:eval -- story-analyze` (a su criterio, por cuota; AGENTS.md) (Contratos de verificación #6) — propuesto en el resumen final
