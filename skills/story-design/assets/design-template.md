---
alwaysApply: false
type: design
id: <STORY-NNN>
slug: <slug-historia>-design
title: "Design: <título de la historia>"
story: <STORY-NNN>
parent: <EPIC-NNN-slug | null>
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
related:
  - <slug-historia>
---
<!-- Presupuesto: ≤ 200 líneas. Remitir por ID (AC-n, Regla-n, CNF-n); no copiar story.md ni los comentarios de esta plantilla. -->

[[<slug-historia>]]

## Context

<estado verificado: rutas, tamaños, hallazgos> · Alcance: <AC-n, Regla-n, CNF-n>

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | <componente> | <crear / modificar / eliminar> | `<ruta>` | <AC-n> |

## Interfaces

### I-1 — <nombre> // satisface: <AC-n>

<contrato: firma, formato o esquema de datos>

## Flujos Clave

1. <paso>

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| <situación> | <comportamiento> | <AC-n> |

## Decisions

### D-01 — <título> // satisface: <AC-n>

Elegida: <opción y motivo>
- Alternativa: <opción> — Descartada porque <motivo>

## Decisiones de Complejidad Justificada

<por qué no basta una solución más simple, o «Sin complejidad añadida.»>

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | <criterio> | <método> | <AC-n> |

## Risks / Trade-offs

- [<riesgo>] → <mitigación>

## Registro de Cambios (CR)

Sin CRs detectados.
