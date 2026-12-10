---
type: epic
id: EPIC-033
slug: EPIC-033-retirar-estado-acceptance
title: "Retirar el estado ACCEPTANCE y el skill story-acceptance"
status: COMPLETED
substatus: DONE
parent: null
created: 2026-12-08
updated: 2026-12-09
completed: 2026-12-09
version: 7.0.0
related: []
---

# Épica: Retirar el estado ACCEPTANCE y el skill story-acceptance

## Objetivo

Simplificar el final del pipeline de historia para que una historia verificada pase directo a `DELIVER`. Para eso se retiran el estado `ACCEPTANCE` y el skill `story-acceptance`: casi no se usan, repiten la verificación que ya hace `story-verify` y suman una tercera confirmación humana seguida. El equipo que exige la aceptación del PO la expresa como un criterio de su DoD de entrega.

## Alcance

- **ADR-0025, que reemplaza a ADR-0022.** Fija:
  - el workflow de historia `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`;
  - el rework de dos gates y `fix-directives.md` con dos escritores (`story-code-review` y `story-verify`);
  - la aceptación del PO como criterio opcional del DoD de DELIVER;
  - que la mitigación de ADR-0021 pasa a la confirmación de `/story-delivery`;
  - el aviso del valor legado `ACCEPTANCE/*` → `VERIFY/DONE`;
  - el cierre en 7.0.0 de la ventana de `READY-FOR-IMPLEMENT`.

  También reafirma el workflow de épica, el rework sin estado propio y la regla de la ronda.
- **Entrega desde `VERIFY/DONE`.** Se borra `skills/story-acceptance/` y cambian estos skills y contratos:
  - `story-delivery` acepta `VERIFY/DONE`.
  - `story-verify` sugiere `/story-delivery`.
  - Se ajustan `story-complete`, `story-code-review` y `story-testcases`.
  - `fix-directives.md` pasa a tener dos escritores.
  - El contrato de validación pierde la fila del skill y el valor `PENDING`.
  - `epic-validate --mode manual` toma la evidencia de sus smoke tests solo de `verify-report.md`.
- **DoD de historia sin etapa `acceptance`.**
  - Se retiran el guardrail y su semilla en `sddf-constitution`, la clave de `sddf.config.yaml` y la de las plantillas de `sddf-init`.
  - Se actualizan `dod-story.js`, `dod-rules.md` y los ejemplos de `memory-system`.
  - La nota sobre la aceptación del PO va en `docs/guardrails/README.md` y en el README de `story-delivery`.
- **Valores legados.**
  - `skill-preflight` avisa de las historias en `ACCEPTANCE/*` y deja de avisar de `READY-FOR-*`.
  - `story-implement`, `story-implement-tasks`, `epic-analyze` y `story-plan` dejan de aceptar `READY-FOR-IMPLEMENT`.
- **Documentación.** El dominio, `state-machine.md`, los requisitos, las guías, los diagramas y el README dejan de mencionar `ACCEPTANCE`. FR-045 pasa a `deprecated`.

## Fuera de alcance

- Un mecanismo nuevo de aceptación: ni skill, ni estado, ni substatus, ni reporte.
- Que `/story-delivery` acepte `ACCEPTANCE/DONE` como alias.
- Una migración automática con `memory-system migrate`.
- Reescribir registros históricos: los ADR aceptados, el CHANGELOG publicado y las historias archivadas con sus `acceptance-report.md`.
- Unir `story-delivery` y `story-complete`.
- Retirar el índice deprecado `dod-story-checklist.md`. Solo pierde su entrada de aceptación.

## Features/Historias

### Pipeline-Ciclo de vida-Workflow sin ACCEPTANCE:
- [x] **STORY-217** — ADR de workflow sin ACCEPTANCE: ADR-0025 reemplaza a ADR-0022 con el workflow, el rework y `fix-directives.md` de dos gates, la aceptación del PO en el DoD de DELIVER, la mitigación de ADR-0021, el aviso del valor legado `ACCEPTANCE` y el cierre de la ventana de `READY-FOR-IMPLEMENT` (docs)
- [x] **STORY-218** — Dominio, requisitos y máquina de estados sin ACCEPTANCE: `state-machine.md`, `domain-story-lifecycle`, `domain-state-management`, `domain-skills-map`, `domain`, `domain-knowledge-artifacts`, NFR-006/017/018, FR-004, la categoría de FR-040 a FR-046 y FR-045 `deprecated` (docs)
### Pipeline-Entrega-Entrega desde VERIFY:
- [x] **STORY-219** — Entrega desde VERIFY/DONE sin story-acceptance: borrar el skill; ajustar `story-delivery`, `story-verify`, `story-complete`, `story-code-review` y `story-testcases`; `fix-directives.md` con dos escritores (plantilla central, semillas y test); contrato de validación (política, `verify-validation-contract.js` y su test); evidencia de los smoke tests en `epic-validate`
### Pipeline-Quality gates-DoD sin etapa de aceptación:
- [x] **STORY-220** — DoD de historia sin etapa de aceptación: el guardrail y su semilla, `sddf.config.yaml`, `sddf-init`, `sddf-constitution`, `dod-story.js`, `dod-rules.md` y los ejemplos de `memory-system`, sus tests y la nota de aceptación del PO en el DoD de DELIVER
### Pipeline-Migración-Status legados:
- [x] **STORY-221** — Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE: `story-implement` y `story-implement-tasks` sin alias ni origen de rework de aceptación; `epic-analyze`, `story-plan` y las referencias de `epic-refine`; Verificación 3b de `skill-preflight` con `ACCEPTANCE/*` → `VERIFY/DONE`; los README que muestran el inexistente `READY-FOR-PLAN`
### Pipeline-Documentación-Guías sin ACCEPTANCE:
- [x] **STORY-222** — Guías, README y diagramas sin ACCEPTANCE: `process-for-story-implement`, `sddf-commands-pipeline`, `specs-and-workflows`, los dos diagramas mermaid, `sdcl-sddf`, `sddf-architecture`, `memory-system.md`, el README raíz, `stakeholders`, `objectives` y las plantillas de historia (`docs/templates/story-template.md`, su semilla de `story-creation` y `docs/templates/README.md`) (docs)

