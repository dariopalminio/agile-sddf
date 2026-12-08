---
alwaysApply: false
type: story
id: STORY-219
kind: feat
slug: STORY-219-entrega-desde-verify-done-sin-story-acceptance
title: "Entrega desde VERIFY/DONE sin story-acceptance"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-217-adr-de-workflow-sin-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: Entrega desde VERIFY/DONE sin story-acceptance

## Narrativa
**Como** desarrollador que termina de verificar una historia con `/story-verify`  
**Quiero** entregarla directamente con `/story-delivery` desde `VERIFY/DONE`  
**Para** no repetir la verificación ni sumar una tercera confirmación humana seguida antes de entregar

## Contexto y valor *(si aplica)*
Hoy `/story-delivery` exige `ACCEPTANCE/DONE`, que solo produce `/story-acceptance`. De 197 historias archivadas, solo 2 tienen `acceptance-report.md`. Esta historia borra `skills/story-acceptance/`, mueve la precondición de entrega a `VERIFY/DONE` y deja a `fix-directives.md` con dos escritores, el contrato de validación sin la fila del skill ni el valor `PENDING` y `epic-validate --mode manual` con la evidencia de sus smoke tests solo en `verify-report.md`.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Entrega directa desde VERIFY/DONE
```gherkin
Dado una historia STORY-NNN en VERIFY/DONE con verify-report.md APPROVED y delivery-model batch
Cuando el usuario ejecuta /story-delivery STORY-NNN, el DoD de entrega se cumple y confirma la entrega
Entonces la historia queda en DELIVER/DONE
  Y /story-complete STORY-NNN la acepta como historia entregada
```

### AC-2 - Escenario alternativo – Historia legada en ACCEPTANCE/DONE
```gherkin
Dado una historia STORY-NNN en ACCEPTANCE/DONE
Cuando el usuario ejecuta /story-delivery STORY-NNN sin --force
Entonces story-delivery rechaza la historia indicando que la precondición es VERIFY/DONE
  Y story.md no cambia
```

### AC-3 - Escenario principal – story-verify sugiere la entrega
```gherkin
Dado una historia STORY-NNN en VERIFY/IN-PROGRESS
Cuando /story-verify STORY-NNN emite el veredicto APPROVED
Entonces el siguiente paso sugerido es /story-delivery STORY-NNN
  Y no se sugiere /story-acceptance
```

### AC-4 - Escenario principal – Skill retirado y contratos de dos gates
```gherkin
Dado el repositorio tras la historia
Cuando el mantenedor busca el skill story-acceptance y los escritores de fix-directives.md
Entonces no existe skills/story-acceptance/
  Y fix-directives-template.md nombra dos escritores, story-code-review y story-verify
  Y validation-contract-policy.md no tiene fila de story-acceptance ni el valor PENDING
```

### AC-5 - Escenario principal – Evidencia de smoke tests de épica
```gherkin
Dado una épica con smoke tests en VALIDATE
Cuando el usuario ejecuta /epic-validate --mode manual
Entonces la evidencia de los smoke tests se toma solo de verify-report.md
  Pero ningún acceptance-report.md se lee como evidencia
```

### AC-6 - Escenario alternativo – Historia que modifica sus propias reglas de revisión
```gherkin
Dado una historia STORY-NNN cuyo implement-report.md lista REVIEW.md o el DoD CODE-REVIEW
Cuando el usuario ejecuta /story-code-review STORY-NNN
Entonces la advertencia de que la historia modifica las reglas con las que se la revisa remite la decisión a /story-delivery
  Y el veredicto no cambia por esa advertencia
  Pero ninguna advertencia remite a /story-acceptance
```

### AC-7 - Cierre del contrato de salida – CS-2 de EPIC-033
```gherkin
Dado que las historias de "EPIC-033" están implementadas
Cuando se verifica el criterio de salida "CS-2" de "EPIC-033"
Entonces se cumple: `/story-delivery` acepta `VERIFY/DONE` como única precondición, que `--force` omite, y rechaza `ACCEPTANCE/DONE` sin cambiar `story.md`. `/story-verify` con `APPROVED` sugiere `/story-delivery` como siguiente paso.
```

