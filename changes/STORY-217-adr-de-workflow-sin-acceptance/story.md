---
alwaysApply: false
type: story
id: STORY-217
kind: docs
slug: STORY-217-adr-de-workflow-sin-acceptance
title: "ADR de workflow sin ACCEPTANCE"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: ADR de workflow sin ACCEPTANCE

## Narrativa
**Como** mantenedor de Agile-SDDF que va a retirar el estado `ACCEPTANCE` y el skill `story-acceptance`  
**Quiero** registrar ADR-0025, que reemplaza a ADR-0022 y fija el workflow de historia sin `ACCEPTANCE`  
**Para** que las historias de EPIC-033 que cambian skills, DoD y documentación partan de una decisión aceptada y no de supuestos

## Contexto y valor *(si aplica)*
ADR-0022 fija el workflow de historia con el estado `ACCEPTANCE` entre `VERIFY` y `DELIVER`, el rework de tres gates y la ventana de compatibilidad de `READY-FOR-IMPLEMENT`. Los ADR aceptados son inmutables: el cambio exige un ADR nuevo que lo reemplace. La épica deja cinco decisiones abiertas que este ADR debe cerrar: la duración del aviso de `ACCEPTANCE` en `skill-preflight`, las filas de §5 de `validation-contract-policy.md` sin lector, la ubicación de la mitigación de ADR-0021, el destino de FR-045 y el tratamiento en `epic-analyze` de una historia hija en `ACCEPTANCE`.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – ADR-0025 registrado y ADR-0022 reemplazado
```gherkin
Dado que ADR-0022 está aceptado y fija el workflow de historia con ACCEPTANCE
Cuando el mantenedor registra ADR-0025
Entonces ADR-0025 aparece en docs/decisions/README.md
  Y ADR-0022 queda con status SUPERSEDED y superseded-by apuntando a ADR-0025
  Y el cuerpo de ADR-0022 no cambia fuera de esos dos campos de frontmatter
```

### AC-2 - Escenario principal – El ADR fija el workflow, el rework y las ventanas de legado
```gherkin
Dado ADR-0025 registrado
Cuando un agente lo lee para implementar una historia de EPIC-033
Entonces encuentra el workflow SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED, con el rework de dos gates y fix-directives.md escrito por story-code-review y story-verify
  Y encuentra la aceptación del PO como criterio opcional del DoD de DELIVER y la mitigación de ADR-0021 en la confirmación humana de /story-delivery
  Y encuentra el aviso del valor legado ACCEPTANCE/* → VERIFY/DONE con su ventana y el cierre en 7.0.0 de la ventana de READY-FOR-IMPLEMENT
  Y encuentra reafirmados el workflow de épica, el rework sin estado propio y la regla de la ronda
```

### AC-3 - Escenario alternativo – Decisión abierta sin resolver
```gherkin
Dado un borrador de ADR-0025 que no registra la opción elegida para alguna de las cinco decisiones abiertas de la épica
Cuando el mantenedor lo registra en docs/decisions/
Entonces ADR-0025 queda con status PROPOSED
  Y ADR-0022 sigue con status ACCEPTED y superseded-by null
  Pero cada decisión resuelta muestra la opción elegida y su motivo
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** ADR-0022 MUST NOT editarse en su cuerpo; solo cambian `status` y `superseded-by`. → cubierta por [AC-1]
- **Regla-2:** ADR-0025 MUST reafirmar el workflow de épica, el rework sin estado propio y la regla de la ronda. → cubierta por [AC-2]
- **Regla-3:** ADR-0025 MUST registrar, por cada una de las cinco decisiones abiertas de las notas de la épica, la opción elegida y su motivo. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
[Por completar]

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Cambiar skills, scripts, guardrails o documentación distinta de los ADR: lo hacen las historias STORY-218 a STORY-222.
- Reescribir ADR aceptados distintos de los campos `status` y `superseded-by` de ADR-0022.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-217 — ADR de workflow sin ACCEPTANCE

- **Dependencia:** las demás historias de EPIC-033 dependen de las decisiones de este ADR; conviene implementarla primero.
- **Archivos de cambio:** `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md`, `docs/decisions/ADR-0022-workflows-sin-estados-buffer.md`, `docs/decisions/README.md`

