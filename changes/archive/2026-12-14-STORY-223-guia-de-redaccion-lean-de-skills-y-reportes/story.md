---
alwaysApply: false
type: story
id: STORY-223
kind: chore
slug: STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
title: "Guía de redacción lean de skills y reportes"
status: COMPLETED
substatus: DONE
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-14
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: Guía de redacción lean de skills y reportes

## Narrativa
**Como** mantenedor de Agile-SDDF que va a compactar los siete skills críticos del pipeline de historia y sus reportes  
**Quiero** una sección de redacción lean en `docs/guides/best-practices-for-skills.md` y una regla semántica en `docs/guardrails/gr-skill-creation-checklist.md` que remita a ella  
**Para** que las ocho historias de compactación de EPIC-034 apliquen el mismo criterio y lleguen al −30 % de bytes sin romper pruebas, gates ni evals

## Contexto y valor *(si aplica)*
Los siete SKILL.md críticos suman 381 KB, el 38 % de los bytes de los 42 SKILL.md del repositorio, y con sus cinco agentes locales llegan a 427 KB (línea base de la épica). Las otras ocho historias de la épica recortan archivos distintos: sin un criterio común, cada una decidiría por su cuenta qué conservar. Un recorte descuidado rompe pruebas, gates o evals que leen literales, o deja sin datos a los skills que leen los reportes. Hoy la guía solo pide un cuerpo conciso y mover el volumen a `references/` (línea 111), sin criterios de redacción ni de reportes, y el guardrail solo fija límites de tamaño, como las 500 líneas de `SKILL.md` y el presupuesto de la descripción.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Redacción lean de SKILL.md y agentes locales
```gherkin
Dado docs/guides/best-practices-for-skills.md sin una sección de redacción lean
Cuando el mantenedor agrega la sección
Entonces la sección se aplica a SKILL.md, agentes locales y reportes
  Y enumera las anclas que se conservan, de tests, gates, evals y consumidores, y cómo inventariarlas en el design.md de cada historia
  Y nombra lo que se elimina y cómo se reescribe: una instrucción por línea, tablas para parámetros, errores y transiciones, y el porqué solo cuando cambia la conducta
  Y fija la medición con wc -c y wc -l sobre archivos con finales de línea LF
```

### AC-2 - Escenario principal – Reglas de reporte ejecutivo
```gherkin
Dado la sección de redacción lean de la guía
Cuando el mantenedor la consulta para compactar la plantilla de un reporte
Entonces la guía le pide declarar un presupuesto de líneas y remitir por ID a story.md, design.md o tasks.md en lugar de copiarlos
  Y detallar solo hallazgos, bloqueos y criterios incumplidos, y resumir lo que pasa
  Y no pegar la salida de los comandos
  Y conservar las secciones y claves que leen sus consumidores, con "## Veredicto" como primera sección en los reportes de validación
```

### AC-3 - Escenario principal – Regla semántica que remite a la guía
```gherkin
Dado la lista "Semantic rules (AI / human review)" de docs/guardrails/gr-skill-creation-checklist.md
Cuando el mantenedor agrega la regla de redacción lean
Entonces la regla enlaza la sección de la guía en lugar de copiar su contenido
  Y la guía explica cómo se concilia con la regla semántica existente que pide explicar el porqué de cada regla
  Y npm run verify:repository pasa
```

### AC-4 - Escenario alternativo – Texto redundante que es un ancla
```gherkin
Esquema del escenario: Texto redundante que es un ancla
  Dado una sección de un SKILL.md que parece redundante, pero que contiene <ancla>, que lee <lector>
  Cuando el mantenedor aplica la guía para decidir si la elimina
  Entonces la guía la clasifica como ancla que se conserva
    Pero permite compactar el resto de su contenido mientras <ancla> no cambie
  Ejemplos:
    | ancla                                                           | lector                                                   |
    | el encabezado "## DoD aplicable"                                | test/dod-story.test.js                                   |
    | el marcador SDDF-FIXED-LAYOUT: v1                               | scripts/verify-fixed-layout.js                           |
    | el mensaje "❌ Entrega bloqueada: criterios incumplidos del DoD" | un contains de skills/story-delivery/evals/evals.json    |
    | el encabezado "## Ciclo de corrección — ronda N"                | story-code-review y story-verify, en implement-report.md |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La guía MUST cubrir las cuatro familias de anclas de la épica: tests, gates, evals (literales de `contains`, `not_contains` y `output_contains`) y consumidores (secciones, claves y numeración de pasos que leen otros skills y las guías). → cubierta por [AC-1, AC-4]
- **Regla-2:** Una sección cuyo literal lee un test, un gate, un eval o un consumidor MUST conservarse aunque parezca redundante. → cubierta por [AC-4]
- **Regla-3:** La regla del guardrail MUST remitir a la guía y MUST NOT duplicar su contenido: el criterio vive en un solo lugar. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
[Por completar]

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Compactar skills, agentes o plantillas de reportes: lo hacen STORY-224 a STORY-231 aplicando esta guía.
- Scripts o linters que midan el tamaño o detecten duplicación: quedan para la épica del CLI determinista.
- Cambiar las reglas deterministas del guardrail, como las de *Frontmatter & discovery* y *Context budget*.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-223 — Guía de redacción lean de skills y reportes

- **Dependencia:** ninguna. Las demás historias de EPIC-034 aplican esta guía, así que va primera en el orden sugerido de la épica.
- **Supuesto:** la regla nueva se redacta en inglés, como el resto de `gr-skill-creation-checklist.md`.
- **Tipo:** `chore` y no `docs`. La línea de la épica la marca `(docs)`, pero `docs/guardrails/` queda fuera del límite de `docs` (ADR-0024), así que la historia sigue el recorrido completo.
- **Criterios de la épica:** CS-1.
- **Archivos de cambio:** `docs/guides/best-practices-for-skills.md`, `docs/guardrails/gr-skill-creation-checklist.md`
