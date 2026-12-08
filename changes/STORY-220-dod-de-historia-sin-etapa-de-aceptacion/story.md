---
alwaysApply: false
type: story
id: STORY-220
kind: feat
slug: STORY-220-dod-de-historia-sin-etapa-de-aceptacion
title: "DoD de historia sin etapa de aceptación"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-033-retirar-estado-acceptance
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-033-retirar-estado-acceptance
  - STORY-217-adr-de-workflow-sin-acceptance
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
---
[[EPIC-033-retirar-estado-acceptance]]

# 📖 Historia: DoD de historia sin etapa de aceptación

## Narrativa
**Como** equipo que adopta SDDF y configura su Definition of Done por etapa  
**Quiero** que el DoD de historia no tenga etapa `acceptance` y que la documentación explique cómo exigir la aceptación del PO en el DoD de entrega  
**Para** que `sddf-init` y `sddf-constitution` no me siembren un guardrail que ningún skill lee y, si mi equipo exige la aceptación del PO, expresarla con un solo criterio en `dod-story-deliver.md`

## Contexto y valor *(si aplica)*
Al retirar el estado `ACCEPTANCE`, la etapa `acceptance` del DoD queda sin skill que la lea. Su guardrail, su semilla en `sddf-constitution`, la clave de `sddf.config.yaml`, la de las plantillas de `sddf-init`, `dod-story.js`, `dod-rules.md` y los ejemplos `dod-*` de `memory-system` están acoplados por pruebas y cambian juntos. La épica decidió que la aceptación del PO es solo documentación sobre el DoD de DELIVER, sin código.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Proyecto nuevo sin etapa acceptance
```gherkin
Dado un proyecto sin docs/guardrails/ ni sddf.config.yaml
Cuando el usuario ejecuta /sddf-init y después /sddf-constitution
Entonces docs/guardrails/ no contiene dod-story-acceptance.md
  Y sddf.config.yaml no tiene la clave de la etapa acceptance
  Y memory-system reconoce seis etapas de DoD de historia, sin ACCEPTANCE
```

### AC-2 - Escenario alternativo / error – Aceptación del PO no confirmada bloquea la entrega
```gherkin
Dado un dod-story-deliver.md con el criterio "El Product Owner aceptó la historia contra sus criterios de aceptación" y una historia STORY-NNN en VERIFY/DONE
Cuando el usuario ejecuta /story-delivery STORY-NNN y responde n a ese criterio
Entonces la entrega queda bloqueada
  Y story.md no cambia
```

### AC-3 - Escenario principal – Nota documentada fuera de la lista de criterios
```gherkin
Dado docs/guardrails/README.md y el README de story-delivery
Cuando un practitioner busca cómo exigir la aceptación del PO
Entonces ambos muestran el criterio literal que se agrega a dod-story-deliver.md
  Pero dod-story-deliver.md no contiene la nota como línea "- [ ]", ni comentada
```

