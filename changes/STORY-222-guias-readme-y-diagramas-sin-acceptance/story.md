---
alwaysApply: false
type: story
id: STORY-222
kind: docs
slug: STORY-222-guias-readme-y-diagramas-sin-acceptance
title: "Guías, README y diagramas sin ACCEPTANCE"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-09
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-217-adr-de-workflow-sin-acceptance
  - STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
  - STORY-220-dod-de-historia-sin-etapa-de-aceptacion
  - STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: Guías, README y diagramas sin ACCEPTANCE

## Narrativa
**Como** practitioner que aprende el pipeline de historia con las guías, los diagramas y el README de Agile-SDDF  
**Quiero** que dejen de mencionar el estado `ACCEPTANCE` y el skill `story-acceptance`  
**Para** seguir el flujo real `VERIFY → DELIVER` sin buscar un skill que ya no existe

## Contexto y valor *(si aplica)*
Las guías `process-for-story-implement`, `sddf-commands-pipeline` y `specs-and-workflows`, los dos diagramas mermaid, `sdcl-sddf`, `sddf-architecture`, `memory-system.md`, el README raíz, los documentos de producto `stakeholders` y `objectives`, y las plantillas de historia con su README muestran `ACCEPTANCE` en el pipeline. Esta historia cierra el grep de CS-6 de la épica.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Guías y diagramas con el pipeline nuevo
```gherkin
Dado ADR-0025 aceptado
Cuando el mantenedor actualiza las guías, los dos diagramas mermaid, sdcl-sddf, sddf-architecture, memory-system.md, el README raíz, stakeholders, objectives y las plantillas de historia
Entonces muestran el pipeline VERIFY → DELIVER sin ACCEPTANCE
  Y ningún diagrama tiene un nodo o una transición de ACCEPTANCE
  Y npm run verify:repository pasa
```

### AC-2 - Escenario principal – Greps de cierre
```gherkin
Dado el repositorio con todas las historias de EPIC-033 implementadas
Cuando se ejecuta git grep -nE "story-acceptance|ACCEPTANCE/|dod-story-acceptance|acceptance-report" -- skills scripts test docs README.md sddf.config.yaml
Entonces solo devuelve registros permitidos: los ADR históricos, ADR-0025, las entradas de historias archivadas en docs/index.md, el aviso de skill-preflight y los casos de rechazo de los evals
  Y los avisos de legado que citan ADR-0025, el requisito deprecado FR-045, la precondición de story-delivery que rechaza el valor retirado ACCEPTANCE/DONE y las entradas de docs/index.md de los work items activos de EPIC-033
```

### AC-3 - Escenario alternativo – Registros históricos intactos
```gherkin
Dado un ADR aceptado, el CHANGELOG publicado, una historia archivada o el requisito deprecado FR-045 que mencionan ACCEPTANCE
Cuando el mantenedor actualiza la documentación
Entonces esos registros no cambian
  Pero el grep de cierre los admite como registros permitidos
```

### AC-4 - Cierre del contrato de salida – CS-7 de EPIC-033
```gherkin
Dado que las historias de "EPIC-033" están implementadas
Cuando se verifica el criterio de salida "CS-7" de "EPIC-033"
Entonces los evals.json de los skills modificados usan los estados nuevos
  Y los evals de story-delivery incluyen el camino feliz desde VERIFY/DONE y el rechazo de ACCEPTANCE/DONE
  Y los evals de skill-preflight incluyen el caso legado de ACCEPTANCE
  Y npm test y npm run verify:repository pasan sin errores
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** Los registros históricos (ADR aceptados, CHANGELOG publicado, historias archivadas con sus `acceptance-report.md` y el cuerpo del requisito deprecado FR-045) MUST NOT reescribirse. → cubierta por [AC-3]
- **Regla-2:** `npm run verify:repository` MUST pasar tras actualizar la documentación (enlaces e índice). → cubierta por [AC-1]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
[Por completar]

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Reescribir registros históricos: los ADR aceptados, el CHANGELOG publicado y las historias archivadas con sus `acceptance-report.md`.
- La máquina de estados, los dominios y los requisitos: los cubre STORY-218.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-222 — Guías, README y diagramas sin ACCEPTANCE

- **Dependencia:** STORY-217 (ADR-0025). AC-2 solo se cumple con STORY-218 a STORY-221 implementadas; conviene implementarla al final.
- **Archivos de cambio:** `docs/guides/process-for-story-implement.md`, `docs/guides/sddf-commands-pipeline.md`, `docs/guides/specs-and-workflows.md`, `docs/architecture/diagrams/flowchart-skill-story-flow-relationships.mermaid`, `docs/architecture/diagrams/flowchart-story-excecution-qa.mermaid`, `docs/architecture/sdcl-sddf.md`, `docs/architecture/sddf-architecture.md`, `docs/architecture/memory-system.md`, `README.md`, `docs/product/discovery/stakeholders.md`, `docs/product/objectives.md`, `docs/templates/README.md`, `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md`
- **Supuesto:** la entrada `[[dod-story-acceptance]]` de `docs/index.md` desaparece al regenerar el índice (`/memory-system index`) cuando STORY-220 borre `docs/guardrails/dod-story-acceptance.md`; esta historia no la edita a mano.
- **Supuesto:** `docs/templates/story-template.md` y su semilla `skills/story-creation/assets/story-template.md` se mantienen idénticos; las plantillas de historia y `docs/templates/README.md` no tienen otra historia de EPIC-033 que las cubra.
- **Instalaciones locales:** `.github/skills/` y `.claude/skills/` son instalaciones ignoradas por git; se reinstalan al cerrar la épica.
- Cubre el criterio de salida CS-7 de EPIC-033: Los evals y los gates están al día:
