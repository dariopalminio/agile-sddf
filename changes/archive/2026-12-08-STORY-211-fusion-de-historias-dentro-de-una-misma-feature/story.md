---
alwaysApply: false
type: story
id: STORY-211
kind: feat
slug: STORY-211-fusion-de-historias-dentro-de-una-misma-feature
title: "Fusión de historias dentro de una misma feature"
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

# 📖 Historia: Fusión de historias dentro de una misma feature

## Narrativa
**Como** Product Owner que genera las historias de una épica agrupada por feature  
**Quiero** que `/epic-generate-stories` y `/epic-generate-all-stories` solo me propongan fusionar historias planificadas de una misma feature y conserven los encabezados de feature al asignar IDs  
**Para** que ninguna feature quede vacía ni una historia acabe bajo una feature que no implementa

## Contexto y valor *(si aplica)*
Antes de asignar IDs, `/epic-generate-stories` y `/epic-generate-all-stories` proponen fusionar líneas F1 por los criterios de ADR-0024 (C-1, C-3, C-4), y la línea fusionada ocupa el lugar de la primera. En una épica agrupada, fusionar dos historias de features distintas deja la historia resultante bajo la primera feature y puede vaciar la segunda, que `/epic-format-validation` reporta como defecto desde STORY-208.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Asignar IDs conserva los encabezados de feature
```gherkin
Dado una épica con las features "Compras-Gestionar pedidos-Cancelar pedido", con dos historias planificadas, y "Compras-Gestionar pedidos-Consultar pedido", con una, sin archivos de cambio compartidos
Cuando el Product Owner ejecuta "/epic-generate-stories" sobre la épica
Entonces cada historia pasa a formato F2 bajo el mismo encabezado de feature
  Y los dos encabezados de feature quedan byte a byte iguales
  Y "/epic-format-validation" emite el veredicto APPROVED sobre la épica
```

### AC-2 - Escenario alternativo (Scenario Outline) – La fusión solo se propone dentro de una feature
```gherkin
Esquema del escenario: La fusión por archivo compartido solo se propone dentro de una feature
  Dado una épica agrupada donde las historias planificadas "Cancelar pedido no enviado" y "<otra historia>" citan "src/pedidos.js"
    Y están <ubicación>
  Cuando el Product Owner ejecuta "<skill>" sobre la épica y confirma cada fusión que se le propone
  Entonces <resultado>
Ejemplos:
  | otra historia          | ubicación                                                    | skill                      | resultado                                                                                                                                    |
  | Cancelar pedido pagado | bajo la feature "Compras-Gestionar pedidos-Cancelar pedido" | /epic-generate-stories     | se le propone fusionarlas y la línea fusionada queda en F2 bajo "### Compras-Gestionar pedidos-Cancelar pedido:"                              |
  | Consultar pedido       | bajo features distintas                                      | /epic-generate-stories     | no se le propone fusionarlas y el resumen registra "Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas" |
  | Consultar pedido       | bajo features distintas                                      | /epic-generate-all-stories | no se le propone fusionarlas y el resumen registra "Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas" |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** Al asignar IDs (F1 → F2), los encabezados de feature MUST quedar byte a byte iguales y cada historia bajo su encabezado → cubierta por AC-1
- **Regla-2:** La revisión del desglose MUST NOT proponer fusionar líneas F1 de features distintas, y el resumen MUST registrarla como `Fusión no propuesta · «<Nombre 1>» + «<Nombre 2>» — features distintas` → cubierta por AC-2
- **Regla-3:** Una fusión de dos líneas F1 de la misma feature MUST dejar la línea fusionada bajo ese encabezado → cubierta por AC-2
- **Regla-4:** `/epic-generate-all-stories` MUST aplicar las mismas reglas en cada épica que procesa → cubierta por AC-2

## ⚙️ Criterios no funcionales específicos *(si aplica)*

No aplica.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Proponer mover una historia a otra feature.
- Cambiar los criterios C-1 a C-5 de ADR-0024 en épicas sin encabezados de feature.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Dependencia:** STORY-208 (formato agrupado de la sección de historias).
- **Supuesto:** el aviso C-5 (objetivos mezclados) no cambia: sigue evaluándose sobre las líneas F1, estén o no agrupadas.
- **Archivos de cambio:** `skills/epic-generate-stories/SKILL.md`, `skills/epic-generate-stories/evals/evals.json`, `skills/epic-generate-all-stories/SKILL.md`, `skills/epic-generate-all-stories/evals/evals.json`
- Cubre **CS-5** de la épica EPIC-032.
