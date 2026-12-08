---
alwaysApply: false
type: story
id: STORY-213
kind: feat
slug: STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica
title: "Sección opcional «Fuera de alcance» en la épica"
status: COMPLETED
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-06
updated: 2026-12-08
related:
  - EPIC-032-agrupar-historias-por-feature
---
[[EPIC-032-agrupar-historias-por-feature]]

# 📖 Historia: Sección opcional «Fuera de alcance» en la épica

## Narrativa
**Como** Product Owner que define una épica  
**Quiero** contar en la plantilla de épica con una sección opcional «Fuera de alcance» y que `/epic-creation` me ofrezca completarla  
**Para** dejar explícito qué no abordará la épica sin mezclarlo con las decisiones y acuerdos de las Notas

## Contexto y valor *(si aplica)*
La plantilla de épica solo tiene `## Alcance`: lo que la épica no cubre acaba como una viñeta suelta en `## Notas` (por ejemplo, EPIC-032). La plantilla de historia ya tiene su sección opcional de fuera de alcance; la de épica no. Origen: mejora-024, segunda parte. La sección es opcional: las épicas que no la usan no cambian y siguen aprobando.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – La épica registra lo que queda fuera de alcance
```gherkin
Dado que el Product Owner crea con "/epic-creation" la épica "Gestión de pedidos" sin "--quick"
Cuando acepta completar la sección "Fuera de alcance" y escribe "Devoluciones de pedidos entregados"
Entonces su "epic.md" tiene la sección "## Fuera de alcance" entre "## Alcance" y "## Features/Historias"
  Y esa sección contiene "Devoluciones de pedidos entregados"
  Y "/epic-format-validation" emite el veredicto APPROVED sobre la épica
```

### AC-2 - Escenario alternativo – Una épica sin la sección sigue siendo válida
```gherkin
Esquema del escenario: La sección "Fuera de alcance" no se exige
  Dado que el Product Owner obtiene una épica <origen>
  Cuando ejecuta "/epic-format-validation" sobre ella
  Entonces su "epic.md" no tiene la sección "## Fuera de alcance"
    Y el veredicto es APPROVED
Ejemplos:
  | origen                                                                          |
  | con "/epic-creation --quick"                                                    |
  | con "/epic-creation" respondiendo "no" a completar la sección "Fuera de alcance" |
  | existente, creada antes de este cambio, sin esa sección                         |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La plantilla de épica (`docs/templates/epic-template.md` y su seed, idénticos) MUST declarar `## Fuera de alcance` como sección opcional, con la clave `fuera-de-alcance`, inmediatamente después de la sección de clave `alcance` → cubierta por AC-1
- **Regla-2:** `/epic-format-validation` y la migración `memory-system migrate --from=epic-template-v1` MUST NOT exigir ni insertar la sección `fuera-de-alcance` cuando la épica no la tiene → cubierta por AC-2
- **Regla-3:** `/epic-creation` MUST ofrecer completar la sección salvo con `--quick`, y MUST omitirla del `epic.md` si el Product Owner no la completa → cubierta por AC-1, AC-2

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Que `/epic-from-project-plan` escriba la sección: el roadmap no declara qué queda fuera de alcance.
- Migrar las épicas existentes o archivadas para mover su «Fuera de alcance» de Notas a la nueva sección.
- Reglas de forma nuevas en `/epic-format-validation`, `/epic-improve` o `/epic-refine` para la sección.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Supuesto:** el título es `## Fuera de alcance`, sin emoji ni «(Non-Goals)», para seguir el estilo de las demás secciones de la plantilla de épica (decisión del PO, 2026-12-06).
- **Supuesto:** la infraestructura ya trata secciones opcionales de forma genérica: `readTemplateContract` las marca `obligatoria: false`, `planEpicMigration` no las inserta si faltan, `/epic-format-validation` solo exige las obligatorias y `/epic-creation` pregunta por ellas en su Paso 5.
- **Archivos de cambio:** `docs/templates/epic-template.md`, `skills/epic-creation/assets/epic-template.md`, `test/epic-template.test.js`, `docs/domains/domain-epic-lifecycle.md`, `skills/epic-creation/SKILL.md`, `skills/epic-creation/evals/evals.json`, `skills/epic-from-project-plan/SKILL.md`
- Cubre **CS-9** de la épica EPIC-032.
