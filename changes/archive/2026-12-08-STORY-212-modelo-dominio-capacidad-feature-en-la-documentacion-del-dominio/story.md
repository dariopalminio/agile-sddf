---
alwaysApply: false
type: story
id: STORY-212
kind: docs
slug: STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio
title: "Modelo dominio-capacidad-feature en la documentación del dominio"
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

# 📖 Historia: Modelo dominio-capacidad-feature en la documentación del dominio

## Narrativa
**Como** Product Owner que lee la documentación del dominio  
**Quiero** que `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describan la jerarquía dominio → capacidad → feature → historia del glosario  
**Para** no encontrar la feature definida como «Capacidad del sistema» en un documento y como un comportamiento dentro de una capacidad en el glosario

## Contexto y valor *(si aplica)*
El glosario del dominio distingue la capacidad («gestionar pedidos») de la feature («cancelar un pedido»). Pero `domain-story-vs-feature.md` etiqueta la feature como «Capacidad del sistema» en su diagrama, `domain-work-item-hierarchy.md` solo describe épica → historia, sin las features que implementan las historias, y la fila «Épica (L2)» del `README.md` la define como «conjunto de historias». La historia alinea los tres documentos con el glosario, que ya está vigente. No describe el índice de historias agrupado por feature de `epic.md`, que introduce STORY-208, y por eso no depende de ella. Solo cambia Markdown dentro del límite de `docs` (ADR-0024).

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Los tres documentos usan el modelo del glosario
```gherkin
Dado "docs/domains/domain-story-vs-feature.md", "docs/domains/domain-work-item-hierarchy.md" y "README.md" actualizados por esta historia
Cuando el Product Owner ejecuta `git grep -n "Capacidad del sistema" -- docs README.md`
Entonces el comando no devuelve ninguna línea
  Y "domain-story-vs-feature.md" define dominio, capacidad y feature con las definiciones del glosario
  Y "domain-work-item-hierarchy.md" indica que las historias de una épica implementan features de la jerarquía dominio → capacidad → feature
  Y la fila «Épica (L2)» de "README.md" indica que las historias de la épica implementan features
```

### AC-2 - Escenario alternativo – La feature no se convierte en work item
```gherkin
Dado "docs/domains/domain-work-item-hierarchy.md" actualizado por esta historia
Cuando el Product Owner lee su tabla de niveles de work item
Entonces sigue listando solo Epic (L2) y Story (L1)
  Y el documento indica que dominio, capacidad y feature no tienen ID, estado ni directorio en "changes/"
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** Los tres documentos MUST usar las definiciones de dominio, capacidad y feature del glosario, sin redefinirlas → cubierta por AC-1
- **Regla-2:** Ningún documento de `docs/` ni el `README.md` MUST definir la feature como una capacidad → cubierta por AC-1
- **Regla-3:** La jerarquía de work items MUST conservar sus dos niveles, Epic (L2) y Story (L1) → cubierta por AC-2

## ⚙️ Criterios no funcionales específicos *(si aplica)*

[Por completar]

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Cambiar el glosario del dominio.
- Describir el formato de la sección de historias de `epic.md` o su agrupamiento por feature: lo hace `domain-epic-lifecycle` en STORY-208.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Independencia:** no depende de STORY-208. Describe el modelo del glosario, ya vigente, y no el índice agrupado de `epic.md`, así que puede entregarse antes o después de STORY-208 sin describir algo que no existe (C-2 de ADR-0024). Ninguna de las dos historias cambia los archivos de la otra.
- **Archivos de cambio:** `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md`, `README.md`
- Cubre **CS-8** de la épica EPIC-032.
