---
alwaysApply: false
type: story
id: STORY-218
kind: docs
slug: STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance
title: "Dominio, requisitos y máquina de estados sin ACCEPTANCE"
status: CODE-REVIEW
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-217-adr-de-workflow-sin-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: Dominio, requisitos y máquina de estados sin ACCEPTANCE

## Narrativa
**Como** agente o practitioner que consulta la documentación de autoridad de SDDF para decidir la siguiente transición de una historia  
**Quiero** que la máquina de estados, los dominios y los requisitos describan el workflow sin `ACCEPTANCE`  
**Para** no recibir de la fuente de autoridad un estado y un skill que ya no existen

## Contexto y valor *(si aplica)*
`state-machine.md`, `domain-story-lifecycle`, `domain-state-management`, `domain-skills-map`, `domain` y `domain-knowledge-artifacts` describen el estado `ACCEPTANCE` y el skill `story-acceptance`; NFR-006, NFR-017, la categoría de origen de FR-040 a FR-046 y su encabezado §2.1.7 en `docs/requirements/README.md` también, y FR-004 y NFR-018 nombran `acceptance-report.md`. Tras ADR-0025 esa documentación contradiría a los skills. FR-045 describe el skill retirado y pasa a `deprecated`.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Máquina de estados y dominios sin ACCEPTANCE
```gherkin
Dado ADR-0025 aceptado
Cuando el mantenedor actualiza state-machine.md, domain-story-lifecycle, domain-state-management, domain-skills-map, domain y domain-knowledge-artifacts
Entonces describen el workflow SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED
  Y la transición VERIFY/DONE → DELIVER la ejecuta /story-delivery
  Y ninguno nombra story-acceptance como skill vigente
```

### AC-2 - Escenario principal – Requisitos sin ACCEPTANCE y FR-045 deprecado
```gherkin
Dado ADR-0025 aceptado
Cuando el mantenedor actualiza NFR-006, NFR-017, NFR-018, FR-004 y FR-040 a FR-046
Entonces describen el workflow sin ACCEPTANCE
  Y la categoría de origen 2.1.7 de FR-040 a FR-046 y su encabezado en docs/requirements/README.md terminan en DELIVER
  Y FR-045 queda con status deprecated y remite a ADR-0025
```

### AC-3 - Escenario alternativo – Referencia legada al DoD en el dominio
```gherkin
Dado que docs/domains/domain.md describe los DoD de historia como etapas de `specify` a `acceptance` más el archivo inexistente dod-story-release.md
Cuando el mantenedor actualiza esa descripción
Entonces enumera las etapas de `specify` a `verify` más dod-story-deliver.md
  Pero no nombra dod-story-acceptance.md ni dod-story-release.md
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La documentación de autoridad MUST describir el workflow que fija ADR-0025. → cubierta por [AC-1, AC-2]
- **Regla-2:** FR-045 MUST conservarse con `status: deprecated` y remitir a ADR-0025; no se borra. → cubierta por [AC-2]
- **Regla-3:** Toda referencia a un archivo de DoD en el dominio MUST nombrar un archivo vigente de `docs/guardrails/`. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Sin restos del estado retirado:** `git grep -nE "ACCEPTANCE|story-acceptance|acceptance-report|dod-story-release" -- docs/architecture/state-machine.md docs/domains docs/requirements` devuelve solo líneas de FR-045, las entradas que lo enlazan en `docs/requirements/index.md` y `docs/requirements/README.md`, y menciones que presentan `ACCEPTANCE` como estado retirado remitiendo a ADR-0025.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Guías, diagramas, README raíz y documentos de producto: los cubre STORY-222.
- La nota sobre cómo agregar la aceptación del PO al DoD de entrega: la cubre STORY-220.
- Las menciones históricas a `ACCEPTANCE` en ADR aceptados: son inmutables y no cambian.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-218 — Dominio, requisitos y máquina de estados sin ACCEPTANCE

- **Dependencia:** STORY-217 (ADR-0025). Esta historia se planifica cuando STORY-217 esté en `COMPLETED`: los tres escenarios parten de ADR-0025 aceptado.
- **Hallazgo colateral de la épica:** `docs/domains/domain.md:204` nombra `dod-story-release.md` en lugar de `dod-story-deliver.md`.
- **Archivos de cambio:** `docs/architecture/state-machine.md`, `docs/domains/domain.md`, `docs/domains/domain-story-lifecycle.md`, `docs/domains/domain-state-management.md`, `docs/domains/domain-skills-map.md`, `docs/domains/domain-knowledge-artifacts.md`, `docs/requirements/README.md`, `docs/requirements/functional/FR-004-organizacion-de-artefactos-por-work-item.md`, `docs/requirements/functional/FR-040-implementacion-guiada-por-tdd.md`, `docs/requirements/functional/FR-041-modos-de-ejecucion-y-reanudacion-de-la.md`, `docs/requirements/functional/FR-042-implementacion-tarea-por-tarea.md`, `docs/requirements/functional/FR-043-revision-de-codigo-multi-agente-gate-del-dod-code.md`, `docs/requirements/functional/FR-044-verificacion-por-ejecucion-de-pruebas-fase-verify.md`, `docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md`, `docs/requirements/functional/FR-046-gestion-de-estados-a-lo-largo-del-workflow.md`, `docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md`, `docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md`, `docs/requirements/non-functional/NFR-018-verificacion-demostrada-no-declarada.md`
- **Tamaño (ADR-0024):** excepción C-4 — el grep de CNF-1 y el criterio de salida CS-5 de EPIC-033 verifican juntos state-machine.md, los dominios y los requisitos; cualquier corte entre dominio y requisitos los separa (2026-12-08)