### AC-4 - Cierre del contrato de salida – SMOKE-3 de EPIC-033
```gherkin
Dado un dod-story-deliver.md con el criterio "El Product Owner aceptó la historia contra sus criterios de aceptación" y una historia STORY-NNN en VERIFY/DONE
Cuando el usuario ejecuta /story-delivery STORY-NNN y responde n a ese criterio
Entonces la entrega queda bloqueada y story.md no cambia
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La nota de aceptación del PO MUST NOT escribirse como línea `- [ ]` dentro de `dod-story-deliver.md`, porque `story-delivery` lee todas las líneas `- [ ]` como criterios. → cubierta por [AC-3]
- **Regla-2:** `dod-story.js`, `sddf.config.yaml`, los ejemplos `dod-*` de `memory-system` y `test/dod-story.test.js` MUST cambiar en la misma historia. → cubierta por [AC-1] y NFR-1

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **NFR-1:** `git grep -n "dod-story-acceptance" -- skills scripts test docs/guardrails sddf.config.yaml` no devuelve resultados. Esto incluye la tabla de etapas de `dod-rules.md`, los ejemplos `dod-*` de `memory-system` y la entrada del índice deprecado `dod-story-checklist.md`.
- **NFR-2:** `npm test` y `npm run verify:repository` pasan sin errores.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Retirar el índice deprecado `dod-story-checklist.md`: solo pierde su entrada de aceptación.
- Código nuevo para la aceptación del PO: es solo documentación.
- El aviso de historias legadas en `ACCEPTANCE/*`: lo da `/skill-preflight` en STORY-221.
- Tolerar o migrar la etapa `acceptance` legada de un proyecto consumidor (clave de `sddf.config.yaml` o sección de un DoD monolítico): se conserva el comportamiento actual de `memory-system` (decisión del PO en Notas).

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-033-retirar-estado-acceptance/epic.md
Feature origen: STORY-220 — DoD de historia sin etapa de aceptación

- **Dependencia:** se planifica cuando STORY-217 (ADR-0025) esté en `COMPLETED`.
- **Orden con STORY-219:** la etapa `acceptance` del DoD y el skill `story-acceptance` se retiran en la misma versión, para que ningún skill quede leyendo un guardrail borrado. AC-2 se verifica de punta a punta tras STORY-219, que mueve la precondición de `/story-delivery` a `VERIFY/DONE`. `skills/story-delivery/README.md` lo actualiza solo esta historia, después de STORY-219: la precondición `VERIFY/DONE`, el `--force` y la nota de aceptación del PO.
- **Orden de VERIFY (SMOKE-3):** `/story-verify STORY-220` se ejecuta con STORY-219 al menos en `VERIFY/DONE`, para que `verify-report.md` registre AC-2 y AC-4 de punta a punta con la precondición `VERIFY/DONE` de `/story-delivery` ya implementada. Ese `verify-report.md` es la evidencia que `/epic-validate --mode manual` toma para SMOKE-3.
- **Decisión del PO (2026-12-08) — proyectos consumidores con la etapa legada:** se conserva el comportamiento actual, sin código nuevo, igual que el resto del legado de la épica.
  - `memory-system check` sigue informando la clave `acceptance` de `sddf.config.yaml` como «etapa desconocida».
  - `migrate --from=dod-monolithic` sigue dejando la sección `ACCEPTANCE` de un monolítico como `[NO MIGRADO]`.
  - El practitioner borra a mano la clave y la sección. Es un cambio incompatible de 7.0.0 y lo anuncia el bloque de CHANGELOG de la épica.
- **Archivo compartido con STORY-222:** `docs/architecture/memory-system.md` lo actualiza STORY-222, no esta historia.
- **Archivos de cambio:** `docs/guardrails/dod-story-acceptance.md`, `skills/sddf-constitution/assets/dod-story/dod-story-acceptance.md`, `skills/sddf-constitution/SKILL.md`, `skills/sddf-init/SKILL.md`, `skills/sddf-init/assets/sddf.config.yaml.template`, `skills/sddf-init/assets/sddf.config.yaml.example`, `sddf.config.yaml`, `skills/memory-system/scripts/dod-story.js`, `skills/memory-system/references/dod-rules.md`, `skills/memory-system/examples/dod-custom/docs/guardrails/dod-story-checklist.md`, `skills/memory-system/examples/dod-legacy/docs/policies/dod-story.md`, `skills/memory-system/examples/dod-monolithic/docs/guardrails/dod-story-checklist.md`, `test/dod-story.test.js`, `test/sddf-constitution.test.js`, `docs/guardrails/README.md`, `docs/guardrails/dod-story-checklist.md`, `skills/story-delivery/README.md`
- Cubre **CS-3** de la épica: STORY-220 cierra el retiro de la etapa de DoD de aceptación, y STORY-219 (borrado de `skills/story-acceptance/`) se entrega en la misma versión.
- Cubre SMOKE-3 de EPIC-033: Aceptación del PO en el DoD de entrega
