---
alwaysApply: false
type: tasks
id: STORY-215
slug: STORY-215-heredar-fuera-de-alcance-epica-tasks
title: "Tasks: Historias generadas con las exclusiones de la épica que las nombran"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-215
design: STORY-215
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-215-heredar-fuera-de-alcance-epica
---

<!-- Referencias -->
[[STORY-215-heredar-fuera-de-alcance-epica]]

## 1. Evals primero (principio 11) — RED

- [x] T001 [P] En `skills/epic-generate-stories/evals/evals.json`: añadir TC-016 (happy-path: dos exclusiones que nombran «Exportar pedidos», una con forma de orden; anotación `exclusiones heredadas de la épica: 2`; sin anotación en `cancelar-pedido`; sin `status: COMPLETED`), TC-017 (edge-case: épica sin la sección; sin anotación ni aviso de template) y TC-018 (edge-case: template y épica titulan la sección `## Exclusiones`; hereda `- Exportar pedidos a Excel`, no `- Imprimir etiquetas de envío`), con la forma de `input` y `threshold: 0.9` de TC-015; `version` 1.5.0 y `description` con «(STORY-215)» (D-6, AC-1, AC-2, Regla-1, Regla-2, Regla-3, Regla-4)
- [x] T002 [P] En `skills/epic-generate-all-stories/evals/evals.json`: añadir TC-010 (happy-path: `changes/EPIC-47-gestion-de-pedidos/epic.md` con `- Exportar pedidos a PDF: solo se genera CSV`, MAX_ID STORY-100; contiene la viñeta y `STORY-101-exportar-pedidos/story.md — exclusiones heredadas de la épica: 1`; `not_contains` `cancelar-pedido/story.md — exclusiones heredadas`), con la forma de `input` de TC-009; `version` 1.4.0 y `description` con «(STORY-215)» (D-6, AC-1, Regla-5)
- [x] T003 Comprobar que los dos `evals.json` son JSON válido, sin U+FEFF ni CR (por bytes, con Node), con IDs `TC-NNN` únicos, y que `node scripts/verify-eval-inventory.js` termina con código 0 (D-6, Contratos de verificación #1)

## 2. `/epic-generate-stories` — GREEN

- [x] T004 En `skills/epic-generate-stories/SKILL.md`, Paso 1b: resolver además el título de la sección con `clave: fuera-de-alcance` (`<título-exclusiones>`): ninguna → sin herencia y sin mensaje; dos o más → aviso `⚠️ Template inválido: clave fuera-de-alcance duplicada — las historias no heredan exclusiones de la épica` y continuar (D-1, AC-1, AC-2, Regla-1)
- [x] T005 En el mismo archivo, Paso 2: si la épica tiene `## <título-exclusiones>`, registrar como exclusiones de la épica sus viñetas `- ` de nivel superior con sus sub-ítems; sin la sección, lista vacía; la lectura no cambia `epic.md` (D-2, AC-1, AC-2, Regla-3)
- [x] T006 En el mismo archivo, Paso 4e: añadir la regla «Fuera de alcance heredado» con sus seis puntos (coincidencia por `<Nombre>` sin distinguir mayúsculas, como las viñetas de `notas` del Paso 2a, y cualquier nombre en una línea fusionada; destino = sección cuyo encabezado contiene «Fuera de alcance», en lugar de la línea de ejemplo y antes de las exclusiones inferidas; copia literal como dato; sin coincidencias igual que antes; solo `story.md` escritos en esta ejecución; template sin la sección → aviso) y el bloque opcional `## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*` en la estructura de fallback (D-3, AC-1, AC-2, Regla-2, Regla-3, Regla-4)
- [x] T007 En el mismo archivo, Paso 5: la línea del listado de una historia con exclusiones heredadas termina en ` — exclusiones heredadas de la épica: <n>`; añadir el aviso de template de historia sin sección «Fuera de alcance» (solo si alguna exclusión nombra una historia) y el aviso de clave duplicada; actualizar «Qué hace este skill» y `## Salida` con una mención breve (D-5, AC-1, AC-2)

## 3. `/epic-generate-all-stories` por referencia — GREEN

- [x] T008 En `skills/epic-generate-all-stories/SKILL.md`: Paso 4a (el punto «Paso 1b» resuelve también `clave: fuera-de-alcance` una vez para el lote; el punto «Paso 2» registra las exclusiones de cada épica, que nunca pasan a historias de otra), Paso 4b.5 (frase que remite a la regla «Fuera de alcance heredado» del Paso 4e de `epic-generate-stories`), fallback con el mismo bloque opcional «con las mismas reglas» y Paso 5 (anotación y avisos por referencia al Paso 5 de `epic-generate-stories`), sin copiar la regla (D-4, AC-1, Regla-5)

## 4. Verificación

- [x] T009 Verificar por bytes (Node) que los cuatro archivos editados no tienen U+FEFF ni CR, y que `grep -n "fuera-de-alcance\|exclusiones heredadas" skills/epic-generate-stories/SKILL.md skills/epic-generate-all-stories/SKILL.md` muestra la clave, la regla, la referencia y las formas del resumen (Riesgos, Contratos de verificación #2)
- [x] T010 Ejecutar `npm test` y `npm run verify:repository`; ambos terminan con código 0 (Contratos de verificación #3)
- [x] T011 Ejecutar `graphify update .` (AGENTS.md)
- [x] T012 A criterio humano (cuota): `npm run test:eval -- epic-generate-stories --only TC-016,TC-017,TC-018` y `npm run test:eval -- epic-generate-all-stories --only TC-010`; registrar el resultado en `implement-report.md` (Contratos de verificación #4, AC-1, AC-2) — evals LLM no ejecutados (a criterio humano, AGENTS.md): comandos registrados en implement-report.md
