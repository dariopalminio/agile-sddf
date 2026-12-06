---
alwaysApply: false
type: story
id: STORY-209
kind: feat
slug: STORY-209-epica-agrupada-por-feature-desde-su-creacion
title: "Épica agrupada por feature desde su creación"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-05
updated: 2026-12-06
related:
  - EPIC-032-agrupar-historias-por-feature
  - STORY-208-agrupar-historias-de-epica-por-feature
---
[[EPIC-032-agrupar-historias-por-feature]]

# 📖 Historia: Épica agrupada por feature desde su creación

## Narrativa
**Como** Product Owner que crea una épica con `/epic-creation`  
**Quiero** que, al listar las historias, me pregunte el dominio, la capacidad y la feature de cada una y escriba cada historia planificada bajo el encabezado de su feature  
**Para** no tener que agrupar a mano el índice de la épica después de crearla

## Contexto y valor *(si aplica)*
Hoy `/epic-creation` pide cada historia como `Nombre: descripción` y la escribe en formato F1 en una lista plana. STORY-208 agrupa las historias de la plantilla bajo encabezados `### <Dominio>-<Capacidad>-<Feature>:` y hace que `/epic-format-validation` exija que cada feature tenga tres partes y al menos una historia. Sin esta historia, toda épica nueva sale plana y el Product Owner tiene que reorganizar el índice a mano antes de generar sus historias.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Las historias planificadas quedan bajo su feature
```gherkin
Dado que el Product Owner crea con "/epic-creation" la épica "Gestión de pedidos"
  Y asigna, en este orden, "Cancelar pedido no enviado" a la feature "Compras-Gestionar pedidos-Cancelar pedido", "Consultar estado del pedido" a la feature "Compras-Gestionar pedidos-Consultar pedido" y "Cancelar pedido pagado" a la feature "Compras-Gestionar pedidos-Cancelar pedido"
Cuando confirma la creación de la épica
Entonces la sección "Features/Historias" de su "epic.md" tiene los encabezados "### Compras-Gestionar pedidos-Cancelar pedido:" y "### Compras-Gestionar pedidos-Consultar pedido:", en ese orden y cada uno una sola vez
  Y bajo "### Compras-Gestionar pedidos-Cancelar pedido:" están "Cancelar pedido no enviado" y "Cancelar pedido pagado", y bajo "### Compras-Gestionar pedidos-Consultar pedido:" está "Consultar estado del pedido", todas en formato F1, sin "STORY-NNN"
  Y "/epic-format-validation" emite el veredicto APPROVED sobre la épica
```

### AC-2 - Escenario alternativo / error – Feature sin sus tres partes
```gherkin
Esquema del escenario: /epic-creation vuelve a pedir una feature mal formada
  Dado que el Product Owner está listando las historias en "/epic-creation"
  Cuando asigna la historia "Cancelar pedido no enviado" a la feature "<feature>"
  Entonces "/epic-creation" le vuelve a pedir la feature con la forma "<Dominio>-<Capacidad>-<Feature>"
    Pero no registra la historia hasta recibir una feature con exactamente tres partes no vacías separadas por "-"
Ejemplos:
  | feature                                   |
  | Compras-Cancelar pedido                   |
  | Compras--Cancelar pedido                  |
  | Compras-Gestionar-pedidos-Cancelar pedido |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/epic-creation` MUST escribir cada historia planificada en formato F1 bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature → cubierta por AC-1
- **Regla-2:** Las historias de una misma feature MUST quedar bajo un único encabezado, y los encabezados MUST seguir el orden en que se indicó cada feature por primera vez → cubierta por AC-1
- **Regla-3:** `/epic-creation` MUST NOT asignar IDs `STORY-NNN`: los asigna `/epic-generate-stories` → cubierta por AC-1
- **Regla-4:** Una feature sin exactamente tres partes no vacías separadas por `-` MUST pedirse de nuevo, sin registrar la historia → cubierta por AC-2

## ⚙️ Criterios no funcionales específicos *(si aplica)*

No aplica.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Proponer el dominio, la capacidad o la feature a partir del nombre de la historia.
- Que `/epic-from-project-plan` escriba la sección agrupada (fuera del alcance de EPIC-032).

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Dependencia:** STORY-208 (plantilla agrupada y regla de forma de `/epic-format-validation`).
- **Supuesto:** las épicas que crea `/epic-creation` salen siempre agrupadas; la lista plana sigue siendo válida para las épicas existentes y las de `/epic-from-project-plan`.
- **Supuesto:** los nombres de dominio, capacidad y feature no contienen guiones, porque el guion separa las tres partes del encabezado (mismo supuesto que STORY-208).
- **Archivos de cambio:** `skills/epic-creation/SKILL.md`, `skills/epic-creation/evals/evals.json`