### AC-8 - Cierre del contrato de salida – SMOKE-1 de EPIC-033
```gherkin
Dado una historia STORY-NNN en VERIFY/DONE con verify-report.md APPROVED y delivery-model batch
Cuando el usuario ejecuta /story-delivery STORY-NNN, el DoD de entrega se cumple, confirma la entrega y después ejecuta /story-complete STORY-NNN
Entonces la historia queda en COMPLETED/DONE y archivada en changes/archive/
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/story-delivery` MUST aceptar `VERIFY/DONE` como única precondición, que `--force` omite. → cubierta por [AC-1, AC-2]
- **Regla-2:** `/story-delivery` MUST NOT aceptar `ACCEPTANCE/DONE` como alias. → cubierta por [AC-2]
- **Regla-3:** Los `evals.json` de los skills modificados MUST usar los estados nuevos; los de `story-delivery` incluyen el camino feliz desde `VERIFY/DONE` y el rechazo de `ACCEPTANCE/DONE`. → cubierta por [AC-1, AC-2, AC-4]
- **Regla-4:** La decisión humana sobre una historia que rebaja su propio listón (mitigación de ADR-0021) MUST tomarse en la confirmación final de `/story-delivery`, según ADR-0025. → cubierta por [AC-6]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Copias idénticas:** `docs/templates/fix-directives-template.md` y las copias de `story-code-review` y `story-verify` son idénticas byte a byte; lo comprueba `test/fix-directives-template.test.js`.
- **CNF-2 — Gates en verde:** `npm test` y `npm run verify:repository` terminan sin errores tras la historia.
- **CNF-3 — Sin restos del skill:** `git grep -nE "story-acceptance|acceptance-report" -- skills scripts test` solo devuelve los casos de rechazo de los evals; las menciones que siguen en el DoD, el README de `story-delivery`, la documentación y `skill-preflight` las cubren STORY-220, STORY-218, STORY-222 y STORY-221.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Un mecanismo nuevo de aceptación: ni skill, ni estado, ni substatus, ni reporte.
- Unir `story-delivery` y `story-complete`.
- La etapa `acceptance` del DoD de historia: la cubre STORY-220.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-219 — Entrega desde VERIFY/DONE sin story-acceptance

- **Dependencia:** STORY-217 (ADR-0025), en particular la ubicación de la mitigación de ADR-0021 y las filas de §5 de `validation-contract-policy.md`. Esta historia se planifica cuando STORY-217 esté en `COMPLETED`.
- **Entrega conjunta:** se libera en la misma versión que STORY-220. Retirar el skill sin retirar la etapa `acceptance` del DoD deja a `sddf.config.yaml` y al guardrail apuntando a un skill borrado.
- **Archivos acoplados por pruebas (notas de la épica):** `verify-validation-contract.js`, §4 de la política, `test/verify-validation-contract.test.js` y la excepción L-4 de STORY-143; `test/fix-directives-template.test.js`, que exige copias idénticas.
- **Archivos de cambio:** `skills/story-acceptance/SKILL.md`, `skills/story-delivery/SKILL.md`, `skills/story-delivery/evals/evals.json`, `skills/story-verify/SKILL.md`, `skills/story-verify/assets/fix-directives-template.md`, `skills/story-code-review/SKILL.md`, `skills/story-code-review/assets/fix-directives-template.md`, `skills/story-complete/SKILL.md`, `skills/story-complete/evals/evals.json`, `skills/story-testcases/SKILL.md`, `skills/epic-validate/SKILL.md`, `skills/epic-validate/references/story-sources.md`, `skills/epic-validate/evals/evals.json`, `docs/templates/fix-directives-template.md`, `docs/policies/validation-contract-policy.md`, `scripts/verify-validation-contract.js`, `test/verify-validation-contract.test.js`, `test/fix-directives-template.test.js`
- **AC-6 reformulado (`/story-plan`, 2026-12-08):** decía que `/story-delivery` muestra la advertencia de `code-review-report.md` antes de la confirmación final, lo que contradice ADR-0025 (`/story-delivery` no lee `code-review-report.md`; esa alternativa se rechazó). Por decisión del usuario, AC-6 verifica la advertencia de `story-code-review`, que remite la decisión a `/story-delivery`; la decisión humana se toma en su confirmación final (Regla-4).
- **Tamaño:** toca 7 `SKILL.md` (con el borrado de `story-acceptance`), por encima del umbral de 5 de ADR-0024. El PO decidió no dividirla (sesión `/story-specify` del 2026-12-08); la línea `Tamaño (ADR-0024)` la escribe el PO.
- **Archivo compartido con STORY-220:** `skills/story-delivery/README.md` lo actualiza STORY-220, no esta historia (precondición `VERIFY/DONE`, `--force` y nota de aceptación del PO).
- Cubre SMOKE-1 de EPIC-033: Entrega directa desde VERIFY
- Cubre el criterio de salida CS-2 de EPIC-033: `/story-delivery` acepta `VERIFY/DONE` como única precondición, que `--force` omite, y rechaza `ACCEPTANCE/DONE` sin cambiar `story.md`. `/story-verify` con `APPROVED` sugiere `/story-delivery` como siguiente paso.