## Criterios de salida

- [ ] **CS-1** — ADR-0025 está registrado en `docs/decisions/README.md` y reemplaza a ADR-0022, que pasa a `status: SUPERSEDED` con `superseded-by` apuntando al ADR nuevo. ADR-0025 fija:
  - el workflow de historia sin `ACCEPTANCE`;
  - el rework y el contrato de `fix-directives.md` de dos gates;
  - la aceptación del PO como criterio opcional del DoD de DELIVER;
  - la nueva ubicación de la mitigación de ADR-0021;
  - el aviso del valor legado `ACCEPTANCE` y la duración de su ventana;
  - el cierre de la ventana de `READY-FOR-IMPLEMENT` en 7.0.0.
- [ ] **CS-2** — `/story-delivery` acepta `VERIFY/DONE` como única precondición, que `--force` omite, y rechaza `ACCEPTANCE/DONE` sin cambiar `story.md`. `/story-verify` con `APPROVED` sugiere `/story-delivery` como siguiente paso.
- [ ] **CS-3** — El skill y la etapa de DoD de aceptación están retirados:
  - No existen `skills/story-acceptance/` ni `dod-story-acceptance`: ni el guardrail, ni la semilla de `sddf-constitution`, ni la clave de `sddf.config.yaml`, ni las plantillas de `sddf-init`.
  - `dod-story.js` reconoce seis etapas.
  - Las copias de `fix-directives-template.md` nombran dos escritores y siguen siendo idénticas byte a byte.
  - `validation-contract-policy.md` no tiene fila de `story-acceptance` ni el valor `PENDING`.
  - `epic-validate --mode manual` toma la evidencia de sus smoke tests solo de `verify-report.md`.
- [ ] **CS-4** — Los avisos y alias de valores legados cambian:
  - `/skill-preflight` emite un `[WARNING]` por cada `story.md` activa de `changes/` con `status: ACCEPTANCE`, con destino `VERIFY/DONE`, sin modificar archivos, y ya no avisa de `READY-FOR-*`.
  - `/story-implement` y `/story-implement-tasks` rechazan `READY-FOR-IMPLEMENT/DONE`.
  - `/epic-analyze` deja de tratar ese valor como legado.
- [ ] **CS-5** — La documentación de autoridad y los requisitos describen el workflow sin `ACCEPTANCE`:
  - `state-machine.md`, `domain-story-lifecycle`, `domain-state-management`, `domain-skills-map`, NFR-006/017/018, FR-004 y FR-040 a FR-046 lo describen.
  - FR-045 queda en `status: deprecated` y remite a ADR-0025.
  - La documentación explica cómo agregar la aceptación del PO como criterio de `dod-story-deliver.md`.
- [ ] **CS-6** — Los greps de cierre solo devuelven registros permitidos:
  - `git grep -nE "story-acceptance|ACCEPTANCE/|dod-story-acceptance|acceptance-report" -- skills scripts test docs README.md sddf.config.yaml` solo devuelve los ADR históricos, ADR-0025, las entradas de historias archivadas en `docs/index.md`, el aviso de `skill-preflight` y los casos de rechazo de los evals.
  - `git grep -nE "READY-FOR-(IMPLEMENT|DEV|PLAN)" -- skills docs README.md` solo devuelve los ADR históricos, el roadmap fechado, ADR-0025 y los casos de rechazo de los evals.
- [ ] **CS-7** — Los evals y los gates están al día:
  - Los `evals.json` de los skills modificados usan los estados nuevos.
  - Los de `story-delivery` incluyen el camino feliz desde `VERIFY/DONE` y el rechazo de `ACCEPTANCE/DONE`.
  - Los de `skill-preflight` incluyen el caso legado de `ACCEPTANCE`.
  - `npm test` y `npm run verify:repository` pasan sin errores.

