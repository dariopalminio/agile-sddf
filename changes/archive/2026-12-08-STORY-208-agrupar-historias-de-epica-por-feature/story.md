---
alwaysApply: false
type: story
id: STORY-208
kind: feat
slug: STORY-208-agrupar-historias-de-epica-por-feature
title: "Agrupar las historias de la épica por feature"
status: COMPLETED
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-05
updated: 2026-12-08
related:
  - EPIC-032-agrupar-historias-por-feature
---
[[EPIC-032-agrupar-historias-por-feature]]

# 📖 Historia: Agrupar las historias de la épica por feature

## Narrativa
**Como** Product Owner que desglosa una épica en historias  
**Quiero** agrupar las historias de la épica bajo la feature que implementan, identificada por su dominio y su capacidad  
**Para** saber qué features entrega la épica y qué historias implementan cada una sin abrir cada `story.md`

## Contexto y valor *(si aplica)*
Hoy la sección de historias de la plantilla de épica es una lista plana (`- [Nombre feature 1]: [descripción breve]`) que confunde el nombre de la feature con el de la historia: no dice qué comportamiento del producto implementa cada historia ni cuántas historias necesita una feature. La propuesta (mejora-024) titula la sección «Features/Historias» y agrupa las historias bajo encabezados `### <Dominio>-<Capacidad>-<Feature>:`, con los términos del glosario del dominio: el **dominio** es un área funcional del producto (p. ej. Compras), la **capacidad** es una capacidad reconocible dentro de ese dominio (p. ej. Gestionar pedidos), la **feature** es un comportamiento concreto dentro de esa capacidad (p. ej. Cancelar pedido) y la **historia** es la unidad de trabajo que implementa esa feature; una feature agrupa una o varias historias. El índice de la épica queda así alineado con el modelo de la especificación viva, donde una historia alimenta una o varias features.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – La plantilla de épica agrupa las historias por feature
```gherkin
Dado la plantilla de épica actualizada por esta historia
Cuando el Product Owner la abre para redactar una épica nueva
Entonces la sección de clave "historias" se titula "Features/Historias"
  Y contiene dos encabezados de ejemplo con la forma "### <Dominio>-<Capacidad>-<Feature>:", cada uno seguido de al menos una línea de historia
  Y su comentario guía define dominio, capacidad, feature e historia con los ejemplos "Compras", "Gestionar pedidos" y "Cancelar pedido"
  Y su comentario guía indica que las líneas de historia bajo cada feature conservan los formatos F1, F2 y F3
  Y la estructura de "epic.md" del dominio del ciclo de vida de la épica describe los encabezados de feature junto a los formatos F1, F2 y F3
```

### AC-2 - Escenario con datos (Scenario Outline) – Los gates de épica leen la sección agrupada y la plana
```gherkin
Escenario: La forma de la sección de historias no altera su validación ni su índice
  Dado una épica con las historias "STORY-901", "STORY-902" y "STORY-903" en formato F2, cuyos "story.md" declaran esa épica como "parent"
    Y su sección de historias tiene la forma <forma>
  Cuando el Product Owner ejecuta "/epic-format-validation" y "/epic-analyze" sobre la épica
  Entonces "/epic-format-validation" no reporta defectos en la sección de historias
    Y "/epic-analyze" no reporta hallazgos INT-01, INT-02, INT-03, INT-04 ni INT-06
Ejemplos:
  | forma                                                                                                                                                   |
  | agrupada: "STORY-901" y "STORY-902" bajo "### Compras-Gestionar pedidos-Cancelar pedido:" y "STORY-903" bajo "### Compras-Gestionar pedidos-Consultar pedido:" |
  | plana: las tres líneas sin encabezados de feature                                                                                                        |
```

### AC-3 - Escenario alternativo / error – Un encabezado de feature vacío o mal identificado se reporta
```gherkin
Escenario: /epic-format-validation rechaza una feature inválida
  Dado una épica cuya sección de historias tiene en la línea 20 el encabezado "<encabezado>"
    Y bajo ese encabezado hay <historias>
  Cuando el Product Owner ejecuta "/epic-format-validation" sobre la épica
  Entonces el veredicto es NEEDS-REFINEMENT
    Y el reporte lista un defecto en la línea 20 con la corrección esperada "<corrección>"
Ejemplos:
  | encabezado                                       | historias                                                                                   | corrección                                         |
  | ### Compras-Gestionar pedidos-Cancelar pedido:   | ninguna línea de historia antes del siguiente encabezado                                    | al menos una historia F1, F2 o F3 bajo la feature  |
  | ### Cancelar pedido:                             | la línea "- [ ] **STORY-901** — Cancelar pedido: el cliente anula un pedido aún no enviado" | ### <Dominio>-<Capacidad>-<Feature>:               |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La sección de clave `historias` de la plantilla de épica MUST titularse «Features/Historias» y agrupar sus historias de ejemplo bajo encabezados `### <Dominio>-<Capacidad>-<Feature>:` → cubierta por AC-1
- **Regla-2:** Todo encabezado `###` de la sección de historias de una épica MUST tener tres partes no vacías separadas por `-` (dominio, capacidad y feature) y terminar en `:` → cubierta por AC-2, AC-3
- **Regla-3:** Toda feature MUST agrupar al menos una línea de historia antes del siguiente encabezado → cubierta por AC-3
- **Regla-4:** Las líneas de historia MUST conservar los formatos F1, F2 y F3, estén o no bajo un encabezado de feature → cubierta por AC-1, AC-2
- **Regla-5:** Una sección de historias sin encabezados de feature (lista plana) MUST seguir siendo válida → cubierta por AC-2

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Que `/epic-creation` y `/epic-from-project-plan` pregunten o deriven el dominio, la capacidad y la feature al escribir las historias planificadas.
- Que `/epic-generate-stories` limite sus propuestas de fusión a historias de una misma feature.
- Migrar al formato agrupado las épicas existentes, activas o archivadas.
- Exigir que, en una sección agrupada, toda línea de historia quede bajo una feature (mezcla de líneas sueltas y agrupadas).
- Registrar el dominio, la capacidad o la feature en el frontmatter de `story.md`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Supuesto:** los términos dominio, capacidad y feature son los que ya define el glosario del dominio (Domain, Capability, Feature); esta historia no los redefine.
- **Supuesto:** los nombres de dominio, capacidad y feature no contienen guiones, porque el guion separa las tres partes del encabezado.
- **Supuesto:** el `[ID Story n]` de la propuesta es el `**STORY-NNN**` del formato F2; una historia planificada todavía sin ID sigue en formato F1 bajo su feature.
- **Supuesto:** los skills que leen la sección de historias (`/epic-analyze`, `/epic-generate-stories`, `/epic-track-progress`, `/epic-refine`, `/story-implement`) la delimitan hasta el siguiente encabezado `## ` y solo leen las líneas de nivel superior que empiezan por `- `, de modo que los encabezados `###` no alteran su lectura; AC-2 lo verifica para `/epic-analyze`.
- Cubre **CS-2** de la épica EPIC-032.
- Cubre **CS-6** de la épica EPIC-032.
- Cubre **SMOKE-3** de la épica EPIC-032.
