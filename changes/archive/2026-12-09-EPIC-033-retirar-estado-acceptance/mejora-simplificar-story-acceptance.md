# Mejora — Retirar `story-acceptance` y el estado `ACCEPTANCE`

**Fecha:** 2026-11-07 · **Revisión:** 2026-12-08
**Origen:** conversación con el mantenedor: "Actualmente para un solo desarrollador ACCEPTANCE no es realmente usado y para equipos profesionales donde un Product Owner debe aceptar la historia podría resolverse sin un estado ni un script. ¿Se podría sumar la aceptación como último paso de `story-verify` dentro de definition of done, con un substatus `HUMAN-APPROVE` antes de `DONE`?" Se resuelve con la definition of done de DELIVER.
**Decisión (2026-12-08):** opción C. Se retiran el estado `ACCEPTANCE` y el skill `story-acceptance` y, por ahora, no se implementa otra aceptación. Se ejecuta como épica: [EPIC-033](../../changes/EPIC-033-retirar-estado-acceptance/epic.md).

Workflow nuevo de la historia: `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`.

## Problema

`story-acceptance` aporta poco tal como está diseñado:

- **No se usa.** De 197 historias archivadas en `changes/archive/`, solo 2 tienen `acceptance-report.md`: STORY-072, que creó el skill, y STORY-186. Como referencia, hay 94 `code-review-report.md` y 52 `verify-report.md`. Cuando hay aceptación humana, se hace fuera del skill y se edita el estado a mano.
- **Repite trabajo.** Pide ejecutar a mano cada escenario Gherkin (Paso 5: "Ejecuta este escenario manualmente"). Pero `story-testcases` ya genera un caso E2E trazable 1 a 1 a cada escenario (`Ref: AC-N`), y `story-verify` acaba de ejecutarlo.
- **Su DoD se evalúa a sí mismo.** Tres de los ocho criterios de `docs/guardrails/dod-story-acceptance.md` comprueban lo que el propio skill está haciendo:
  - "`acceptance-report.md` generado con `verdict: APPROVED`"
  - "`story.md` actualizado con `status: ACCEPTANCE / substatus: DONE`"
  - "El validador humano ha confirmado explícitamente la aprobación"

  Es el mismo DoD circular que mejora-015 encontró en `story-code-review`.
- **Hay tres confirmaciones humanas seguidas al final del pipeline:** `story-acceptance`, `story-delivery` ("solo si nada bloquea y el humano confirma") y `story-complete`.
- **Para un desarrollador solo, el estado no aporta nada.** Para un equipo con PO, la aceptación se puede expresar sin estado ni skill (ver abajo).

## Decisión: opción C, retirar sin reemplazo

- Se borra `skills/story-acceptance/` y se retira el valor `ACCEPTANCE` del conjunto cerrado de `status`. ADR-0022 ya lo permite: "Los conjuntos cerrados de `status` y `substatus` solo pierden valores".
- `story-delivery` acepta `VERIFY/DONE` como única precondición.
- `fix-directives.md` pasa de tres escritores a dos: `story-code-review` y `story-verify`. El rework de los dos gates sigue yendo a `IMPLEMENT/TODO`.
- Se retira la etapa `acceptance` del DoD de historia: el guardrail, su semilla, la clave de configuración y `dod-story.js`.
- **Aceptación del PO, cuando el equipo la exige:** se añade un criterio al `dod-story-deliver.md` del proyecto, por ejemplo "El Product Owner aceptó la historia contra sus criterios de aceptación". `story-delivery` ya evalúa ese tipo de criterio como `confirmación` humana (Paso 4a, fila 4), así que no hace falta código. Solo se documenta. La nota no puede ir como una línea `- [ ]` comentada dentro de `dod-story-deliver.md`, porque `story-delivery` lee todas las líneas `- [ ]` como criterios.
- **Historias legadas:** `skill-preflight` (Verificación 3b) avisa con `[WARNING]` de cada `story.md` activa en `ACCEPTANCE/*` y la manda a editar a mano a `VERIFY/DONE`. No hay alias en `story-delivery` ni `memory-system migrate`.
- **Versión 7.0.0 (BREAKING).** La misma épica cierra la ventana de `READY-FOR-IMPLEMENT` que ADR-0022 fijó para 7.0.0. Toca los mismos archivos: los ejecutores, `epic-analyze` y `skill-preflight`.
- **Un ADR nuevo (ADR-0025) reemplaza a ADR-0022.** La convención de `docs/decisions/README.md` solo prevé reemplazos completos, así que ADR-0025 reafirma lo que sigue vigente: el workflow de épica, el rework sin estado propio y la regla de la ronda.

## Alternativas descartadas

### `story-verify` + substatus `HUMAN-APPROVE` (la propuesta original)

