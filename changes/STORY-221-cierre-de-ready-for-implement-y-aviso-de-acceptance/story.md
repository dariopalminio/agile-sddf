---
alwaysApply: false
type: story
id: STORY-221
kind: feat
slug: STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
title: "Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-217-adr-de-workflow-sin-acceptance
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE

## Narrativa
**Como** practitioner que actualiza su proyecto a Agile-SDDF 7.0.0 con historias en valores de estado legados  
**Quiero** que `/skill-preflight` me avise de cada historia en `ACCEPTANCE/*` con su destino `VERIFY/DONE` y que los skills dejen de aceptar `READY-FOR-IMPLEMENT`  
**Para** saber qué historias editar a mano sin que ningún skill las migre ni las procese con un estado retirado

## Contexto y valor *(si aplica)*
ADR-0022 abrió una ventana de compatibilidad para `READY-FOR-IMPLEMENT` que 7.0.0 cierra. A la vez, las historias que queden en `ACCEPTANCE/*` necesitan un aviso: la épica decidió que solo `skill-preflight` avisa y que la edición a `VERIFY/DONE` es manual. `story-implement` y `story-implement-tasks` además pierden el origen de rework de aceptación.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Aviso de historia legada en ACCEPTANCE
```gherkin
Dado un proyecto actualizado a 7.0.0 con una historia STORY-NNN en ACCEPTANCE/DONE en changes/
Cuando el usuario ejecuta /skill-preflight
Entonces emite un [WARNING] para esa story.md con destino VERIFY/DONE
  Y no escribe ningún archivo
```

### AC-2 - Escenario alternativo – Sin aviso de READY-FOR-* ni de historias archivadas
```gherkin
Dado una historia activa en READY-FOR-IMPLEMENT/DONE y una historia archivada en changes/archive/ con status ACCEPTANCE
Cuando el usuario ejecuta /skill-preflight
Entonces no emite ningún aviso de READY-FOR-*
  Y no emite el aviso de ACCEPTANCE para la historia archivada
```

### AC-3 - Escenario alternativo – READY-FOR-IMPLEMENT rechazado
```gherkin
Dado una historia STORY-NNN en READY-FOR-IMPLEMENT/DONE
Cuando el usuario ejecuta /story-implement STORY-NNN o /story-implement-tasks STORY-NNN
Entonces el skill rechaza la historia por estado no válido
  Y story.md no cambia
```

### AC-4 - Escenario alternativo – epic-analyze sin estados retirados
```gherkin
Dado una épica con una historia hija en READY-FOR-IMPLEMENT/DONE y otra en ACCEPTANCE/DONE
Cuando el usuario ejecuta /epic-analyze sobre la épica
Entonces la historia en READY-FOR-IMPLEMENT/DONE queda no-clasificable y se reporta como hallazgo MAD-03
  Y la historia en ACCEPTANCE/DONE también queda no-clasificable y se reporta como hallazgo MAD-03
```

### AC-5 - Escenario alternativo – Rework con origen de aceptación ya no reconocido
```gherkin
Dado una historia STORY-NNN en IMPLEMENT/TODO con un fix-directives.md cuyo based-on es acceptance-report.md
Cuando el usuario ejecuta /story-implement STORY-NNN o /story-implement-tasks STORY-NNN
Entonces el skill avisa que el origen del rework es desconocido y continúa el rework
  Y no muestra /story-acceptance como gate de origen
```

### AC-6 - Cierre del contrato de salida – CS-4 de EPIC-033
```gherkin
Dado que las historias de "EPIC-033" están implementadas
Cuando se verifica el criterio de salida "CS-4" de "EPIC-033"
Entonces /skill-preflight emite un [WARNING] por cada story.md activa de changes/ con status ACCEPTANCE, con destino VERIFY/DONE, sin modificar archivos
  Y /skill-preflight ya no avisa de READY-FOR-*
  Y /story-implement y /story-implement-tasks rechazan READY-FOR-IMPLEMENT/DONE
  Y /epic-analyze deja de tratar READY-FOR-IMPLEMENT como valor legado
```

