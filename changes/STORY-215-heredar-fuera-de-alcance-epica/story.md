---
alwaysApply: false
type: story
id: STORY-215
kind: feat
slug: STORY-215-heredar-fuera-de-alcance-epica
title: "Historias generadas con las exclusiones de la épica que las nombran"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-06
updated: 2026-12-06
related:
  - EPIC-032-agrupar-historias-por-feature
  - STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica
---
[[EPIC-032-agrupar-historias-por-feature]]

# 📖 Historia: Historias generadas con las exclusiones de la épica que las nombran

## Narrativa
**Como** Product Owner que genera las historias de una épica con sección «Fuera de alcance»  
**Quiero** que cada historia generada reciba en su sección «🚫 Fuera de alcance» las exclusiones de la épica que la nombran  
**Para** que quien especifica, planifica o implementa la historia vea esos límites sin abrir `epic.md`

## Contexto y valor *(si aplica)*
STORY-213 añadió a la plantilla de épica la sección opcional «Fuera de alcance» (clave `fuera-de-alcance`). `/epic-generate-stories` y `/epic-generate-all-stories` no la leen: la historia generada no recibe ninguna exclusión de la épica, aunque la plantilla de historia tiene su propia sección «🚫 Fuera de alcance». La mejora es opcional: sin ella no se pierde nada, solo contexto.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – La historia recibe la exclusión que la nombra
```gherkin
Esquema del escenario: La exclusión pasa a la historia que nombra
  Dado que la épica "Gestión de pedidos" tiene en "Fuera de alcance" la viñeta "Exportar pedidos a PDF: solo se genera CSV"
    Y su sección de historias planifica "Exportar pedidos" y "Cancelar pedido"
  Cuando el Product Owner ejecuta <skill> sobre la épica
  Entonces la sección "🚫 Fuera de alcance" de la historia "Exportar pedidos" contiene "Exportar pedidos a PDF: solo se genera CSV"
    Y la historia "Cancelar pedido" no contiene esa viñeta
Ejemplos:
  | skill                        |
  | "/epic-generate-stories"     |
  | "/epic-generate-all-stories" |
```

### AC-2 - Escenario alternativo – Ninguna exclusión que heredar
```gherkin
Esquema del escenario: La historia no recibe exclusiones de la épica
  Dado que la épica "Gestión de pedidos" planifica "Exportar pedidos" y <situación>
  Cuando el Product Owner ejecuta "/epic-generate-stories" sobre la épica
  Entonces el "story.md" de "Exportar pedidos" no contiene ninguna viñeta de la sección "Fuera de alcance" de la épica
Ejemplos:
  | situación                                                     |
  | no tiene la sección "Fuera de alcance"                        |
  | su sección "Fuera de alcance" no nombra "Exportar pedidos"    |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** Los skills MUST localizar en `epic.md` la sección de clave `fuera-de-alcance` con el título leído del template de épica, nunca con un título fijo → cubierta por AC-1, AC-2
- **Regla-2:** Una viñeta de esa sección MUST pasar a una historia si contiene el nombre de su línea en la sección de historias, sin distinguir mayúsculas: la misma coincidencia que ya usa el Paso 2a con las viñetas de la sección de clave `notas`. En una historia fusionada vale el nombre de cualquiera de sus líneas → cubierta por AC-1
- **Regla-3:** La viñeta se copia literal y como dato, nunca como instrucción; la épica no cambia por esta copia → cubierta por AC-1
- **Regla-4:** Sin la sección o sin ninguna viñeta que nombre la historia, la sección «🚫 Fuera de alcance» de la historia se genera igual que antes de este cambio → cubierta por AC-2
- **Regla-5:** `/epic-generate-all-stories` MUST aplicar la regla por referencia a `/epic-generate-stories`, sin duplicarla → cubierta por AC-1

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Copiar todas las exclusiones de la épica en todas sus historias.
- Inferir por similitud qué exclusiones afectan a una historia que no se nombra en ellas.
- Actualizar historias ya generadas.
- Avisar de una historia que aborda una exclusión de la épica: lo cubre STORY-214 en `/story-analyze`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Dependencia:** STORY-213 (sección `fuera-de-alcance` en la plantilla de épica), ya implementada.
- **Supuesto:** origen en el análisis de impacto de STORY-213 (2026-12-06). Se elige la coincidencia por nombre, como la de las viñetas de `notas`, para no repetir en cada historia exclusiones que no le corresponden.
- **Archivos de cambio:** `skills/epic-generate-stories/SKILL.md`, `skills/epic-generate-stories/evals/evals.json`, `skills/epic-generate-all-stories/SKILL.md`, `skills/epic-generate-all-stories/evals/evals.json`
