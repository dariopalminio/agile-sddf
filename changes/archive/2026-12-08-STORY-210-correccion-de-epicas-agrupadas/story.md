---
alwaysApply: false
type: story
id: STORY-210
kind: feat
slug: STORY-210-correccion-de-epicas-agrupadas
title: "Corrección de épicas agrupadas"
status: COMPLETED
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-05
updated: 2026-12-08
related:
  - EPIC-032-agrupar-historias-por-feature
  - STORY-208-agrupar-historias-de-epica-por-feature
---
[[EPIC-032-agrupar-historias-por-feature]]

# 📖 Historia: Corrección de épicas agrupadas

## Narrativa
**Como** Product Owner que corrige una épica agrupada por feature  
**Quiero** que `/epic-improve` me proponga la corrección de un encabezado de feature mal formado o de una feature sin historias, y que `/epic-refine` no inserte una historia huérfana bajo una feature que no le corresponde  
**Para** llevar la épica agrupada a APPROVED sin corregir encabezados ni reubicar historias a mano

## Contexto y valor *(si aplica)*
Tras STORY-208, `/epic-format-validation` reporta dos defectos nuevos en las épicas agrupadas: el encabezado de feature sin sus tres partes y la feature sin historias. `/epic-improve` corrige a partir de ese reporte, pero no tiene regla para ninguno de los dos, así que la épica no sale de NEEDS-REFINEMENT. Además, `/epic-refine` inserta cada historia huérfana (INT-02) tras la última línea del índice: en una épica agrupada la deja bajo la última feature, aunque no la implemente.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – /epic-improve elimina una feature vacía
```gherkin
Dado una épica cuyo "epic-format-validation-report.md" tiene verdict NEEDS-REFINEMENT y su único defecto es la feature sin historias "### Compras-Gestionar pedidos-Cancelar pedido:"
Cuando el Product Owner ejecuta "/epic-improve" sobre la épica y confirma el plan
Entonces "epic.md" queda sin ese encabezado y el resto de su sección de historias byte a byte igual
  Y "/epic-format-validation" emite el veredicto APPROVED sobre la épica
  Pero si el Product Owner no confirma el plan, "epic.md" no cambia
```

### AC-2 - Escenario alternativo – /epic-improve no inventa el dominio ni la capacidad
```gherkin
Dado una épica cuyo "epic-format-validation-report.md" tiene verdict NEEDS-REFINEMENT por el encabezado "### Cancelar pedido:", sin dominio ni capacidad
Cuando el Product Owner ejecuta "/epic-improve" sobre la épica
Entonces el plan le pide el dominio y la capacidad de la feature "Cancelar pedido"
  Y con las respuestas "Compras" y "Gestionar pedidos" el encabezado pasa a "### Compras-Gestionar pedidos-Cancelar pedido:"
  Pero sin respuesta el encabezado no cambia y el plan lo marca como pendiente de decisión del PO
```

### AC-3 - Escenario alternativo – /epic-refine inserta la huérfana sin asignarle una feature ajena
```gherkin
Dado una épica agrupada en las features "Compras-Gestionar pedidos-Cancelar pedido" y "Compras-Gestionar pedidos-Consultar pedido"
  Y la historia "STORY-903" declara la épica como "parent" pero no figura en su índice (INT-02)
Cuando el Product Owner ejecuta "/epic-refine" sobre la épica y confirma el plan
Entonces la línea F2 de "STORY-903" queda bajo el encabezado de feature que el Product Owner elige en el plan
  Pero si no elige ninguno, la línea queda antes del primer encabezado de feature, fuera de los grupos
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/epic-improve` MUST proponer eliminar el encabezado de una feature sin historias y MUST aplicarlo solo con confirmación → cubierta por AC-1
- **Regla-2:** `/epic-improve` MUST NOT deducir el dominio ni la capacidad de un encabezado incompleto: los pide al Product Owner y, sin respuesta, deja el defecto pendiente de su decisión → cubierta por AC-2
- **Regla-3:** `/epic-refine` MUST NOT insertar una historia huérfana bajo un encabezado de feature que el Product Owner no eligió → cubierta por AC-3

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Mover a otra feature una historia que ya figura en el índice.
- Deducir la feature de una historia a partir de su `story.md`, que no la registra (STORY-208).

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Dependencia:** STORY-208 (los dos defectos nuevos de `/epic-format-validation`). Según su AC-3, cada defecto se reporta en la línea del encabezado con una corrección esperada fija: «al menos una historia F1, F2 o F3 bajo la feature» para la feature sin historias y `### <Dominio>-<Capacidad>-<Feature>:` para el encabezado sin sus tres partes. Los evals de esta historia pueden usar un `epic-format-validation-report.md` fijo con esa forma sin esperar la entrega de STORY-208.
- **Supuesto:** en una épica sin encabezados de feature, `/epic-refine` sigue insertando las huérfanas tras la última línea del índice, como hoy; lo cubren los casos actuales de INT-02 de sus evals, no esta historia.
- **Archivos de cambio:** `skills/epic-improve/SKILL.md`, `skills/epic-improve/references/correction-rules.md`, `skills/epic-improve/evals/evals.json`, `skills/epic-refine/SKILL.md`, `skills/epic-refine/references/int-corrections.md`, `skills/epic-refine/evals/evals.json`
- Cubre **CS-4** de la épica EPIC-032.