### AC-7 - Cierre del contrato de salida – SMOKE-2 de EPIC-033
```gherkin
Dado un proyecto actualizado a 7.0.0 con una historia STORY-NNN en ACCEPTANCE/DONE en changes/
Cuando el usuario ejecuta /skill-preflight y después /story-delivery STORY-NNN
Entonces skill-preflight emite un [WARNING] con destino VERIFY/DONE sin escribir ningún archivo y story-delivery rechaza la historia sin cambiar story.md
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/skill-preflight` MUST NOT modificar ningún archivo al avisar de `ACCEPTANCE/*`. → cubierta por [AC-1]
- **Regla-2:** El aviso solo aplica a las `story.md` activas de `changes/`, nunca a `changes/archive/`. → cubierta por [AC-2]
- **Regla-3:** Los `evals.json` de `skill-preflight` MUST incluir el caso legado de `ACCEPTANCE`. → cubierta por [AC-1]
- **Regla-4:** `epic-analyze` trata una historia hija en `READY-FOR-IMPLEMENT` o en `ACCEPTANCE` como `no-clasificable` (MAD-03), sin nota de valor legado. → cubierta por [AC-4]
- **Regla-5:** `story-implement` y `story-implement-tasks` MUST NOT nombrar `story-acceptance` como escritor de `fix-directives.md` ni como gate de origen del rework. → cubierta por [AC-5] y NFR-2

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **NFR-1:** `git grep -nE "READY-FOR-(IMPLEMENT|DEV|PLAN)" -- skills` solo devuelve los casos de rechazo de los evals; los README de `story-plan` y `story-implement-tasks` ya no muestran `READY-FOR-PLAN/DONE`.
- **NFR-2:** `git grep -nE "ACCEPTANCE|story-acceptance|acceptance-report" -- skills/story-implement skills/story-implement-tasks skills/story-plan skills/epic-refine` solo devuelve los casos de los evals que ejercitan el rechazo o el aviso.
- **NFR-3:** `npm test` y `npm run verify:repository` pasan sin errores.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Una migración automática con `memory-system migrate`.
- Que `/story-delivery` acepte `ACCEPTANCE/DONE` como alias.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-221 — Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE

- **Dependencia:** STORY-217 (ADR-0025): duración de la ventana del aviso de `ACCEPTANCE` (propuesta: hasta 8.0.0). No se planifica antes de que STORY-217 esté entregada.
- **Decisión del PO (2026-12-08):** decisión abierta n.º 5 de la épica: `epic-analyze` trata una hija en `ACCEPTANCE` como MAD-03 desde 7.0.0, sin fila ni nota de valor legado, el mismo destino que `READY-FOR-IMPLEMENT`; los valores legados solo se tratan con el aviso de `skill-preflight`. La registra ADR-0025 (STORY-217), decisión n.º 5.
- **Decisión del PO (2026-12-08):** los evals de rechazo nombran `READY-FOR-IMPLEMENT` (NFR-1); CS-6 de EPIC-033 debe permitir esos casos en el grep de `READY-FOR-*`, igual que ya los permite en el de `ACCEPTANCE`.
- **Dependencia:** STORY-219 retira a `story-acceptance` como escritor de `fix-directives.md`; esta historia retira su origen `acceptance-report.md` en `story-implement` y `story-implement-tasks`. Las dos se entregan en la misma versión (7.0.0).
- **Orden de VERIFY (SMOKE-2):** `/story-verify STORY-221` se ejecuta con STORY-219 al menos en `VERIFY/DONE`, para que `verify-report.md` registre AC-7 de punta a punta: el aviso de `/skill-preflight` (esta historia) y el rechazo de `ACCEPTANCE/DONE` en `/story-delivery` (STORY-219). Ese `verify-report.md` es la evidencia que `/epic-validate --mode manual` toma para SMOKE-2.
- **Archivos de cambio:** `skills/skill-preflight/SKILL.md`, `skills/skill-preflight/README.md`, `skills/skill-preflight/evals/evals.json`, `skills/story-implement/SKILL.md`, `skills/story-implement/README.md`, `skills/story-implement/evals/evals.json`, `skills/story-implement-tasks/SKILL.md`, `skills/story-implement-tasks/README.md`, `skills/story-implement-tasks/evals/evals.json`, `skills/epic-analyze/SKILL.md`, `skills/epic-analyze/evals/evals.json`, `skills/story-plan/SKILL.md`, `skills/story-plan/README.md`, `skills/story-plan/evals/evals.json`, `skills/epic-refine/references/int-corrections.md`, `skills/epic-refine/references/sal-corrections.md`, `skills/story-analyze/evals/evals.json`
- **Hallazgo colateral de la épica:** `skills/story-plan/README.md` y `skills/story-implement-tasks/README.md` muestran `READY-FOR-PLAN/DONE`, un estado que nunca existió.
- Cubre el criterio de salida CS-4 de EPIC-033: Los avisos y alias de valores legados cambian:
- Cubre SMOKE-2 de EPIC-033: Historia legada en ACCEPTANCE