1. **Abre el conjunto cerrado de substatus** (`TODO | IN-PROGRESS | DONE | BLOCKED`, invariante 2 de `domain-state-management`). ADR-0008 rechazó `REWORK` por esa razón, y EPIC-029 dejó fuera `HUMAN-REVIEW` con el mismo argumento.
2. **Mete una etapa en el substatus.** `VERIFY/HUMAN-APPROVE` significa "en verificación, pero haciendo aceptación". NFR-006 pide que `status` exprese la etapa y `substatus` el progreso.
3. **Rompe la automatización de verify.** Los modos automáticos de `story-verify` (`--mode auto`, delegado, CI) quedarían esperando al PO.
4. **Junta dos responsables y dos momentos.** Verify es técnico (equipo o CI). La aceptación es de negocio (PO).

### Opción A: aceptación basada en evidencia, conservando el estado

Mantenía `ACCEPTANCE`, añadía a `verify-report.md` una sección de cobertura por criterio y reducía las preguntas a los criterios sin cobertura automática. Se descarta porque conserva un estado y un skill que casi no se usan, y la tercera confirmación humana seguida. El DoD de DELIVER cubre a los equipos que necesitan aceptación sin añadir código.

### Opción B: `story-delivery` absorbe la aceptación basada en evidencia

Quitaba el estado, pero trasladaba a `story-delivery` la lógica de aceptación (clasificación por evidencia, `fix-directives.md` por rechazo). Se descarta por ahora: el mantenedor prefiere no implementar una aceptación nueva. Si más adelante hace falta, puede construirse sobre el DoD de DELIVER.

## Inventario de impacto (exploración del 2026-12-08)

Hay 439 ocurrencias en 98 archivos fuera de `changes/archive/`. Sin contar los registros históricos, se reparten así.

### Código y tests (se cambian juntos)

- **`skills/memory-system/scripts/dod-story.js`.** `DOD_STAGES` (L37) incluye `acceptance`. Afecta a `STAGE_TOKEN`, `classify()`, `renderDodIndex`, `skillProblems` y `dodGuardrails`, que devuelve "etapa desconocida" si la clave sigue en `sddf.config.yaml:80`.
- **`scripts/verify-validation-contract.js`.** L17 lo tiene en `REPORT_TEMPLATES`. La excepción L-4 (STORY-143, L35) apunta a los ejemplos `dod-*` de `memory-system`.
- **Tests:**
  - `test/dod-story.test.js`: siete etapas, mapas y fixtures.
  - `test/fix-directives-template.test.js`: `GATES` y la identidad byte a byte de las copias.
  - `test/verify-validation-contract.test.js`: `REPORTS`.
  - `test/story-complete.test.js`: L144 y L419.
  - `test/sddf-constitution.test.js`: L132.
- **Sin cambios:**
  - `package.json`: `files` lista directorios.
  - `config/*.json`.
  - Los instaladores y verificadores, que leen `skills/` con `readdirSync`.

### Configuración

`sddf.config.yaml:80` y, en `skills/sddf-init/assets/`, `sddf.config.yaml.example:86` y `sddf.config.yaml.template:91`.

### Skills

- **`story-acceptance/`:** se borran sus 10 archivos.
- **`story-delivery`:**
  - `SKILL.md`: la precondición en L200 y los mensajes, `--force`, el dry-run y la tabla de errores.
  - `README.md`.
  - `evals.json`: TC-001 a TC-016. TC-002, TC-013 y TC-015 se invierten.
- **`story-verify`:** la descripción y la regla de ronda (L597). Con `APPROVED` debe sugerir `/story-delivery`.
- **`story-complete`:** `SKILL.md` L37 y eval TC-003.
- **`story-code-review`:** L332 y L340 (mitigación de ADR-0021), L705 y L713 (ronda) y L968.
- **`story-testcases`:** L70.
- **`story-implement` y `story-implement-tasks`:**
  - Origen del rework y lista blanca vacía de aceptación.
  - Alias de `READY-FOR-IMPLEMENT`.
  - Evals TC-021, TC-049 y TC-050 de `story-implement`, y TC-010 de `story-implement-tasks`.
- **`epic-validate`:**
  - Evidencia de los smoke tests en `--mode manual`: L47, L119, L229 y L315.
  - `references/story-sources.md:73`.
  - Evals TC-001, TC-004, TC-007, TC-018 y TC-043.
- **`epic-analyze`:** orden de estados en L239 y valor legado `READY-FOR-IMPLEMENT` en L246.
- **`epic-refine`:** `references/int-corrections.md:34` y `references/sal-corrections.md:52`.
- **`sddf-constitution`:** `SKILL.md` L253 y L463, y la semilla `assets/dod-story/dod-story-acceptance.md`.
- **`sddf-init`:** `SKILL.md` L231.
- **`memory-system`:** `references/dod-rules.md` y los cuatro ejemplos `dod-*`, que son fixtures de los tests.
- **`skill-preflight`:** Verificación 3b y sus evals.
- **`story-plan`:** la mención del valor legado en la guardia.
- **Plantillas de `fix-directives`:** cuatro copias idénticas (central y tres semillas), con 13 líneas cada una.
- **Plantilla de historia:** `docs/templates/story-template.md` y `skills/story-creation/assets/story-template.md`, L8 (comentario de escritores).