## Smoke tests

### SMOKE-1 — Entrega directa desde VERIFY
```gherkin
Escenario: Entrega directa desde VERIFY
  Dado una historia STORY-NNN en VERIFY/DONE con verify-report.md APPROVED y delivery-model batch
  Cuando el usuario ejecuta /story-delivery STORY-NNN, el DoD de entrega se cumple, confirma la entrega y después ejecuta /story-complete STORY-NNN
  Entonces la historia queda en COMPLETED/DONE y archivada en changes/archive/
```

### SMOKE-2 — Historia legada en ACCEPTANCE
```gherkin
Escenario: Historia legada en ACCEPTANCE
  Dado un proyecto actualizado a 7.0.0 con una historia STORY-NNN en ACCEPTANCE/DONE en changes/
  Cuando el usuario ejecuta /skill-preflight y después /story-delivery STORY-NNN
  Entonces skill-preflight emite un [WARNING] con destino VERIFY/DONE sin escribir ningún archivo y story-delivery rechaza la historia sin cambiar story.md
```

### SMOKE-3 — Aceptación del PO en el DoD de entrega
```gherkin
Escenario: Aceptación del PO en el DoD de entrega
  Dado un dod-story-deliver.md con el criterio "El Product Owner aceptó la historia contra sus criterios de aceptación" y una historia STORY-NNN en VERIFY/DONE
  Cuando el usuario ejecuta /story-delivery STORY-NNN y responde n a ese criterio
  Entonces la entrega queda bloqueada y story.md no cambia
```

## Notas

- **Origen:** mejora-017 (`mejora-simplificar-story-acceptance.md`, no versionada), con el inventario de impacto completo. El mantenedor eligió la opción C: retirar sin reemplazo y, por ahora, no implementar otra aceptación.
- **Evidencia de uso:** de 197 historias archivadas, solo 2 tienen `acceptance-report.md`: STORY-072, que creó el skill, y STORY-186. En el mismo archivo hay 94 `code-review-report.md` y 52 `verify-report.md`.
- **Decisiones del usuario (2026-12-08):**
  - Se trabaja como épica nueva, igual que EPIC-029.
  - Historias legadas: solo un `[WARNING]` de `skill-preflight` y edición manual a `VERIFY/DONE`.
  - Aceptación del PO: solo documentación sobre el DoD de DELIVER, sin código.
  - Versión 7.0.0 (BREAKING), que además cierra la ventana de `READY-FOR-IMPLEMENT` de ADR-0022.
- **Decisiones abiertas para ADR-0025:**
  1. Cuánto dura el aviso de `ACCEPTANCE` en `skill-preflight`. Propuesta: hasta 8.0.0.
  2. Si §5 de `validation-contract-policy.md` conserva las filas `final-status: ACCEPTANCE-*` y `session-status`, que ya no tienen lector.
  3. Dónde queda la mitigación de ADR-0021, la historia que rebaja su propio listón. Propuesta: en la confirmación humana de `/story-delivery`.
  4. FR-045: `deprecated`, siguiendo el precedente de `dod-story-checklist.md`, o borrado.
  5. Qué hace `epic-analyze` con una historia hija en `ACCEPTANCE`: MAD-03 o una nota de valor legado.
- **Archivos acoplados por pruebas, que se cambian juntos:**
  - `dod-story.js`, `sddf.config.yaml`, los ejemplos `dod-*` de `memory-system` y `test/dod-story.test.js`.
  - `verify-validation-contract.js`, §4 de la política, `test/verify-validation-contract.test.js` y la excepción L-4 de STORY-143.
  - `test/fix-directives-template.test.js`, que exige copias idénticas.
- **Hallazgos colaterales:**
  - `skills/story-plan/README.md` y `skills/story-implement-tasks/README.md` muestran `READY-FOR-PLAN/DONE`, un estado que nunca existió.
  - `docs/domains/domain.md:204` nombra `dod-story-release.md`, pero el archivo es `dod-story-deliver.md`.
- **Orden de verificación de los smoke tests:** SMOKE-2 (dueña STORY-221) y SMOKE-3 (dueña STORY-220) necesitan además el cambio de `/story-delivery` de STORY-219. Por eso `/story-verify` de STORY-220 y de STORY-221 se ejecuta con STORY-219 al menos en `VERIFY/DONE`: así su `verify-report.md` prueba el smoke completo y sirve de evidencia a `/epic-validate --mode manual`.
- **Restricción:** la nota de aceptación del PO no puede ir como una línea `- [ ]` comentada dentro de `dod-story-deliver.md`, porque `story-delivery` lee todas las líneas `- [ ]` como criterios.
- **Instalaciones locales:** `.github/skills/` y `.claude/skills/` son instalaciones locales ignoradas por git. Hay que reinstalarlas al cerrar la épica.
