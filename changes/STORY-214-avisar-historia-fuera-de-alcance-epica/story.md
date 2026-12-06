---
alwaysApply: false
type: story
id: STORY-214
kind: feat
slug: STORY-214-avisar-historia-fuera-de-alcance-epica
title: "Aviso de historia que aborda lo que la épica deja fuera de alcance"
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

# 📖 Historia: Aviso de historia que aborda lo que la épica deja fuera de alcance

## Narrativa
**Como** Product Owner que planifica una historia de una épica con sección «Fuera de alcance»  
**Quiero** que `/story-analyze` me avise cuando la historia aborda algo que la épica declara fuera de alcance  
**Para** corregir la historia o la épica antes de implementar, y no descubrir el desvío en el code review o en la validación de la épica

## Contexto y valor *(si aplica)*
STORY-213 añadió a la plantilla de épica la sección opcional «Fuera de alcance» (clave `fuera-de-alcance`), pero ningún skill la consulta. `/story-analyze` ya compara la historia con la épica padre (Pasos 5b y 5c, Correlación 4) y registra «Restricciones respetadas», aunque de forma genérica: no lee esa sección. Sin esta comprobación, lo que la épica excluye solo queda escrito, nadie lo verifica.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – La historia aborda una exclusión de la épica
```gherkin
Dado que la épica "Gestión de pedidos" tiene la sección "Fuera de alcance" con "Devoluciones de pedidos entregados"
  Y su historia hija "Devolver un pedido entregado" quiere "devolver un pedido ya entregado"
Cuando el Product Owner ejecuta "/story-analyze" sobre esa historia
Entonces "analyze.md" marca "Restricciones respetadas" con ❌ citando "Devoluciones de pedidos entregados"
  Y registra una inconsistencia de tipo D con severidad WARNING
```

### AC-2 - Escenario alternativo – Sin aviso por fuera de alcance
```gherkin
Esquema del escenario: No hay aviso cuando la historia no aborda ninguna exclusión
  Dado que la historia hija de la épica "Gestión de pedidos" está en la situación <situación>
  Cuando el Product Owner ejecuta "/story-analyze" sobre esa historia
  Entonces "analyze.md" no registra ninguna inconsistencia de tipo D que cite la sección "Fuera de alcance" de la épica
Ejemplos:
  | situación                                                                                     |
  | la épica no tiene la sección "Fuera de alcance"                                               |
  | la historia "Cancelar un pedido pendiente" no aborda ninguna exclusión de la épica            |
  | la historia menciona "Devoluciones de pedidos entregados" solo en su propia sección de exclusión |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/story-analyze` MUST localizar en `epic.md` la sección de clave `fuera-de-alcance` con el título leído del template de épica (`docs/templates/epic-template.md` o, si no existe, el seed de `epic-creation`), nunca con un título fijo → cubierta por AC-1, AC-2
- **Regla-2:** Si la narrativa, los criterios de aceptación o las reglas de la historia abordan un elemento de esa sección, `/story-analyze` MUST marcar «Restricciones respetadas» con ❌ citando el elemento y registrar una inconsistencia de tipo D (WARNING), sin elevarla a ERROR → cubierta por AC-1
- **Regla-3:** Una mención dentro de la sección «🚫 Fuera de alcance» de la propia historia MUST NOT contar como abordaje → cubierta por AC-2
- **Regla-4:** Si la épica no tiene la sección, o no se encuentra la épica padre, `/story-analyze` MUST comportarse igual que antes de este cambio → cubierta por AC-2

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Convertir la desalineación en ERROR o bloquear `PLAN/DONE`.
- Comprobar el fuera de alcance de la épica en otros skills (`/epic-analyze`, `/epic-generate-stories`, `/story-code-review`).
- Crear un tipo de inconsistencia nuevo: se reutiliza el tipo D de la Correlación 4.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Dependencia:** STORY-213 (sección `fuera-de-alcance` en la plantilla de épica), ya implementada.
- **Supuesto:** origen en el análisis de impacto de STORY-213 (2026-12-06): es el único skill que compara una historia con su épica y no lee la nueva sección.
- **Archivos de cambio:** `skills/story-analyze/SKILL.md`, `skills/story-analyze/evals/evals.json`