### Documentación de autoridad

- **ADRs:** ADR-0022 se reemplaza. ADR-0003, ADR-0006, ADR-0008, ADR-0015, ADR-0021 y ADR-0024 son registros históricos y no se editan. ADR-0021 tiene una dependencia real: la mitigación de "historia que rebaja su propio listón" vive en `/story-acceptance`.
- **`architecture/state-machine.md`:** mermaid, happy path y tablas.
- **`policies/validation-contract-policy.md`:**
  - §2 (`PENDING`), G-04 (`session-status`), G-05, §4, el invariante de los flowcharts, §5 (valores legados `ACCEPTANCE-*`) y §7.6.
  - Sube de versión.
- **`guardrails/`:**
  - Se borra `dod-story-acceptance.md`.
  - `README.md`: L86, L115 y L127 ("seis etapas").
  - `dod-story-checklist.md`.
- **`domains/`:**
  - `domain-story-lifecycle.md`: 17 ocurrencias.
  - `domain-state-management.md`: L105, L132, L134 y L160 ("Aceptación del PO" pasa a ser un criterio del DoD de DELIVER).
  - `domain-skills-map.md`: L21, L33 y L34.
  - `domain.md`.
  - `domain-knowledge-artifacts.md:111`.
- **`templates/`:** `fix-directives-template.md`, `README.md` y `story-template.md`.

### Requisitos

- **FR-045 se retira.** Todos los requisitos tienen `status: active` y no existe una convención de retiro. El precedente es `status: deprecated` en `dod-story-checklist.md`.
- **Otros cambios:**
  - FR-004:20.
  - La categoría "IMPLEMENT → ACCEPTANCE" en FR-040 a FR-046 y en `requirements/README.md:265`.
  - NFR-006:22, NFR-017:24 y NFR-018:25.
  - `requirements/index.md` y `docs/index.md`, que se regeneran con `memory-system`.

### Guías, diagramas y producto

- **Guías:**
  - `process-for-story-implement.md`: el paso 6 se retira.
  - `sddf-commands-pipeline.md` y `specs-and-workflows.md`.
- **Diagramas:** `flowchart-skill-story-flow-relationships.mermaid` y `flowchart-story-excecution-qa.mermaid`.
- **`architecture/`:** `memory-system.md`, `sdcl-sddf.md` y `sddf-architecture.md`.
- **`README.md` raíz:** L136, L149, L199-200, L212, L214 y L279.
- **Producto:** `product/discovery/stakeholders.md:29` (US-003) y `product/objectives.md:57`.

### Hallazgos colaterales

- `skills/story-plan/README.md` y `skills/story-implement-tasks/README.md` muestran `READY-FOR-PLAN/DONE`, un estado que nunca existió.
- `docs/domains/domain.md:204` nombra `dod-story-release.md`. El archivo es `dod-story-deliver.md`.
- `.github/skills/` es una instalación local ignorada por git, con 28 archivos que mencionan `story-acceptance`. Se reinstala al terminar.

## Decisiones del usuario (2026-12-08)

1. Se ejecuta como épica nueva (EPIC-033), igual que EPIC-029. No se implementa de forma directa.
2. Historias legadas: solo un `[WARNING]` de `skill-preflight` y edición manual a `VERIFY/DONE`.
3. Aceptación del PO: solo una nota de documentación sobre el DoD de DELIVER, sin código.
4. Versión 7.0.0: la épica también cierra la ventana de `READY-FOR-IMPLEMENT`.

## Decisiones abiertas para el ADR-0025

1. Cuánto dura el aviso de `ACCEPTANCE` en `skill-preflight`. Propuesta: hasta 8.0.0.
2. Si §5 de la política conserva las filas `final-status: ACCEPTANCE-*` y `session-status`, que ya no tienen lector.
3. Dónde queda la mitigación de ADR-0021. Propuesta: en la confirmación humana de `/story-delivery`.
4. FR-045: `deprecated` o borrado.
5. `epic-analyze` ante una historia hija en `ACCEPTANCE`: MAD-03 o una nota de valor legado.

## Fuera de alcance

- Un mecanismo nuevo de aceptación: ni skill, ni estado, ni substatus, ni reporte.
- Unir `story-delivery` y `story-complete`, que es la otra confirmación humana seguida. Merece su propia propuesta.
- Reescribir registros históricos: ADRs aceptados, el CHANGELOG publicado y las historias archivadas.
