# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

<!-- epic-ship:EPIC-034:start -->
### EPIC-034 — Compactar los skills críticos del pipeline y sus reportes

Reducir los tokens y la cuota que consume cada historia recortando el texto redundante y verboso de los siete skills críticos del pipeline y de los reportes que escriben, sin cambiar su comportamiento ni sus contratos.

- **Changed** — Guía de redacción lean de skills y reportes (STORY-223)
- **Changed** — story-design compacto y design.md acotado (STORY-224)
- **Changed** — story-analyze compacto y analyze.md ejecutivo (STORY-225)
- **Changed** — story-implement-tasks compacto e implement-report ejecutivo (STORY-226)
- **Changed** — story-implement compacto (STORY-227)
- **Changed** — story-code-review compacto y code-review-report ejecutivo (STORY-228)
- **Changed** — Revisores de story-code-review compactos (STORY-229)
- **Changed** — story-verify compacto y verify-report ejecutivo (STORY-230)
- **Changed** — story-delivery compacto (STORY-231)
<!-- epic-ship:EPIC-034:end -->

## [7.0.0] — 2026-12-09

### BREAKING — Workflow de historia sin ACCEPTANCE (EPIC-033, requiere 7.0.0)

[ADR-0025](docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md) reemplaza a ADR-0022. Se retiran sin reemplazo el estado `ACCEPTANCE` y el skill `story-acceptance`. Una historia verificada pasa directo a la entrega: `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`.

- `/story-delivery` acepta `VERIFY/DONE` como única precondición, que `--force` omite, y rechaza `ACCEPTANCE/DONE` sin alias ni cambios en `story.md`. `/story-verify` con `APPROVED` sugiere `/story-delivery`.
- Se borran `skills/story-acceptance/` y la etapa `acceptance` del DoD de historia: el guardrail `dod-story-acceptance`, su semilla en `sddf-constitution`, la clave de `sddf.config.yaml` y la de las plantillas de `sddf-init`. `dod-story.js` reconoce seis etapas.
- `fix-directives.md` tiene dos escritores, `story-code-review` y `story-verify`. El contrato de validación pierde la fila de `story-acceptance` y el valor `PENDING`.
- `/epic-validate --mode manual` toma la evidencia de los smoke tests solo del `verify-report.md` de la historia dueña.
- El equipo que exige la aceptación del Product Owner la agrega como criterio de `docs/guardrails/dod-story-deliver.md`; lo explican `docs/guardrails/README.md` y el README de `story-delivery`.
- Se cierra la ventana de `READY-FOR-IMPLEMENT` que abrió ADR-0022: `/story-implement` y `/story-implement-tasks` lo rechazan, y `/epic-analyze` ya no lo trata como valor legado.
- FR-045 pasa a `deprecated`.
- Migración manual: cada historia activa en `ACCEPTANCE/*` se edita a mano a `VERIFY/DONE`. `/skill-preflight` emite un `[WARNING]` por cada una hasta 8.0.0 y deja de avisar de `READY-FOR-*`.

<!-- epic-ship:EPIC-033:start -->
### EPIC-033 — Retirar el estado ACCEPTANCE y el skill story-acceptance

Simplificar el final del pipeline de historia para que una historia verificada pase directo a `DELIVER`.

- **Added** — Entrega desde VERIFY/DONE sin story-acceptance (STORY-219)
- **Added** — DoD de historia sin etapa de aceptación (STORY-220)
- **Added** — Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE (STORY-221)
- **Changed** — ADR de workflow sin ACCEPTANCE (STORY-217)
- **Changed** — Dominio, requisitos y máquina de estados sin ACCEPTANCE (STORY-218)
- **Changed** — Guías, README y diagramas sin ACCEPTANCE (STORY-222)
<!-- epic-ship:EPIC-033:end -->

## [6.2.0] — 2026-12-08

### Added

- `story-code-review --sequential`: lanza los cuatro revisores uno tras otro (Tech-Lead → Product-Owner → Integration → Security), con una sola delegación por mensaje y sin reintentar al que falle, para runtimes con contexto limitado o LLM locales (p. ej. llama-server con 131K, donde cuatro subagentes a la vez agotan el contexto). El modo paralelo sigue siendo el predeterminado; informes, árbitro y veredicto no cambian.

<!-- epic-ship:EPIC-032:start -->
### EPIC-032 — Agrupar las historias de la épica por feature

Mejorar épicas logrando que el índice de historias de cada épica muestre qué features entrega, identificadas por su dominio y su capacidad, y qué historias implementan cada una, y que el pipeline de épicas escriba, valide y corrija ese agrupamiento; además de incluir la sección opcional «Fuera de alcance» para dejar explícito qué no aborda la épica.

- **Added** — Agrupar las historias de la épica por feature (STORY-208)
- **Added** — Épica agrupada por feature desde su creación (STORY-209)
- **Added** — Corrección de épicas agrupadas (STORY-210)
- **Added** — Fusión de historias dentro de una misma feature (STORY-211)
- **Added** — Sección opcional «Fuera de alcance» en la épica (STORY-213)
- **Added** — Aviso de historia que aborda lo que la épica deja fuera de alcance (STORY-214)
- **Added** — Historias generadas con las exclusiones de la épica que las nombran (STORY-215)
- **Added** — Lanzamiento secuencial de revisores con `story-code-review --sequential` (STORY-216)
- **Changed** — Modelo dominio-capacidad-feature en la documentación del dominio (STORY-212)
<!-- epic-ship:EPIC-032:end -->

## [6.1.0] — 2026-12-05

### Changed

- Template de historia con narrativa, contexto y reglas (STORY-201): `docs/templates/story-template.md` y su seed `skills/story-creation/assets/story-template.md` (idénticos) separan `## Narrativa` (`Como/Quiero/Para`) del título y agregan `## Contexto y valor *(si aplica)*` y `## Reglas (reglas de negocio) *(si aplica)*`, con reglas RFC 2119 trazadas a los AC (`→ cubierta por [AC-1, AC-n]`). Los encabezados pasan a `## ✅ Criterios de aceptación (escenarios Gherkin)`, `## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*` y `## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*`; el frontmatter y los comentarios `escritor:` no cambian. `/story-creation` omite por completo, título incluido, las secciones `*(si aplica)*` sin contenido.
- Títulos de AC con guion (STORY-201): el template, los ejemplos de `story-creation`, `epic-generate-stories` y `epic-generate-all-stories` y el AC de cierre que añade `epic-refine` (SAL-01/SAL-02) usan `### AC-<n> - …` en lugar de la raya `—`.
- Compatibilidad con los títulos anteriores (STORY-201): `story-acceptance`, `story-verify`, `story-evaluation` (componentes 1 y 2 de la rúbrica F, sin cambiar scores), `story-refine` y `epic-refine` localizan las secciones por su comienzo común (`## ✅ Criterios de aceptación`, `## 🔗 Notas` / `## 📎 Notas`) o aceptan `## 📖 Historia` y el par `# 📖 Historia:` + `## Narrativa`. `epic-analyze` (evidencia E1), `epic-refine` (regla E1 y `depends-on:`) y `epic-validate` (historias dueñas de un smoke) siguen excluyendo la sección de no-objetivos con el título nuevo: reconocen `## 🚫 Fuera de alcance` y `## Fuera de alcance`. Las historias existentes no se migran y siguen siendo válidas: no es un cambio BREAKING.

<!-- epic-ship:EPIC-031:start -->
### EPIC-031 — Optimizar el desglose de épicas en historias

Reducir el costo total de proceso de una épica (artefactos, puertas humanas y cuota de tokens) haciendo que su desglose busque el tamaño de lote óptimo y no la historia más pequeña posible, y que las historias de documentación no paguen `testcases.md` ni TDD, sin perder la cobertura del contrato de salida, la trazabilidad ni los gates.

- **Added** — Revisión del desglose al generar historias (STORY-202)
- **Added** — Tamaño de historia conciliado con el costo de la épica (STORY-203)
- **Added** — Aviso de sobre-desglose en epic-analyze (STORY-204)
- **Added** — Planificación de historias docs sin testcases.md (STORY-205)
- **Added** — Implementación y verificación de historias docs sin TDD (STORY-206)
- **Added** — Tipo docs en la plantilla, el dominio y las guías (STORY-207)
<!-- epic-ship:EPIC-031:end -->

## [6.0.0] — 2026-11-22

### BREAKING — changes/ y especificación viva en specs/ (EPIC-030, requiere 6.0.0)

[ADR-0023](docs/decisions/ADR-0023-separar-changes-de-specs.md) reemplaza a ADR-0019. Los work items (épicas, historias y su archivo) pasan de `specs/flow/` a la raíz `changes/` (archivo en `changes/archive/`), y `specs/` asume directamente la especificación viva, sin el nivel `living/`. Identificadores, estados, reglas de archivo y confirmaciones humanas no cambian.

- Todos los skills leen y escriben en `changes/`; el contrato `<!-- SDDF-FIXED-LAYOUT: v1 -->` nombra `changes/` y `scripts/verify-fixed-layout.js` rechaza `specs/flow` y `specs/living` fuera de la región de diagnóstico de `skill-preflight` y `sddf-init`.
- `story-complete` y `epic-complete` archivan en `changes/archive/`; `memory-system index` indexa `changes/` con las capas `changes`, `changes-epics`, `changes-stories` y `changes-archive` (antes `specs-*`).
- `/sddf-init` crea `changes/`, `changes/archive/`, `specs/` y `workflow/` y no escribe ante el layout de 5.x; `/skill-preflight` lo informa con las señales L4 (`specs/flow/`) y L5 (`specs/living/`).
- `scripts/check-doc-links.js` revisa `specs/` como documentación activa y excluye `changes/` como registro histórico.
- Se retira `scripts/migrate-specs-to-flow.js` (migración única de 5.0.0).
- Migración manual: [sección de migración a 6.0.0](docs/guides/artifact-directory-migration.md#migracion-a-600--changes-y-especificacion-viva).

## [5.3.0] — 2026-11-15

### EPIC-029 — Eliminar estados buffer

Simplificar el modelo de estados y volverlo coherente retirando los dos únicos estados buffer del framework, `READY-FOR-IMPLEMENT` (dice lo mismo que `PLAN/DONE`) y `READY-FOR-DEV` (nunca se usó), para que `status` exprese solo la etapa y `substatus` el progreso, como define NFR-006, y que todo rework, venga del gate que venga, se vea en el estado y llegue al ejecutor con lo que hay que corregir.

- **Added** — La planificación termina en PLAN/DONE (STORY-188)
- **Added** — El rework de los tres gates vuelve a IMPLEMENT/TODO (STORY-189)
- **Added** — Directivas de corrección desde verify y acceptance (STORY-190)
- **Added** — Valor legado durante la ventana de transición (STORY-191)
- **Added** — Épica sin READY-FOR-DEV (STORY-192)
- **Changed** — ADR de workflows sin estados buffer (STORY-186)
- **Changed** — Dominio, requisitos y máquina de estados sin buffers (STORY-187)
- **Changed** — Guías, README y ejemplos sin buffers (STORY-193)

## [5.2.1] — 2026-11-13

### Fixed

- `/epic-analyze` (BUG-003): un criterio de salida que declara su ID con el formato del template (`- [ ] **CS-<id>** — <criterio>`, p. ej. `CS-5` o `CS-4a`) queda cubierto cuando un `story.md` cita ese ID («Cubre **CS-5** de EPIC-NN»). Es la misma regla E1 que ya se aplicaba a `SMOKE-<N>`: con límite de palabra (`CS-1` no casa `CS-10` ni `CS-1a`) y fuera de las secciones «Fuera de alcance». Antes el skill exigía copiar el texto completo del criterio y emitía SAL-01 sobre criterios ya cubiertos, lo que además dejaba la épica en `NEEDS-CHANGES` en `/epic-validate` (EST-02). El reporte usa el ID declarado como etiqueta del criterio y copia su enunciado carácter a carácter de la línea de `epic.md` que cita, sin cláusulas tomadas del índice de historias ni de otra sección. Con ID declarado, la acción de SAL-01 sugiere «citar `CS-<id>` en su `story.md`». `/epic-refine` aplica las mismas reglas al revalidar un SAL-01: si una historia ya cita el criterio por su ID, el hallazgo queda `ya resuelto` y no se agrega ningún AC de cierre. Las épicas cuyos criterios no declaran ID se analizan como antes, con la etiqueta posicional `CS-<n>`.

## [5.2.0] — 2026-11-12

### Added

- `agile-sddf --version` (alias `-v`) imprime la versión instalada del paquete, sin mostrar el banner ni escribir archivos.

<!-- epic-ship:EPIC-28:start -->
### EPIC-28 — Calibrar story-code-review con REVIEW.md

Que `/story-code-review` reporte lo que de verdad importa en cada repositorio y no bloquee por ruido, con una guía de revisión por proyecto (`REVIEW.md`, la convención de Claude Code Review) separada de los criterios genéricos que distribuye el framework.

- **Added** — story-code-review lee REVIEW.md (STORY-180)
- **Added** — Hallazgos preexistentes (STORY-181)
- **Added** — Verificación y deduplicación de hallazgos del árbitro (STORY-182)
- **Added** — DoD CODE-REVIEW sin criterios circulares (STORY-183)
- **Added** — REVIEW.md semilla para proyectos consumidores (STORY-184)
- **Added** — Tope de LOW por revisor y sin arrastres entre rondas (STORY-185)
- **Changed** — ADR de la guía de revisión (STORY-178)
- **Changed** — REVIEW.md de agile-sddf (STORY-179)
- **Fixed** — Corregir rutas de story-code-review (STORY-177)
<!-- epic-ship:EPIC-28:end -->

## [5.1.1] — 2026-11-05

### Added

- `agile-sddf install` muestra un banner «Agile SDDF» en arte de texto estilo arcade de los 80 antes de los menús y de la copia de archivos. No aparece en `--help`, ante un `--target` o `--strategy` inválido, ni al usar `installSDDF()` como API.

### Fixed

- `/epic-complete` y `/story-complete` (BUG-01): archivar una épica o una historia ya no deja enlaces rotos en la documentación activa, que hacían fallar el paso «enlaces activos» de `verify:repository` en CI. Tras mover el directorio, el motor reescribe las referencias de `specs/flow/<dir>` a `specs/flow/archive/<YYYY-MM-DD>-<dir>` en `README.md`, `SECURITY.md`, `docs/index.md`, `docs/constitution.md`, `docs/policies/`, `docs/guardrails/`, `docs/guides/` y `docs/runbooks/`, y omite las raíces que no existan en el proyecto. `CHANGELOG.md`, `docs/decisions/` y `specs/` no se modifican. `plan` informa en `linkUpdates` qué archivos cambiarán, sin escribir nada, y `apply` devuelve el total en `links`. Si la reescritura falla, el motor devuelve `LINKS_UPDATE_FAILED`: el work item ya quedó archivado y el mensaje remite a `node scripts/check-doc-links.js` para revisar lo pendiente.

## [5.1.0] — 2026-11-04

### EPIC-23 — Completar flujo de epic

Cerrar el ciclo de vida de la épica en el flujo flow-forward, de `DEFINE` a `COMPLETED`, con un skill por paso del flujo de referencia y gates con veredicto que deciden cada avance o bucle de corrección.

### Added

- `/epic-validate` (EPIC-23, STORY-124): gate de la fase `VALIDATE` de una épica. Construye el universo de sus historias (índice de `epic.md` ∪ `story.md` activos y archivados con su `parent`) y comprueba que estén cerradas (`DELIVER/DONE` o `COMPLETED/DONE`; las `CANCELED/DONE` no bloquean) y que `epic-analyze-report.md` declare `verdict: APPROVED`. Escribe `epic-validate-report.md` desde su template con el veredicto `APPROVED`, `NEEDS-CHANGES` (una historia no terminal o un análisis sin `APPROVED`) o `BLOCKED` (análisis ausente) y un motivo por cada impedimento. No cambia el estado de la épica ni de sus historias; ante una épica inexistente informa la ruta buscada y no escribe nada. `verify:validation-contract` comprueba su template.
- `/epic-validate` evidencia operativa (EPIC-23, STORY-125): suma al veredicto las comprobaciones `OPE-01` smoke tests `SMOKE-N` de `epic.md` (`--mode auto`: ejecuta `sddf.config.yaml › verify.e2e-smoke.command`, una vez por smoke con `{{smoke_id}}`; `--mode manual`: toma el `acceptance-report.md`/`verify-report.md` `APPROVED` de la historia dueña o pide confirmación al mantenedor), `OPE-02` `npm run verify:release` y `OPE-03` `docs/guardrails/dod-epic-validate.md`. Una comprobación que falla da `NEEDS-CHANGES` y una sin evidencia obtenible, `BLOCKED`; `verify:release` y el DoD ausentes quedan `omitida` con advertencia sin degradar el veredicto. El reporte agrega las secciones `smoke-epica` y `dod-epica`. Nuevo motor `skills/epic-validate/scripts/epic-suites.js check-command`, que clasifica un comando en `pass` / `fail` / `not-executable` (script npm no declarado o ejecutable fuera del PATH, también con `cmd.exe`).
- `/epic-validate` operación segura (EPIC-23, STORY-126): `--mode auto` nunca pregunta (sin `<epica>` es un error de invocación) y `--mode manual` es interactivo. `--dry-run`, combinable con `--mode` en cualquier orden, imprime el reporte completo que se escribiría sin escribir archivos, ejecutar comandos ni pedir confirmaciones (`OPE-*` quedan `no ejecutada`, sin efecto en el veredicto). Un `--mode` inválido, sin valor o repetido termina antes de leer ningún archivo e informa los valores válidos. Toda ejecución cierra con el bloque `RESULTADO: ÉXITO | FALLO | SIMULACIÓN` · `VEREDICTO` · `MODO` · `REPORTE` (y `MOTIVO` ante fallo), para que una automatización distinga el gate aprobado sin leer el reporte. La Política de efectos fija que el único archivo escrito es `epic-validate-report.md`, y el reporte es determinista: dos ejecuciones equivalentes solo difieren en la fecha y las duraciones medidas.
- `/epic-validate` gateway de transición (EPIC-23, STORY-127): tras escribir el reporte, el skill relee su `verdict` y aplica el gateway sobre `epic.md` (solo `status`, `substatus` y `updated`): `APPROVED` lleva la épica de `VALIDATE` a `VALIDATE/DONE`, lista para `SHIP`, y cualquier otro veredicto la devuelve a `DEVELOP/IN-PROGRESS` remitiendo a `## Veredicto`. Con `--dry-run`, con la épica fuera de `VALIDATE` o sin reporte escrito, `epic.md` no cambia; la línea `Gateway:` previa al bloque `RESULTADO` informa la transición o el motivo. La Política de efectos recoge esta única excepción. La guía del pipeline (`### Gateway de validación de épicas`), `docs/architecture/state-machine.md` y el mapa de skills documentan la regla; `test/epic-validate-gateway.test.js` protege que los tres documentos nombren el mismo gateway y `test/install.test.js` comprueba que `skills/epic-validate/` se empaqueta y llega con su `SKILL.md` a cada runtime soportado.
- `/epic-validate` evaluación repetible del veredicto (EPIC-23, STORY-128): `skills/epic-validate/evals/evals.json` suma un conjunto de regresión de cuatro casos sobre un mismo mundo simulado en `--mode auto` (épica consistente → `APPROVED`; historia no terminal → `NEEDS-CHANGES`; smoke test con un comando inexistente cuyo resultado fija el caso → `BLOCKED`; ambas condiciones → `NEEDS-CHANGES` por precedencia G-05). Todo caso que afirma un veredicto usa una forma cerrada: `verdict` en el frontmatter seguido de `created`, la misma línea `**Veredicto:**`, la ausencia de los otros dos valores y `threshold` 1. `test/epic-validate-evals.test.js` protege desde `npm test`, sin consumir cuota de evals, que se conserve al menos un caso de cada veredicto, la forma cerrada y que el conjunto de regresión no pregunte ni ejecute comandos reales.
- `/epic-validate` detalle y límites de la ejecución (EPIC-23, STORY-137): cada comando de prueba ejecutado muestra en consola una línea `▶ <comprobación> — <elemento> · <cmd> → <outcome> (<duración> s)`, y el nuevo flag `--verbose`, combinable con `--mode` y `--dry-run` en cualquier orden, agrega debajo su salida completa (o, con `--dry-run`, avisa que no se ejecutó ningún comando) sin cambiar el veredicto ni `epic-validate-report.md`. `--mode auto` sin pruebas configuradas (`sddf.config.yaml › verify.e2e-smoke.command` ausente o ilegible, el mismo criterio que elige el modo por defecto) es ahora un error de invocación: termina con `RESULTADO: FALLO` sin resolver la épica, ejecutar comandos ni escribir archivos, en lugar de un reporte `BLOCKED`. El motor `epic-suites.js check-command` acepta `--full-output` y devuelve la salida completa en el campo `output` sin alterar los demás.
- `/epic-validate` suites de nivel épica (EPIC-23, STORY-169): en `--mode auto` suma la comprobación `OPE-04`, que ejecuta en el entorno desde el que se invoca, en orden y una sola vez, las suites `integration`, `e2e` y `e2e-regression` de `sddf.config.yaml › verify` y registra en la nueva sección `suites-epica` del reporte el comando, el resultado (`pasa` / `fallida` / `no ejecutable` / `omitida`) y la duración de cada una. Una suite que falla da `NEEDS-CHANGES`, aunque sea opcional; una `required: true` que no se puede ejecutar da `BLOCKED`, y una `required: false` que no se puede ejecutar o una clave ausente de `verify` se omiten con advertencia. Con `--mode manual` o `--dry-run` las suites no se ejecutan (`no ejecutada`). El motor `epic-suites.js` suma el subcomando `run` (`SuitesResult`, con `--full-output`), que aplica la misma clasificación que `check-command`.
- `/epic-improve` (EPIC-23, STORY-167): corrige un `epic.md` que `/epic-format-validation` dejó en `NEEDS-REFINEMENT`. Lee la tabla `## Defectos` de `epic-format-validation-report.md`, propone un único plan (frontmatter, secciones obligatorias, líneas F1/F2/F3, smoke tests `SMOKE-N` y, con evidencia en la propia épica, objetivo y criterios de salida) y, tras confirmación, crea `epic.md.bak` y escribe solo `epic.md`, sin cambiar `status` ni `substatus`. Lo que no puede inferir queda listado como «requiere decisión del PO» y no se escribe. Si la épica ya está `APPROVED` o el plan se rechaza, no modifica ningún archivo.
- `/epic-refine` (EPIC-23, STORY-165): corrige una épica que `/epic-analyze` dejó en `NEEDS-REFINEMENT`. Lee los hallazgos de `epic-analyze-report.md`, los revalida contra los archivos actuales y, tras un único plan de cambios confirmado (o en `--auto`), añade al índice de `epic.md` las historias huérfanas (INT-02) con su `title` y su oración Como/Quiero/Para, deja una sola línea por historia duplicada (INT-03) y retira de los `story.md` las entradas `related` rotas (MAD-02). Crea `<archivo>.bak` de cada archivo modificado, no cambia `status` ni `substatus` y escribe `epic-refine-report.md` con cada hallazgo como `aplicado`, `ya resuelto` o `fuera de alcance` (con responsable PO). Si la épica ya está `APPROVED` no crea ni modifica ningún archivo. Asigna además cada criterio de salida o smoke test sin cobertura (SAL-01, SAL-02) a la historia de cierre —la única con evidencia parcial de la que ninguna otra declara `depends-on:`— con un AC de cierre y una cita E1, sin repartir citas entre varias historias; sin evidencia parcial, con empate o con la historia ya implementada, queda para el PO (STORY-173). Corrige también, por detección propia (familia COH), los slugs de historia que un `/story-split` dejó obsoletos en el índice de `epic.md` y en los `related` —que `/epic-analyze` no reporta porque resuelve por ID—, reemplazándolos por el del único directorio con el mismo ID en `specs/flow/` o `specs/flow/archive/`; sin ninguno o con varios, la referencia queda para el PO (STORY-174).
- `/epic-ship` (EPIC-23, STORY-170): nodo `SHIP` del flujo de épica. Con `epic-validate-report.md` en `verdict: APPROVED` (si no, rechaza sin escribir nada y remite a `/epic-validate`), escribe en `CHANGELOG.md`, bajo `## [Unreleased]`, un bloque de la épica delimitado por `<!-- epic-ship:EPIC-NN:start/end -->` con una viñeta por historia `DELIVER/DONE` o `COMPLETED/DONE` (activa o archivada; categoría `Added`/`Changed`/`Fixed` según su `kind`), que una reejecución reemplaza sin duplicar; y escribe `<EPIC_DIR>/release-notes.md` para stakeholders desde su template, con el valor (`**Para**`) de cada historia y las canceladas como «no incluidas». Muestra los pasos de liberación manuales (revisión, commit, tag con versión sugerida, merge y despliegue) sin ejecutar ninguno y escribe `SHIP/DONE` en `epic.md` solo con la confirmación `s`/`si`/`sí` del humano; sin ella, o invocado por un orquestador, el status no cambia. La invariante 6 de `domain-state-management`, `domain-epic-lifecycle` (§5, §7, §8 y §9, que ahora nombra `epic-validate-report.md`), `state-machine.md`, el mapa de skills y la guía del pipeline documentan que `epic-ship` escribe `SHIP` de épica con confirmación humana.
- `/epic-complete` (EPIC-23, STORY-171): cierra el flujo de épica (`SHIP → COMPLETED`). Con la épica en `SHIP/DONE` y la confirmación `s`/`si`/`sí` de que la versión liberada opera correctamente tras el despliegue, escribe en `epic.md` `status: COMPLETED`, `updated:` y `completed:` de hoy y `version:` (de `--version x.y.z` o del encabezado `## [x.y.z]` de `CHANGELOG.md` que contiene el bloque de `epic-ship`; si la entrada sigue en `[Unreleased]` no cierra y pide `--version`) y mueve el directorio con `git mv` a `specs/flow/archive/<YYYY-MM-DD>-EPIC-NNN-<slug>/` (ADR-0019), sin commit. Una épica ya `COMPLETED/DONE` se archiva sin cambiar `epic.md`, con la fecha de `updated:`, `created:` o `date:`; cualquier otro estado se rechaza sin preguntar ni tocar nada. El motor determinista `skills/epic-complete/scripts/epic-complete.js` (`plan`/`apply`, salida JSON) restaura `epic.md` si el movimiento falla y lo prueba `test/epic-complete.test.js`.
- `/epic-complete` archiva épicas canceladas (EPIC-23, STORY-172): una épica `CANCELED/DONE` se mueve con confirmación humana a `specs/flow/archive/<YYYY-MM-DD>-EPIC-NNN-<slug>/` con la fecha de `updated:`, `created:` o `date:` y sin escribir `epic.md`, de modo que conserva su status `CANCELED` y no se confunde con una liberada; `--version` se ignora. Una `CANCELED` con otro substatus se rechaza con `CANCELED_NOT_DONE` sin preguntar ni tocar nada, y un destino existente, con `ARCHIVE_CONFLICT`.
- `/epic-format-validation` veredicto (EPIC-23, STORY-166): emite el veredicto canónico `APPROVED` o `NEEDS-REFINEMENT` en `epic-format-validation-report.md`, con una tabla de defectos que `/epic-improve` consume sin reanalizar, para que el bucle de `DEFINE` decida si avanza a `PLAN` o pasa por `/epic-improve` sin interpretar texto libre.
- `/epic-track-progress` (EPIC-23, STORY-168): muestra en el chat el status y substatus de cada historia hija de una épica, incluidas las archivadas, y responde si todas están terminadas, sin modificar archivos, para pasar a `/epic-validate` solo cuando no queda ninguna pendiente.
- Layout con épicas archivadas (EPIC-23, STORY-175): ADR-0019 reemplaza a ADR-0017 y admite épicas en `specs/flow/archive/<YYYY-MM-DD>-EPIC-NNN-<slug>/`, de modo que `/epic-complete` archiva una épica sin contradecir una regla aceptada y los skills de épica la numeran y resuelven sin reutilizar números de épicas archivadas.

## [5.0.0] — 2026-10-26

### BREAKING — layout fijo de tres raíces (EPIC-26, requiere 5.0.0)

ADR-0016 y EPIC-26 fijan `docs/` (conocimiento), `specs/` (estado) y `workflow/` (proceso) como raíces hermanas en la raíz del repositorio y retiran `SDDF_ROOT`, la clave `root` de `sddf.config.yaml` y `SPECS_BASE`. Este cambio requiere la versión major **5.0.0**.

**Rutas:** `docs/specs/epics/` y `docs/specs/stories/` pasan a `specs/flow/`, plano (épicas e historias hermanas); las historias `COMPLETED` se archivan en `specs/flow/archive/<YYYY-MM-DD>-STORY-NNN-<slug>/`. `specs/living/` y `workflow/` quedan reservados. `docs/requirements/` y el resto de capas de `docs/` no cambian.

**Skills cuyo comportamiento cambió:** `/sddf-init` crea `specs/flow/`, `specs/flow/archive/`, `specs/living/` y `workflow/` con `.gitkeep`, deja de escribir `root` y, si encuentra `docs/specs/`, avisa y no escribe nada; `/skill-preflight` diagnostica el layout legado (`docs/specs/`, `root`, `SDDF_ROOT`) y remite a la guía de migración; `/memory-system` pasa de once a diez capas (`specs` deja de ser una capa de `docs/`) e indexa los work items en `## 🗂️ Work items (specs/flow/)`; el resto de skills resuelve solo `REPO_ROOT` y usa rutas fijas (contrato `<!-- SDDF-FIXED-LAYOUT: v1 -->`, validado por `verify:repository`). Se elimina además el alias `docs-wiki-builder` (ver **Removed**).

**Guía:** migra con la [guía de migración a 5.0.0](docs/guides/artifact-directory-migration.md#migracion-a-500--layout-fijo-de-tres-raices).

### Added

- `/story-delivery` (EPIC-27, STORY-159, STORY-162, STORY-163): verifica criterio por criterio el DoD de `docs/guardrails/dod-story-deliver.md` de una historia en `ACCEPTANCE/DONE` y, con confirmación humana, la lleva a `DELIVER/DONE`. Lee `defaults.delivery-model` de `sddf.config.yaml`: con `batch` el incremento queda listo para producción y con `continuous` el usuario afirma que ya está desplegado. Si la clave falta o su valor no es `batch` ni `continuous`, falla cerrado sin escribir nada. `--dry-run` evalúa el DoD y muestra la acción sin modificar ningún archivo; `--force` entrega aunque el estado previo o el DoD lo bloqueen y registra el override en `delivery-report.md`.
- `/story-complete` (EPIC-27, STORY-160, STORY-164): lleva una historia `DELIVER/DONE` a `COMPLETED/DONE` y mueve su directorio a `specs/flow/archive/<YYYY-MM-DD>-STORY-NNN-<slug>/`. También archiva, sin reescribir `story.md`, las historias ya `COMPLETED/DONE` y las `CANCELED/DONE`, que conservan su status. Muestra el plan y siempre pide confirmación. El trabajo lo hace el motor `scripts/story-complete.js`: mueve con `git mv` para conservar el historial, restaura `story.md` si el movimiento falla y comprueba que el total de historias activas y archivadas no cambie.
- `agile-sddf install --strategy full|story` (STORY-161): `story` instala todos los skills excepto los `epic-*`; `full` instala el catálogo completo. Sin el flag, con TTY el instalador pregunta la estrategia y sin TTY usa `full`, así que la instalación no interactiva no cambia. Un valor inválido termina con código 1 sin copiar nada. El resumen de la instalación indica la estrategia aplicada.

### Changed

- **Archivo de historias canceladas** (ADR-0017, reemplaza a ADR-0016): `specs/flow/archive/` admite también las historias `CANCELED` con substatus `DONE`, que conservan su status. La fecha del directorio sale de `updated:` o `created:`, y de `date:` solo si faltan las dos.
- **Transiciones terminales de story** (EPIC-27): `DELIVER` lo escribe `/story-delivery` y `COMPLETED` lo escribe `/story-complete`, siempre con confirmación humana. Se actualizan `domain-state-management`, `domain-story-lifecycle`, la máquina de estados y la guía del pipeline.
- `story-improve` pasa a llamarse `story-refine`. El log generado ahora es `story-refinement-log.md` y su plantilla es `refinement-log-template.md`, con `type: refinement-log`. `story-specify` invoca el nombre nuevo.

### Removed

- **BREAKING** — se elimina el alias deprecado `docs-wiki-builder` (anunciado para 4.0.0). Usa `/memory-system index` (`--update` → `index`, `--dry-run` → `index --dry-run`).

### Deprecated

- `story-improve` permanece como alias de `/story-refine` desde 4.2.0 y se eliminará en 5.0.0.

### Nota de actualización

Si conservas un `story-refine` instalado de la serie 1.x (antiguo nombre de `story-specify`), borra ese directorio del runtime antes de ejecutar `npx agile-sddf install --force`. Sin `--force`, el instalador omite el directorio existente; con `--force`, sobrescribe los archivos coincidentes, pero deja archivos antiguos que el nuevo skill no incluye.

## [4.1.0] — 2026-10-16

### BREAKING — agentes locales por skill (EPIC-24)

ADR-0014 y EPIC-24 eliminan la carpeta `agents/` del paquete. Cada uno de los diez agentes globales pasa a vivir dentro del skill que lo usa, en `skills/<skill>/assets/agents/`, y se instala con él. `npx agile-sddf install` ya no copia agentes en ningún runtime (`0 agents`). Quien invocaba uno de estos agentes por su nombre debe usar el skill correspondiente.

**Nuevos hogares:**

- `project-pm` → `begin-intent` (`/project-begin`) y `discovery-pm` (`/project-discovery`).
- `project-architect` → `discovery-architect` (`/project-discovery`) y `planning` (`/project-planning`).
- `project-ux` → `discovery-ux` (`/project-discovery`).
- `project-story-mapper` → `story-mapper` (`/project-story-mapping`).
- `story-product-owner` → `product-owner` (`/story-specify`).
- `reverse-engineer-architect`, `-product-discovery`, `-business-analyst`, `-ux-flow-mapper` y `-synthesizer` → `architect`, `product-discovery`, `business-analyst`, `ux-flow-mapper` y `synthesizer` (`/reverse-engineering`).

**Actualización:** reinstala con `npx agile-sddf install --force`. El instalador no borra los agentes que copió en versiones anteriores (`.claude/agents/`, `.opencode/agents/`, `.github/agents/`). Ningún skill los usa ya, así que puedes eliminarlos.

### Changed

- **Entrevistadores como roles locales** (STORY-131 a STORY-135): `/project-begin`, `/project-discovery`, `/project-planning`, `/project-story-mapping` y `/story-specify` leen su rol local y conducen la entrevista en la misma sesión, sin lanzar un subagente. Antes de cada rol muestran `📋 Rol local: assets/agents/<rol>.md — conduce esta sesión, sin subagente.`. Si falta un rol, terminan en el Paso 0 con `❌ Rol local no encontrado: assets/agents/<rol>.md (skill <skill>). Reinstala el skill; no se modificó ningún archivo.`, sin buscar roles fuera del directorio del skill.
- **`/reverse-engineering` con subagentes locales** (STORY-129): lanza los cuatro analizadores locales en paralelo y luego el `synthesizer`, cada uno como subagente genérico (`general-purpose` en Claude Code), y conserva el contrato de `.tmp/reverse-engineering/`. Anuncia cada uno con `▶ Subagente local assets/agents/<rol>.md → <intermedio>`. Si falta alguno, termina con `❌ Subagente local no encontrado: assets/agents/<rol>.md (skill reverse-engineering).` sin escribir nada.
- **Runtime `codex`:** como los roles viajan dentro de cada skill, los skills migrados funcionan en `codex` (`agentsDirectory: null`). Antes dependían de agentes que el instalador no copiaba a ese runtime.

### Removed

- **`agents/`** (EPIC-24): se elimina la carpeta del repositorio y su entrada en `package.json` → `files`. El instalador y el smoke del tarball aceptan un paquete sin agentes globales.

## [4.0.1] — 2026-10-15

### Fixed

- **`/story-code-review`:** `skills/story-code-review/SKILL.md` contenía texto basura añadido por error entre las líneas 671 y 842; se eliminan esas líneas.

## [4.0.0] — 2026-10-13

### BREAKING — specs/ de dos niveles (requiere 4.0.0)

ADR-0013 y EPIC-21 eliminan `specs/01-projects/` y los prefijos numéricos de `specs/`. Este cambio requiere la versión major **4.0.0**.

**Rutas:** `specs/02-epics/` pasa a `specs/epics/` y `specs/03-stories/` a `specs/stories/`.

**Nuevos hogares:** `project-intent.md` → `product/vision.md`; `project.md` → `product/stakeholders.md` y `requirements/`; `project-plan.md` → `product/roadmap.md`; `story-map.md` → `product/story-map.md`; los diagramas → `architecture/c4/`.

**Templates:** `project-intent-template.md` → `vision-template.md`; `project-template.md` → `stakeholders-template.md` y `requirement-template.md`; `project-plan-template.md` → `roadmap-template.md`.

**Skills cuyo output cambió:** `/project-begin`, `/project-discovery`, `/reverse-engineering`, `/project-planning`, `/epic-from-project-plan`, `/project-story-mapping`, `/project-context-diagram`, `/project-flow`, `/sddf-init`, `/header-aggregation` y `/memory-system`.

**Guía:** migra con la [guía de migración a 4.0.0](docs/guides/artifact-directory-migration.md): primero `/memory-system migrate --from=specs-3-levels --dry-run`, luego sin `--dry-run`.

### Added

- **STORY-118:** estrategia “SRS único primero”: `srs-template.md`, resolver de `FR/NFR`, catálogo de requisitos y migraciones `migrate --from=srs-single` / `--from=requirements-fragmented` con `--dry-run`.

- **`/memory-system migrate --from=specs-3-levels`** (STORY-114) — colapsa `specs/01-projects/` en `product/`, requisitos FR/NFR fragmentados y `architecture/c4/`; mueve épicas e historias a `specs/epics/` y `specs/stories/`, reescribe wikilinks afectados, admite `--dry-run` y `--force`, es idempotente y informa `[NO MIGRADO]` (exit 1) cuando no puede decidir con seguridad.

- **BREAKING — STORY-112:** `/project-story-mapping` ahora lee `product/` y `requirements/` y escribe `product/story-map.md` (`type: product`, `slug: story-map`) mediante staging validado y la confirmación `Sobrescribir`/`Cancelar`. El agente `project-story-mapper` recibe variables inyectadas y usa `## Release slices (épicas)`. `/project-context-diagram` escribe `architecture/c4/context-diagram.puml` sin elegir destino, `--from-files` lee las capas y la sobrescritura se confirma en todo modo sin tocar el PNG. Ambos skills incorporan evals y salen de las exenciones.

- **BREAKING — STORY-111:** `/project-planning` exige al menos un requisito funcional, prepara una propuesta de épicas en staging y, tras `Confirmar`, la agrega como sección fechada append-only a `product/roadmap.md`. `/epic-from-project-plan` ahora consume la última propuesta del roadmap, asigna IDs desde el mayor `EPIC-NNN` existente, comprueba colisiones por slug y deja `parent: null`; las historias propuestas no llevan `STORY-NNN`. `project-plan-template.md` se reemplaza por `roadmap-template.md` y ambos skills incorporan evals. Los proyectos inicializados deben ejecutar `/memory-system scaffold` o `sddf-init` para obtener la nueva plantilla; `project-flow` conserva temporalmente su integración heredada hasta STORY-113.

### Changed

- **EPIC-21 (QUALITY):** los skills del pipeline de producto informan de forma fija lo que hacen. `/project-flow` emite `▶ Etapa <Etapa>: componiendo /<skill> → <capa>` antes de componer cada etapa. `/project-story-mapping` muestra `🗺️ Destino: …/product/story-map.md` y `📋 Inventario de requisitos: <n> FR`, con una línea por requisito y su archivo de origen (incluidos los `### FR-NNN` de `srs-*.md`). En modo batch, `/header-aggregation` lista la ruta de cada archivo a modificar y de cada archivo con conflicto en el resumen anticipado.

- **STORY-118:** `memory-system scaffold` crea un SRS único cuando `requirements/` no tiene disposición e `index` regenera el catálogo en la disposición fragmentada.

- **BREAKING — STORY-115:** `/memory-system scaffold` deja de crear `specs/01-projects/`, siembra `product/roadmap.md` y `requirements/{functional,non-functional}/`, y avisa con `[WARNING]` —sin cambiar su exit code— cuando detecta el layout de tres niveles, remitiendo a `migrate --from=specs-3-levels`. La capa de índice `specs-projects` se retira de `index` y `check`.

- **BREAKING — STORY-113:** `/project-flow` detecta la etapa por `product/vision.md`, `requirements/` y `product/roadmap.md`; compone `/project-begin`, `/project-discovery` y `/project-planning` con el gate de avance `Continuar con`/`Detener aquí`, sin un nivel de proyectos, WIP de proyecto ni la opción de reinicio global. `/sddf-init` deja de crear el directorio de proyectos retirado; `/header-aggregation` deriva `type: product | requirement | srs` por capa. Se añaden evals de `project-flow` y se retira su exención.

- **BREAKING — STORY-110:** `/project-discovery` ahora exige `product/vision.md` en `DONE` y, tras el gate `Confirmar`, materializa `product/stakeholders.md` y un archivo por requisito funcional o no funcional. `/reverse-engineering` escribe las mismas capas, avisa y pide `Continuar`/`Cancelar` cuando ya hay requisitos, y limita `--update` a requisitos pendientes de revisión manual. `project-template.md` se reemplaza por `stakeholders-template.md` y `requirement-template.md`; los agentes reciben rutas inyectadas sin delegación anidada y ambos skills incorporan evals. Los proyectos existentes deben ejecutar `/memory-system scaffold` o `sddf-init` para obtener los templates nuevos; `project-planning` y `project-flow` conservan su integración pendiente de STORY-111 y STORY-113.

- **BREAKING — STORY-109:** `/project-begin` ahora escribe `product/vision.md`, selecciona el modo según `substatus` y exige confirmación antes de marcar la visión como completa. `project-intent-template.md` se renombra a `vision-template.md`, `project-pm` deja de contener rutas fijas y el skill incorpora evals. Los proyectos ya inicializados conservan su template anterior hasta ejecutar `/memory-system scaffold` o `sddf-init`.

- **Reversión de STORY-119** — `/story-plan` vuelve a componer los pasos inline con la idempotencia de cada sub-skill. Se retiran `--inline`, el contrato de archivos de resultado por paso, la pregunta única inicial, los flags `--force` / `--skip-existing` añadidos a `story-design`, `story-tasking` y `story-analyze`, y `--skip-existing` añadido a `story-testcases`. Se conserva el `--force` preexistente de `story-testcases`. La historia queda en `CANCELED/DONE`.

- **BREAKING — Template de épica v2, minimalista y output-oriented** (STORY-103, EPIC-21) — `epic-template.md` (central `docs/templates/` y seed `skills/epic-creation/assets/`, idénticos) pasa de nueve secciones a cinco obligatorias, en este orden: `Alcance` (qué se construye; el valor de negocio vive en `product/vision.md` o `requirements/`), `Historias`, `Criterios de salida` (criterios técnicos verificables), `Smoke tests` (`### SMOKE-N — nombre` + bloque `gherkin`; IDs estables, sin renumerar) y `Notas` (encabezado obligatorio, contenido opcional). Desaparecen `Descripción`, `Requerimiento`, `Impacto en Procesos Claves`, `Dependencias Críticas`, `Riesgos`, `**Criterios de éxito:**`, `Notas adicionales` y `Flujos Críticos / Smoke Tests`. El frontmatter queda mínimo (`status: DEFINE` inicial; sin `alwaysApply`, `deliveryModel` ni `children`). Las historias usan tres formatos de línea fijos: F1 planificada `- Nombre: desc`, F2 creada `- [ ] **STORY-NNN** — Nombre: desc` y F3 completada `- [x] **STORY-NNN** — Nombre: desc`, definidos en `domain-epic-lifecycle` §9 ("Estructura de `epic.md`").
- **BREAKING — Skills de épica sobre el contrato v2** (STORY-103) — `epic-format-validation` verifica, además de frontmatter y secciones, los formatos F1/F2/F3 y el patrón `SMOKE-N` + `gherkin` (bloque `Formato inválido:` con línea, texto y forma esperada); `epic-creation` pregunta cada sección con su título y su guía del template, escribe F1 y `SMOKE-N` y declara `## DoD aplicable` (Gate de formato `DEFINE → PLAN`); `epic-from-project-plan` mapea el plan por clave y valida cada épica generada (Fase 3e); `epic-generate-stories` y `epic-generate-all-stories` reescriben solo F1 → F2 (contador de IDs global en el batch); `story-implement` (11d) y `story-implement-tasks` (4c) marcan F2 → F3 solo dentro de la sección de historias y con el token exacto `**STORY-NNN**`. **El formato v1 deja de aceptarse**: una épica sin migrar recibe `REFINAR` (o el aviso correspondiente) con el comando de migración.

### Fixed

- **Finales de línea en Windows:** `npm run verify:repository` fallaba en checkouts de Windows, incluido el job `windows-latest` de `quality.yml`, porque el repositorio no fijaba LF y con `core.autocrlf=true` los archivos llegaban en CRLF. Se añade `.gitattributes` (`* text=auto eol=lf`, imágenes y PDF como `binary`), y `renderSrs` de `memory-system` normaliza CRLF y BOM en su entrada, de modo que un `srs-template.md` editado en Windows ya no deja pasar los comentarios `escritor:`.

- **EPIC-21 (QUALITY):** en modo batch, `/header-aggregation` pedía confirmar el procesamiento de N archivos contando también los conflictos que se iban a saltar; ahora `N` cuenta solo los archivos que se procesarán con la estrategia elegida.

- **EPIC-21 (QUALITY):** el árbol de artefactos de `README.md` todavía mostraba `specs/01-projects/` (con `project-intent.md`, `project.md` y `project-plan.md`) y `domain/`. Ahora refleja las capas de 4.0.0 (`product/`, `requirements/`, `architecture/c4/`, `domains/`, `guides/`, `runbooks/` e `index.md`) y enlaza la [jerarquía de work items](docs/domains/domain-work-item-hierarchy.md).

### Added

- **`/epic-analyze <EPIC-ID>`** (STORY-120, EPIC-22) — nuevo skill que cruza el índice de historias de `epic.md` (sección localizada por la clave `historias` del template de épica) con el `parent` de los `story.md` y escribe `epic-analyze-report.md` en el directorio de la épica. Seis comprobaciones de integridad: `INT-01` historia listada sin directorio, `INT-02` historia huérfana (declara la épica y no está listada), `INT-03` historia duplicada, `INT-04` historia listada con `parent` ausente o de otra épica, `INT-05` historia planificada sin ID (WARNING, una por línea) e `INT-06` épica sin sección de historias. Veredicto informativo: `BLOCKED` con ≥ 1 ERROR, `APPROVED` con 0 ERROR y ≤ 3 WARNING, `NEEDS-REFINEMENT` con 0 ERROR y > 3 WARNING. Solo lectura: nunca modifica `epic.md`, ningún `story.md` ni ningún estado; el reporte se sobrescribe en cada ejecución y su estructura proviene de `epic-analyze-report-template.md` (`$SPECS_BASE/templates/` → seed del skill). Modos manual y Agent (`--auto`, retorno `STATUS`/`VEREDICTO`/`HALLAZGOS`/`REPORTE`). Además verifica la **cobertura del contrato de salida** (STORY-121, EPIC-22): una tabla nueva del reporte (clave `cobertura-salida`) asocia cada criterio de salida (`CS-n`) y cada smoke test (`SMOKE-N`) con las historias de la épica que lo cubren, citando la evidencia: `E1` mención explícita en el `story.md` (fuera de "Fuera de alcance") o `E2` un AC cuyo `Entonces` afirma el mismo resultado observable (`parcial` no cubre). Familia `SAL`: `SAL-01` criterio de salida sin cubrir (ERROR), `SAL-02` smoke test sin cubrir (WARNING), `SAL-03` sección de criterios de salida ausente o vacía (ERROR) y `SAL-04` sección de smoke tests ausente o vacía (ERROR); las historias `CANCELED` no cuentan como cobertura y un template de épica sin esas claves desactiva la comprobación con una nota. También señala la **madurez de las historias hijas** (STORY-122, EPIC-22): familia `MAD` (todas WARNING, cuentan para el umbral de `NEEDS-REFINEMENT`): `MAD-01` historia en `SPECIFY` sin `substatus: DONE` (umbral mínimo `SPECIFY/DONE`; los estados posteriores cuentan como listos y las `CANCELED` quedan fuera), `MAD-02` entrada `related` a una historia o épica inexistente (resolución por ID, no por slug; `ADR-` y otros valores no se evalúan) y `MAD-03` `status` ausente o fuera del vocabulario de `domain-story-lifecycle`; el resumen añade `Madurez de historias hijas: <l>/<t> listas`.
- **`/memory-system migrate --from=epic-template-v1 [--dry-run]`** (STORY-103) — migra cada `specs/*/EPIC-*/epic.md` al template de épica vigente (módulo nuevo `skills/memory-system/scripts/epic-template.js`): títulos v1 → clave, escenarios `**DADO**/**CUANDO**/**ENTONCES**` → `SMOKE-N` en `gherkin`, líneas de historias heredadas → F1/F2/F3, secciones situacionales → `###` dentro de `Notas`, obligatorias ausentes con placeholder y orden del template. Idempotente (punto fijo; `[SIN CAMBIOS]` en la segunda pasada), no toca frontmatter ni preámbulo y no inventa IDs: lo irreconocible se conserva y se reporta `[REVISAR] <ruta>:<línea> — <motivo>` (exit 1). Un template central sin claves se reporta sin sobrescribirlo. Tests en `test/epic-template.test.js` sobre las fixtures `skills/memory-system/examples/epic-template-v1/`. Las 22 épicas de este repositorio se migraron con este modo.
- **Atributo `clave:` en los marcadores de sección del template de épica** (STORY-103) — `<!-- sección obligatoria · clave: historias -->`: los skills localizan las secciones por clave (`alcance`, `historias`, `criterios-salida`, `smoke-tests`, `notas`) y leen su título del template, así que un proyecto puede renombrar, reordenar, añadir o quitar secciones sin tocar los skills; solo los formatos de línea F1/F2/F3 y `SMOKE-N` son fijos.

### Guía de actualización a 4.0.0 — épicas

1. Reinstala los skills: `npx agile-sddf install --force`.
2. Reemplaza el template central de épica por el v2 (`/sddf-init --force` o `/memory-system rebuild --force`), o añade `clave:` a los marcadores de tu template personalizado.
3. Planifica la migración: `/memory-system migrate --from=epic-template-v1 --dry-run`.
4. Migra: `/memory-system migrate --from=epic-template-v1`; resuelve a mano cada `[REVISAR]` y repite `--dry-run` hasta `cambios pendientes: 0`.
5. Valida cada épica con `/epic-format-validation`.

## [3.3.1] — 2026-09-26

### Fixed

- **Distribución npm y CI** — se elimina la autodependencia a un tarball temporal que impedía instalar o validar el paquete en un checkout limpio.

## [3.3.0] — 2026-09-26

### Added

- **Skill `memory-system` con el modo `index`** (STORY-095, EPIC-20) — único punto de entrada de la memoria del proyecto. `/memory-system index [--harness h] [--dry-run]` regenera `docs/index.md` completo con una entrada `[[slug]]` por artefacto agrupada por capa, sección "Estado del grafo" y "Nodos pendientes" (wikilinks sin destino, no bloqueantes). Lo genera `skills/memory-system/scripts/memory-system.js`, un motor Node ≥ 18 sin dependencias (solo módulos `node:`), reproducible: dos ejecuciones producen el mismo archivo salvo `updated`. El motor expone también `detect` (harness `sddf | speckit | openspec | generic` por `--harness` > `sddf.config.yaml` > `.specify/` > `openspec/`; las raíces externas de Spec-kit/OpenSpec se indexan en solo lectura). Las reglas de slug/título/capa/exclusiones viven en `references/memory-rules.md`; las secciones del índice en `assets/index-template.md` (el motor falla con exit 2 si el template y las capas no coinciden). El modo `check` llegó con STORY-097 y `migrate` con STORY-098 (entradas siguientes). Tests en `test/memory-system.test.js` sobre los fixtures `skills/memory-system/examples/{sddf,openspec,speckit}/`.
- **Modos `ensure`, `scaffold` y `rebuild` de `memory-system`** (STORY-096, EPIC-20) — `/memory-system` sin modo ejecuta `ensure`: `detect → scaffold → index`, crea solo lo que falta de las once capas (`constitution.md`, `product/{README,vision,stakeholders,objectives}.md`, un `README.md` por capa, `specs/01..03`, `templates/README.md` y las nueve plantillas: cinco copiadas byte a byte desde su skill dueño con la regla no bloqueante `[WARNING] template no copiado: <nombre> (skill <dueño> no instalado)` de `sddf-init`, más las cuatro de autoría manual que viajan en la semilla por no tener skill dueño —`adr-template.md`, `domain-template.md`, `guardrail-template.md` y `policy-template.md`, todas con anotación `escritor: autoría manual` conforme a ADR-0012), regenera `index.md` e informa `creados: N · preservados: M · índice regenerado: sí`; con `--fix-frontmatter` invoca `header-aggregation` en batch ("Saltar todos los conflictos") antes de indexar. `scaffold [--dry-run]` solo crea lo faltante sin tocar `index.md`. `rebuild` sin `--force` se detiene con `❌ rebuild es destructivo. Añade --force para confirmar.`; con `--force` advierte y sobrescribe únicamente los archivos gestionados por el scaffold (lista en `references/memory-rules.md` §5), nunca borra y regenera el índice. Motor: subcomando `scaffold --root <SPECS_BASE> [--cli-root <CLI_ROOT>] [--dry-run] [--force]` sobre el árbol semilla `assets/scaffold/**` (`{date}` como único placeholder; catálogo `LAYERS` compartido con el índice). Fixtures `examples/{sddf-partial,empty,no-frontmatter}/`, evals TC-005…TC-010 y tests `S096-UT-001…008`.
- **Modo `check` de `memory-system`, gate de consistencia de la memoria** (STORY-097, EPIC-20) — `/memory-system check [--json] [--harness h]` verifica la memoria en **solo lectura** (no crea, no modifica, no borra, no regenera `index.md`) y propaga el exit code del motor: `0` sin problemas, `1` con al menos uno (resultado normal del gate, no un fallo de la herramienta, y su **único** significado en `check`) y `2` ante error técnico (raíz inexistente, `--harness` no admitido, argumentos mal formados, Node < 18 y cualquier error inesperado durante el chequeo), cuyo mensaje va a stderr y, con `--json`, deja `{ "ok": false, "error": "…" }` en stdout —también cuando el error es de parseo de argumentos, de modo que el `jq -r ".error"` de un pipeline siempre tiene qué leer—. Un único recorrido del árbol (el escáner y las exclusiones de `index`, sin duplicarlos) alimenta cuatro evaluadores puros: `missing-layer` (capa de las once, o `constitution.md`, ausente y no omitida por `skipLayers`), `orphan` (nodo sin bloque de frontmatter), `invalid-frontmatter` (falta `type`, `slug` o `title` en el frontmatter **declarado**, más `id` y `status` cuando `type ∈ {project, epic, story}`; un problema por campo) y `broken-wikilink` (wikilink que no resuelve contra el conjunto de slugs derivados). Salida textual agrupada por familia con cierre `problemas: N (…)` o, con `--json`, un único objeto `{ harness, root, ok, summary, problems }` y nada más en stdout, con `problems` ordenado por `(kind, path, detail)` y `path` relativa a la raíz con `/`: dos ejecuciones son idénticas byte a byte. `REQUIRED_FIELDS` = `{ all: [type, slug, title], specs: [id, status] }` y las reglas de extracción de wikilinks (fences antes que código inline, alias y anchor normalizados, placeholders con `<`/`>` descartados, `templates/` no escaneado) quedan documentadas en `references/memory-rules.md` §6 y §2. Sin `node` en PATH el skill aplica las reglas inline y añade `⚠️ node no disponible — sin exit code; no usar en CI`. Complementa `npm run verify:links` (enlaces Markdown relativos), no lo sustituye (CR-003). Fixtures `examples/{broken,sane}/`, evals TC-011…TC-014, tests `S097-UT-001…012` y `S097-E2E-001/002`, y ejemplo de gate de CI en `docs/guides/sddf-commands-pipeline.md` §0.
- **Modo `migrate` y perfiles de harness de `memory-system`** (STORY-098, EPIC-20) — la memoria SDDF se adopta en proyectos Speckit u OpenSpec sin tocar el harness ni duplicar lo que ya modela. `HARNESS_PROFILES` rellena `skipLayers` (`specs` en `speckit` y `openspec`) y `mappings` (`constitution.md` → `.specify/memory/constitution.md` en `speckit`); `sddf` y `generic` siguen creando las once capas. `scaffold` informa `[OMITIDO] specs/ — gestionado por el harness <h>` (una línea por capa) y `[MAPEADO] <semilla> → <ruta>` (sin crear la semilla si el equivalente existe; si no, la crea), con variantes `[OMITIRÍA]`/`[MAPEARÍA]` en `--dry-run`, y su última línea pasa a `creados: N · sobrescritos: S · preservados: M · mapeados: X · omitidos por harness: K`. `/memory-system migrate [--harness h] [--yes]` muestra el plan (`📋 Plan de migración (<h>)`, salida de `scaffold --dry-run`), pregunta `¿Confirmas el plan de migración? (sí/no)` (`--yes` la asume; `no` → `Migración cancelada — no se escribió ningún archivo.`) y ejecuta `scaffold` adaptado; no transforma artefactos ni invoca `index`, y en un proyecto `sddf` informa `El proyecto ya es SDDF` y remite a `ensure`. `index` agrupa los nodos externos bajo subtítulos (`OpenSpec — specs`, `OpenSpec — changes`, `Speckit — features`, `Mapeados desde el harness`), enlaza los equivalentes mapeados con el slug de la semilla (`[[constitution]]`), muestra las capas omitidas como `_(gestionado por el harness)_` y, ante colisión de slug con un nodo de `docs/`, indexa el externo como `[[<slug>-external]]` con aviso en stderr. Guardia de escritura: el motor valida todo el plan contra `SPECS_BASE` y aborta con exit 2 (`destino fuera de la raíz: <ruta>`) antes de escribir. `check` respeta `skipLayers` y `mappings` y no evalúa el frontmatter de los nodos externos (solo lectura). Fixtures `examples/{speckit,speckit-sin-constitution,openspec}/`, evals TC-015…TC-018 y tests `S098-UT-001…009`, `S098-IT-003` y `S098-E2E-001/002`.
- **Parámetro `--level minimal|standard|full` en `sddf-init`** (STORY-099, EPIC-20) — `/sddf-init --level full` inicializa un proyecto completo en un solo comando: ejecuta los pasos de `standard` y, tras la pregunta de políticas, el nuevo Paso 5b invoca `memory-system scaffold --yes` por composición inline y concatena su informe bajo `── memory-system scaffold (nivel full) ──` (los cinco templates compartidos figuran `[PRESERVADO]` ahí por diseño). `minimal` crea solo los directorios base, `sddf.config.yaml` y `.env.template`, sin templates ni pregunta interactiva (`[OMITIDO] project-policies-generation (nivel minimal)`), pensado para CI. Sin `--level` (`standard`) el comportamiento no cambia. Un valor no admitido se detiene con `❌ --level no admitido: <valor>. Valores válidos: minimal, standard, full.` sin escrituras; `full` sin `memory-system` instalado avisa y termina como `standard`. Evals TC-005…TC-010; guía `sddf-commands-pipeline.md` y README actualizados.
- **`scripts/check-doc-links.js` ignora los wikilinks marcados `⚠️ nodo pendiente`** — son avisos deliberados del índice generado, no enlaces rotos.

### Documentation

- **README humanos para todos los skills fuente** — se añadieron los 25 `README.md` que faltaban bajo `skills/`, de modo que los 33 skills fuente cuentan con documentación humana. Cada README sigue el template de `skill-master` e incluye propósito, artefactos, límites de alcance, cuándo usarlo, instalación e invocación.
- **Dependencias de CI trazables** — `docs/architecture/tech-stack.md` documenta `skill-shielder`, `actions/checkout`, `actions/setup-node` y `actions/upload-artifact`, con sus revisiones SHA fijadas y propósito. Esta trazabilidad permanece fuera de `skills-lock.json`.

### Changed

- **Constitución como raíz de la gobernanza** — `docs/policies/constitution.md` pasa a `docs/constitution.md` con `type: constitution`, eliminando la auto-referencia "constitution → policies/" (vivía dentro de la carpeta que gobierna). Flujo de autoridad explícito `AGENTS.md → docs/constitution.md → docs/policies/ · docs/guardrails/`, documentado en la propia constitución, `AGENTS.md`, `docs/index.md` y el nuevo `docs/policies/README.md` (índice de la capa, hoy sin policies). `project-policies-generation` genera la constitución en la raíz de `docs/` y ofrece mover una heredada; `story-design` y `story-code-review` leen primero la nueva ruta y caen a `policies/constitution.md` con aviso de deprecación. `docs/constitution.md` se añade a las superficies protegidas de Skill Shielder y a los checkers de documentación; `constitution` entra al conjunto cerrado de `ArtifactType` en `domain-knowledge-artifacts.md`.
- **DoD movido a `guardrails/`** — `docs/policies/dod-story.md` pasa a `docs/guardrails/dod-story-checklist.md` con frontmatter `type: guardrail`, `kind: transition`, `enforcement: error`: un Definition of Done es un transition guardrail (checklist que bloquea transiciones de estado), no una policy. `project-policies-generation` genera el archivo en la nueva ruta (template renombrado a `assets/dod-story-checklist-template.md`) y ofrece mover un `policies/dod-story.md` heredado. Los skills consumidores (`story-design`, `story-analyze`, `story-implement`, `story-implement-tasks`, `story-code-review`, `story-verify`, `story-acceptance`) leen primero la nueva ruta y, si no existe, la antigua con aviso de deprecación; `AGENTS.md`, `README.md`, `docs/index.md`, `constitution.md` y `docs/guardrails/README.md` apuntan a la nueva ubicación.
- **DoD de historia dividido en un guardrail por etapa** (STORY-101, EPIC-20) — `docs/guardrails/dod-story-checklist.md` se divide en `dod-story-{specify,plan,implement,code-review,verify,acceptance}.md` (transition guardrails: cada uno protege el cierre de su etapa, `from: <ETAPA>/IN-PROGRESS` → `to: <ETAPA>/DONE`, con `applies-to`/`enforcement`; `specify` con `enforcement: warn`) y `dod-story-deliver.md` (content guardrail de despliegue, `applies-to: deliver`, sin skill por ahora). Las etapas siguen el orden del pipeline: `CODE-REVIEW` precede a `VERIFY`. Los nueve skills de historia (`story-specify`, `story-plan`, `story-design`, `story-analyze`, `story-implement`, `story-implement-tasks`, `story-code-review`, `story-verify`, `story-acceptance`) declaran su etapa en una sección `## DoD aplicable` y cargan solo ese archivo; `story-specify` verifica el DoD SPECIFY antes de `SPECIFY/DONE`. `sddf.config.yaml` (y la plantilla de `sddf-init`) incluye el mapeo opcional `guardrails.dod.story` para sobrescribir una etapa sin tocar los skills. `/memory-system migrate --from=dod-monolithic` hace la división de forma idempotente (subcomando nuevo del motor, módulo `scripts/dod-story.js`) y `/memory-system check` añade la familia `dod-guardrail` (el objeto JSON de `check` gana la clave `summary["dod-guardrail"]`; cambio aditivo) y el flag `--skills-dir`. `project-policies-generation` genera las seis etapas desde `assets/dod-story/` y deja de importar el DoD con `@` en `CLAUDE.md`/`AGENTS.md`: cada skill carga el suyo bajo demanda.
- **`docs/index.md` regenerado con `/memory-system index`** — sustituye el mantenimiento manual: mismas entradas (slug y ruta) que el índice anterior más las capas `architecture/`, `domains/` y las historias/épicas que faltaban; las descripciones escritas a mano se reemplazan por el `title` del frontmatter (CR-003). `docs/domains/domain.md` recibe `slug: domain`.
- **`header-aggregation`** — nota sobre su relación con `memory-system` (lee su esquema `slug`/`title`; sigue siendo independiente) y sobre su invocación en batch desde `memory-system ensure --fix-frontmatter` con la estrategia "Saltar todos los conflictos". Sin cambios funcionales.
- **`docs/architecture/memory-system.md`** — §3 alinea `templates/` con las nueve plantillas reales (`project-intent-template.md` y `project-plan-template.md` en lugar de `requirement-template.md`, que ningún skill escribe) y marca `rfcs/` como capa opcional no gestionada por el scaffold; §10 documenta los modos `ensure`/`scaffold`/`rebuild`, el árbol semilla y la lista de archivos gestionados (alcance de `rebuild --force`). `docs/guides/sddf-commands-pipeline.md` §0 recomienda `/memory-system` tras `/sddf-init`.

### Deprecated

- **`docs/guardrails/dod-story-checklist.md`** (STORY-101) — queda como índice deprecado (`status: deprecated`) que enlaza a los siete archivos por etapa; se elimina en **4.0.0**. El fallback de los skills a `policies/dod-story.md` se retira: ese origen heredado lo absorbe `/memory-system migrate --from=dod-monolithic`, que nunca lo borra.
- **`docs-wiki-builder`** — alias delgado de `/memory-system index` desde esta versión; emite `⚠️ docs-wiki-builder está deprecado. Usa /memory-system index.` y mapea `--update` → `index`, `--dry-run` → `index --dry-run`. Se elimina en 4.0.0. Retirados su lógica propia y `assets/wiki-index-template.md`; gana `evals/evals.json` y sale de `config/eval-exemptions.json`.

## [3.2.1] — 2026-09-21

Publicación de mantenimiento: solo incrementa la versión en `package.json` y `package-lock.json` (commit `d335738`). Sin cambios funcionales.

> Las entradas de `memory-system` (STORY-095 y STORY-096) que esta sección contuvo se movieron a `3.3.0 [Unreleased]`: el tag `v3.2.1` no incluye ningún archivo de `skills/memory-system/`, así que quien instale 3.2.1 no obtiene esas funcionalidades.

## [3.2.0] — 2026-09-13

### Added

- **Codex integration** — se añadió soporte bàsico (parcial, solo skills) para la integración con Codex, permitiendo la generación automática de código y documentación basada en IA.

## [3.1.2] — 2026-09-13

### Fixed

- **Corrige metadata de publicación** — se solucionó un problema con la metadata de publicación que afectaba la instalación de la versión 3.1.1.

## [3.1.1] — 2026-09-13 <DEPRECATED>

### Changed

- **BUG**: Se introdujo un error de publicación clásico, se añadió el .tgz local como dependencia (probablemente para probar la instalación local), olvidó eliminarlo antes de npm publish, y el manifiesto quedó con una referencia que solo existe en la máquina del publicador. Cuando cualquier consumidor instala 3.1.1, el gestor intenta resolver esa ruta relativa en el proyecto del consumidor, no en el del publicador, y falla con ENOENT.

**Nota**: esta versión no se instala. Fue deprecada en npm "Published with invalid self-dependency. Use 3.1.2, 3.1.0. or latest (last version)".

## [3.0.0] — 2026-09-13

### Security

- **Cadena de suministro inmutable** — todas las GitHub Actions se fijan a SHA completa con su release como comentario; Trivy queda en `v0.36.0`/`ed142fd0673e97e23eac54620cfb913e5ce36c25`. Skill Shielder queda fijado a `b204cecb2d26fccaca0e4121eae94e352e210126` en CI y `Dockerfile.dev`, con checkout detached y comprobación de `HEAD`. `scripts/verify-supply-chain.js` bloquea tags mutables, clones remotos no versionados y bases Docker sin digest.

### Added

- **Perfiles y runtimes versionados** — `config/profiles.json` declara `core`, `dogfood` y sus stacks; `config/runtimes.json` es la única fuente de destinos canónicos. `ADR-0009` registra la decisión, incluida la extensión de autoría fijada para dogfood.
- **Gate determinista de documentación** — `scripts/check-doc-links.js` valida rutas locales, anchors y wikilinks de documentación activa sin consultar la red; los specs, ADRs y changelog históricos se excluyen de forma explícita. La matriz `quality.yml` cubre Ubuntu, Windows y macOS sin lifecycle scripts ni credenciales LLM.

### Fixed

- **Runner de evals sin falsos verdes** — `npm run test:eval` añade `--changed-from <ref>` y valida
  toda la selección antes de invocar Claude. Una referencia, manifiesto o ID inválido, un filtro
  vacío o una selección sin casos ahora termina con exit 1; exit 0 requiere un plan no vacío y, en
  ejecución real, que todos los casos aprueben. La suite determinista `test:eval:runner` y
  `evals.yml` cubren el contrato; las PRs de skills comparan la SHA base inmutable con historial
  completo en `--dry-run`, sin ejecutar LLMs ni exponer credenciales.
- **Instalación explícita y contenida** — `npm install` ya no crea directorios de runtime ni lee
  `SDDF_TARGET`; la copia ocurre solo con `agile-sddf install --target <runtime>`. El instalador usa
  los destinos canónicos de Claude Code, OpenCode y GitHub Copilot, y rechaza IDs, rutas vacías,
  absolutas o con traversal antes de escribir. Es un cambio incompatible de major.

### Changed

- **Resolución de la raíz de artefactos SDDF** — los workflows resuelven una vez
  `SPECS_BASE` con la precedencia `SDDF_ROOT` válida → `sddf.config.yaml.root` válida → `docs`.
  Una fuente explícita inválida ahora detiene las escrituras en lugar de caer silenciosamente a
  `docs`; `REPO_ROOT`, `SPECS_BASE` y `CLI_ROOT` mantienen responsabilidades separadas. El bootstrap
  de `sddf-init`, sus plantillas, `.env.template`, la documentación y los 32 skills fuente se
  alinean con este contrato (STORY-093).
- **`skill-preflight` pasa a ser diagnóstico explícito y no mutante** — informa la raíz efectiva y
  su fuente, revisa estructura y los cinco templates centrales solo cuando se invoca; los workflows
  ordinarios ya no lo ejecutan automáticamente y no comprueban la integración OpenSpec retirada
  (STORY-093).
- **`story-implement` gana un gate de estado y un modo rework** — nuevo Paso 0c: solo acepta
  `READY-FOR-IMPLEMENT/DONE` o `IMPLEMENT/IN-PROGRESS` (otro estado detiene sin escribir nada),
  escribe `IMPLEMENT/IN-PROGRESS` al arrancar (comportamiento nuevo: antes solo estaba documentado)
  y detecta el rework por la presencia de `fix-directives.md` (`round` ausente ⇒ 1, nunca se
  escribe). Los bundles de RED/GREEN/REFACTOR llevan siempre `rework_round`, `fix_directives_path`
  y `whitelist` (`null` fuera de rework) más una "Instrucción de rework"; `implement-report.md`
  añade la sección `## Ciclo de corrección — ronda N`; el resumen final cierra con
  `→ Ejecuta /story-code-review <id>` (STORY-091).
- **`story-implement`: reglas de robustez del modo rework** — gate de evidencia en RED por dimensión
  `requirements-coverage` (nuevo Paso 6b: 0 archivos de prueba generados/modificados + hallazgo
  `requirements-coverage` ⇒ `❌` antes de GREEN; otras dimensiones ⇒ `⚠️` y continúa; solo lee la columna
  `Dimensión`), barrera de alcance por lista blanca con confirmación (interactivo) o registro (`--auto`)
  en `implement-report.md › Archivos fuera de lista blanca` (entradas `solo lectura` excluidas; archivos
  nuevos nunca bloquean; `n` termina sin revertir); contrato `results.json` con `files_modified`;
  `red-phase-status.json.rework_evidence`, `cycle-status.json.out_of_scope_files`; 13 evals nuevos
  (TC-023..TC-035) (STORY-092).
- **`story-code-review` deja de escribir en `tasks.md`, numera rondas y nombra al ejecutor de
  correcciones** — un veredicto `needs-changes` devuelve la historia a `READY-FOR-IMPLEMENT/DONE`,
  crea o sobreescribe `fix-directives.md` con el campo `round` (ronda previa + 1; escritor único:
  `story-code-review`) y cierra con `→ Ejecuta /story-implement <id>` (alternativa
  `/story-implement-tasks <id>` solo si existe `tasks.md`). La presencia de `fix-directives.md` es la
  única señal de rework; `approved` la elimina. Ya no se añade la tarea
  `- [ ] Implementar fix-directives.md` a `tasks.md` (STORY-089).
- **`story-implement-tasks` aplica `fix-directives.md` por presencia del archivo** — nuevo pre-paso
  2f que ejecuta las correcciones antes del bucle de tareas, sin depender del literal de tarea; el
  gate de salida anticipada de 2c ya no termina sin cambios cuando hay correcciones pendientes. El
  literal se reconoce solo para no procesar como TDD las líneas legadas de `tasks.md`.
- **`fix-directives-template.md`** nombra al ejecutor de correcciones y corrige el estado inexistente
  `READY-FOR-VERIFY` → tras `approved` la historia queda en `CODE-REVIEW/DONE`.
- **EPIC-19 y los dominios dejan de citar `NEEDS-CHANGES` / `REWORK`** — `epic.md` (Escenario 3,
  dependencia crítica y riesgo), `domain-story-lifecycle.md` (glosario "Rework") y
  `domain-state-management.md` §5.3 describen la señal de rework por artefacto, sin estado ni
  substatus nuevo. `README.md` y `docs/domains/README.md` reemplazan la ruta inexistente
  `state-machine.md` por `docs/domains/domain-story-lifecycle.md`.

### Removed

- **`scripts/normalize-preflight-paso0.js`** — se retira el normalizador que reinsertaba el
  antiguo Paso 0 obligatorio de preflight, incompatible con la resolución local de raíz
  (STORY-093).

- **`scripts/audit-root-resolution.js`** — auditor Node de solo lectura que valida el contrato de
  resolución, la ausencia de invocaciones automáticas de preflight y la coherencia de las fuentes
  activas (STORY-093).
- **`npm run test:eval` — runner headless de evals** (`scripts/run-evals.js`): ejecuta los casos
  `TC-NNN` de `skills/<skill>/evals/evals.json` con `claude -p` en modo solo lectura (sonnet por
  defecto), los califica con `contains` / `not_contains` / `output_contains` / `threshold` y devuelve
  exit code 1 si alguno falla. Sin argumentos evalúa los skills con cambios respecto a HEAD, que es lo
  que `story-implement` invoca vía `verify.eval.command`; `-- <skill>`, `--only`, `--all`, `--report`,
  `--model`, `--concurrency`, `--timeout`. Cierra el hueco "`Missing script: test:eval`" documentado en
  los `implement-report.md` de STORY-089…092.
- **[[ADR-0008-rework-sin-estado-propio]]** — registra el descarte del estado `NEEDS-CHANGES`
  (propuesta de EPIC-19), del substatus `REWORK`, del campo `rework:` y de un skill `story-fix`; la
  señal de rework es el artefacto de fallo. No supersede ADR-0003.
- **`skills/story-implement-tasks/evals/evals.json`** — casos `fix-directives-presente-sin-literal-aplica-correcciones`
  y `tasks-md-legado-con-literal-no-reaplica`.
- **`docs/guides/sddf-commands-pipeline.md`** — sección 4 "Pipeline de implementación y ciclo de
  corrección post-review".

---

## [2.0.2] — 2026-08-30

### Changed

- **`story-code-review` deja de depender del skill `security-audit`** — el Participante 4 pasa de ser
  una invocación al skill `security-audit` a un agente local propio,
  `skills/story-code-review/agents/security-reviewer.agent.md`. El agente descubre los checklists de
  seguridad disponibles en el contexto de ejecución (`docs/policies/*security-checklist*.md`,
  o el `assets/security-checklist.md` de un `security-audit` instalado, que **lee** como fuente de
  reglas sin invocarlo — [[ADR-0002-invocacion-agentes-locales-de-skill]] prohíbe
  `subagente → skill orquestador`) y cae a un baseline embebido de 8 reglas si no encuentra ninguno.
  Los cuatro revisores comparten ahora el mismo contrato (`max-severity`), lo que elimina la lógica
  dual de `$SECURITY_STATUS` (pass/fail/skipped) del Paso 4 y el acoplamiento a la ruta interna
  `.tmp/security-audit/`. El skill `security-audit` sigue existiendo sin cambios como skill
  independiente.

---

### Removed

- **Skill `readme-builder`** — la generación del `README.md` se movió al repositorio de extensiones
  [`agile-sddf-extension`](https://github.com/dariopalminio/agile-sddf-extension). Su plantilla
  evoluciona con las convenciones de presentación de cada proyecto, no con el pipeline SDD, así que
  seguía el mismo criterio de frontera que ya separaba a `skill-master` y `skill-test-evals` del
  core (ver 2.0.0). Quien lo use debe instalarlo con
  `npx skills add dariopalminio/agile-sddf-extension --skill readme-builder`. El core pasa de 34 a
  33 skills. `FR-049` de `project.md` queda retirado; `STORY-042` y `EPIC-09` se conservan como
  registro histórico del trabajo.

---

## [2.0.0] — 2026-08-30 — Épicas, niveles numerados y prefijo STORY (EPIC-18 + ADR-0004/0005/0006)

> **Versión major.** Renombra el work item de nivel medio (`release` → **épica**), cambia el prefijo
> de ID del nivel L1 (`FEAT-NNN` → **`STORY-NNN`**) y reestructura `docs/specs/` en directorios
> numerados por nivel de vuelo. No hay alias retrocompatibles: los comandos `/release-*` dejan de
> existir y los proyectos con SDDF ya instalado requieren la migración manual documentada más abajo.

### Added

- **`ADR-0006` — Workflows canónicos de Story y Epic, con migración retroactiva de los estados históricos** — supersede a `ADR-0003`, que había aceptado explícitamente como trade-off *no* migrar los artefactos ya escritos («son artefactos cerrados y la inconsistencia es aceptable»). Esa premisa dejó de sostenerse: la excepción alcanzaba a **15 de 19 épicas** (el 79% del corpus, es decir, el esquema antiguo era el mayoritario); `RELEASED` reintrodujo justo la colisión semántica que `ADR-0004` había eliminado al reservar *release* para CI/CD; los artefactos históricos siguen siendo entrada de skills y agentes (la reescritura de `project.md` tuvo que leer el estado de las 19); y el coste real resultó ser la sustitución de cuatro literales de frontmatter, sin ningún `SKILL.md` que lea o escriba esos valores. ADR-0006 conserva íntegros los dos workflows de ADR-0003 y solo revierte esa consecuencia. ADR-0003 queda marcado `SUPERSEDED` (único cambio permitido sobre un ADR aceptado, según `docs/decisions/README.md`)
- **Runbook `actualizar-spec-de-proyecto`** — procedimiento de 7 pasos para resincronizar el `project.md` de nivel L3 con la realidad del repositorio: delimitar contra el template, inventariar el filesystem con `ls`/`grep` («contar, no recordar»), explorar en paralelo con tres subagentes acotados (épicas / historias / skills), contrastar con las fuentes transversales (`docs/index.md`, `CHANGELOG.md`, ADRs, `state-machine.md`), **verificar personalmente todo lo que se va a afirmar** —incluido lo que reportan los subagentes—, construir el inventario de drift *afirmación → realidad → evidencia*, y reescribir. Documenta también por qué `/reverse-engineering --update` no sirve para esto (solo re-analiza secciones marcadas `PENDING MANUAL REVIEW`, y aquí el problema es que las secciones **sin** marcar son las obsoletas) y las señales para disparar el procedimiento
- **`evals/evals.json` para `epic-from-project-plan`** — era el único de los 5 skills L2 sin evals, y justamente aquel cuyo parser cambió en esta versión (aceptar `—` y `:` como separador de `### Épica`, y mapear el bloque `Walking Skeleton` sin número al ID `00`). 7 casos: ambos separadores, Walking Skeleton → `EPIC-00`, regresión productor→gate (el `epic.md` generado pasa `epic-format-validation` sin retoques), plan ausente, sección sin bloques reconocibles y directorio de épica preexistente
- **`ADR-0005` — El ID del nivel L1 se prefija con `STORY`; el tipo de trabajo vive en el campo `kind`** — registra la regla *prefijo = nivel, tipo = `kind` + rama*, la evidencia del bug ya materializado (`FIX-001` invisible al glob `FEAT-*`), y las alternativas descartadas: mantener `FEAT`; renombrar la carpeta a `03-features/`; oficializar prefijos de ID por tipo (`BUG-`, `CHORE-`); poner el tipo en el slug
- **Campo `kind` en el frontmatter de historia** — `kind: feat | fix | chore | hotfix`, añadido a ambos `story-template.md` (seed y central) y poblado en las 76 historias con `story.md` (75 `feat` + 1 `fix`). Declara el tipo de trabajo, que antes solo existía implícito en el prefijo del ID, y compone el nombre de rama `<kind>/<id>-<slug>`. Documentado en `constitution.md` (regla 8), `flight-leves-model.md` (Tipos de Story), `branching-strategy-sddf-git-flow.md` y `header-aggregation`
- **`ADR-0004` — El nivel L2 es una épica, y los niveles viven en directorios numerados** — registra la decisión completa (renombre semántico + reestructura de directorios), su fundamento de cardinalidad N:M entre épica y release, y las alternativas descartadas: mantener `release` y documentar mejor; renombrar solo skills y artefacto dejando `specs/releases/`; usar `epics/` sin prefijo numérico; numerar también `templates/`; alias retrocompatibles. Añadido al índice de `docs/decisions/README.md`, que además recupera la fila de `ADR-0003` que faltaba
- **Frontmatter en 6 guías** — `best-practices-for-skill-testing`, `best-practices-for-system-prompt`, `best-practices-for-testing`, `specs_and_workflows` y `skill-structural-pattern` no tenían bloque YAML, y `root-folder-practices` declaraba un `slug` duplicado de `organization-of-artifacts`; aplicado con `/header-aggregation` usando `slug` = nombre de archivo (regla de `docs-wiki-builder`, no la de directorio, que habría dado `slug: guides` en las 18) y `date` = fecha del primer commit de cada archivo. Las 18 guías tienen ahora `slug` único

### Changed

- **Estados de las 19 épicas migrados a la máquina de estados canónica** — hasta ahora 15 de 19 `epic.md` declaraban valores fuera del pipeline de épica (`DEFINE → PLAN → READY-FOR-DEV → DEVELOP → VALIDATE → SHIP → COMPLETED`) o fuera del conjunto canónico de substatus (`TODO | IN-PROGRESS | DONE | BLOCKED`). Equivalencias aplicadas: `status: RELEASED` → **`COMPLETED`** en 13 épicas (era el terminal del esquema de 2 estados; su sucesor es el terminal pasivo, **no** `SHIP`, que `ADR-0003` define como «último estado *activo*» y que habría dejado 13 épicas históricas parqueadas en un estado activo y desalineadas de EPIC-14/15/16/18, ya en `COMPLETED`); `status: DEFINITION` → **`DEFINE`** en EPIC-13 (renombrado ya previsto por ADR-0003); `status: IMPLEMENT` → **`DEVELOP`** en EPIC-17 (`IMPLEMENT` es un estado de *story*, no de épica); y `substatus: READY` → **`DONE`** en 12 épicas. Resultado: 17 `COMPLETED/DONE`, 1 `DEVELOP/DONE`, 1 `DEFINE/IN-PROGRESS`. **La migración traduce etiquetas, no reevalúa avance:** preserva la afirmación de progreso que cada documento ya hacía, por lo que EPIC-13 sigue en `DEFINE` con sus historias marcadas y EPIC-17 en `DEVELOP/DONE` sin haber pasado por `VALIDATE` ni `SHIP` — ambos quedan anotados en el apéndice B de `project.md` como revisión de avance pendiente. Se tocaron **15 de los 19 `epic.md`** — las cuatro ya canónicas (EPIC-14, 15, 16, 18) no se modificaron, para no registrar un cambio de fecha sin cambio de contenido. `updated:` se refrescó solo en las 5 épicas migradas que ya usaban el par `created:`/`updated:`; las 10 que conservan `date:` (EPIC-00…EPIC-09) quedan sin tocar y anotadas como deuda en el apéndice B de `project.md`. Ver `ADR-0006`
- **`README.md`: sección `Upgrading desde 1.x` y sección `Extensions`** — la primera avisa del cambio incompatible de estructura para quien viene de 1.x (tabla de equivalencias destacada bajo los badges, los 6 pasos de migración, y los cuatro puntos a revisar después: directorios `release-*` huérfanos que el instalador no borra, historias con prefijo propio que el script no toca y que quedarían invisibles al glob que calcula el siguiente ID, el `kind: feat` por defecto mal asignado a fixes y chores, y el `release-spec-template.md` huérfano). La segunda documenta la frontera core/extensión: qué contiene [`agile-sddf-extension`](https://github.com/dariopalminio/agile-sddf-extension) (14 skills en 5 categorías), cómo se instala (`npx skills add`) y **cómo se conecta al pipeline** vía `implement.test_generators` / `implement.code_generators` — contrato que la extensión no documenta porque vive en `story-implement`: validación *fail-fast* antes de invocar nada, `skill: none` para desactivar, semántica de `required` (gobierna la **ausencia** del worker, no su fallo en ejecución) y orden de invocación según el YAML. El bullet de Features se redujo a un puntero, eliminando la mención a MUI/Shadcn, que no corresponde a ningún skill del repositorio de extensiones. Los enlaces a los ADR se pusieron absolutos porque `docs/` no se publica en el paquete npm
- **`docs/index.md` actualizado a mano** — entrada del runbook nuevo en la sección Runbooks, fila de `ADR-0006` y `ADR-0003` marcado `SUPERSEDED` en la lista de ADRs, etiquetas de estado de EPIC-13 (`DEFINITION` → `DEFINE`) y EPIC-17 (`IMPLEMENT` → `DEVELOP`), y recuento de archivos `.md`, runbooks y wikilinks. **Las filas «Rutas únicas enlazadas», «L1 historias» y «Artefactos derivados» conservan el valor de la generación completa del 2026-08-29** y quedan marcadas como tales con una nota al pie: solo se recontó lo tocado a mano. Reejecutar `/docs-wiki-builder --update` para recalcular la tabla entera
- **`project.md` (PROJ-01) reescrito contra el repositorio** — el documento databa del 2026-04-19, generado por `/reverse-engineering`, y describía un sistema que ya no existe: ~15 skills, integración OpenSpec, cinco runtimes y control de flujo por un campo `**Estado**: IN-PROGRESS | Ready`. Trece desfases confirmados contra el filesystem, entre ellos: los skills se citaban en `.claude/skills/` cuando la fuente única está en `skills/` de la raíz (EPIC-18 plan-08); `gem/` y `rovo/` fueron eliminados (EPIC-17 plan-13), quedando 3 runtimes; **no existe `openspec/` ni ningún skill `openspec-*`**, con lo que cuatro requisitos funcionales completos (FR-027…FR-030) y un pipeline entero del árbol de navegación describían una capacidad retirada; `skills-lock.json` no existe (NFR-011 eliminado) y `skill-master`/`skill-test-evals` viven ahora en `agile-sddf-extension`, declarados vía `sddf.config.yaml`; el stack declaraba Python 3.x cuando los únicos `.py` restantes son *fixtures* de `story-verify/examples/`; `story-refine` se citaba como skill vigente pese a haber sido sustituido por `story-specify`; y «generación de código de implementación» seguía listada como **non-goal** mientras `story-implement` ya ejecuta el ciclo TDD RED→GREEN→REFACTOR. Resultado: **54 requisitos funcionales** en 9 categorías que espejan los pipelines reales (infraestructura y preflight · proyecto L3 · ingeniería inversa · épicas L2 · SPECIFY · PLAN · IMPLEMENT→ACCEPTANCE · docs y seguridad · distribución npm) y **24 requisitos no funcionales** en 10 categorías, con dos bloques nuevos que el documento no tenía: arquitectura de agentes (composición inline vs. delegación de un salto, contrato `.tmp/<skill-name>/`, prohibición agente→agente — ADR-0002) y seguridad (Skill Shielder en CI, `security-audit` OWASP). Cada FR referencia ahora skill + historia + épica en vez de rutas `.claude/`. El árbol de navegación de §3.3 se rehízo con los tres niveles de vuelo y el workflow L1 completo; §4.1 documenta la frontera core/extensión; §11 pasó de «Sin referencias» a enlazar el índice, los 5 ADR, las políticas y las guías; el frontmatter se alineó al esquema de `header-aggregation` (`date:` → `created:`/`updated:`, `substatus: READY` → `DONE`). La sección «Gaps & Next Steps» heredada de la ingeniería inversa —preguntas que la IA no supo responder, varias ya resueltas— se sustituyó por dos apéndices: **A, estado de implementación** (19 épicas, 77 historias por estado, superficie del framework) y **B, brechas verificadas**: 13 de 19 épicas usan `status: RELEASED` fuera de la máquina de estados canónica; 5 historias con `parent: null`; STORY-084/085 sin `story.md` y con IDs en colisión entre EPIC-14 y EPIC-15; `STORY-043` con los placeholders del template sin rellenar; 8 IDs planificados nunca materializados; 11 de 34 skills sin `evals/`; `README.md` aún anuncia «Integración OpenSpec»; y `project-plan.md` describe 9 épicas frente a las 19 reales. Procedimiento documentado en el runbook `actualizar-spec-de-proyecto`
- **⚠️ BREAKING — el nivel L2 pasa de llamarse "release" a llamarse "épica"** — el término colisionaba con su sentido CI/CD (liberación, despliegue, versión publicada), hasta el punto de que `flight-leves-model.md` tenía que aclarar que "el release a nivel de gestión de trabajo es independiente del release real y versión de software en herramientas como github". A partir de esta versión **`release` queda reservado exclusivamente para CI/CD** y el work item de nivel medio es siempre una **épica** (`EPIC-NNN`). Ver `ADR-0004`. Cambios:
  - **Skills renombrados:** `release-creation` → `epic-creation`, `release-format-validation` → `epic-format-validation`, `release-generate-stories` → `epic-generate-stories`, `release-generate-all-stories` → `epic-generate-all-stories`, `releases-from-project-plan` → `epic-from-project-plan`. Los triggers antiguos ("crear release", "validar release", …) **no** se conservan como alias
  - **Artefacto renombrado:** `release.md` → `epic.md` dentro de cada `EPIC-NNN-*/`, y frontmatter `type: release` → `type: epic`
  - **Sección de `project-plan.md`:** `## Propuesta de Releases` → `## Propuesta de Épicas`, con sus bloques `### Release NN` → `### Épica NN`. Cambio coordinado en los dos `project-plan-template.md` (seed y central), en el parser de `epic-from-project-plan` y en el agente `project-architect`
  - **Consumidores actualizados:** `header-aggregation` (mapa `EPIC-*` → `type: epic`, busca `epic.md`), `docs-wiki-builder`, `sddf-init`, `project-planning`, `project-flow`, `project-story-mapping`, los `story-*` que leen la épica padre, y los templates `story-template.md` (campo `parent`) y `analyze-report-template.md` (`{epic_status}`, `{epic_detail}`)
  - **⚠️ Directorios de specs reestructurados a niveles numerados** — `specs/projects/` → `specs/01-projects/`, `specs/releases/` → `specs/02-epics/`, `specs/stories/` → `specs/03-stories/`. `specs/templates/` **no** se numera: es infraestructura, no un nivel de vuelo. El prefijo hace que el orden alfabético del explorador coincida con el jerárquico (L3 → L2 → L1), que era la virtud accidental del nombre `releases`. Motivo de fondo: épica y release son **N:M** — una épica abarca varias releases y una release contiene varias épicas — así que anidar `epic.md` dentro de `releases/` afirmaba una contención que no existe. El nombre `releases/` queda libre para documentar lanzamientos reales. Actualizadas 1081 referencias en 79 archivos del framework vivo; `sddf-init` y `skill-preflight` (los dos dueños de la estructura) crean y verifican los nombres nuevos
  - **`release` se conserva donde significa CI/CD:** `security-audit --scope release` y su sección Release Readiness, el modelo batch de `branching-strategy-sddf-git-flow.md`, `deployment-to-npm.md` y las entradas pasadas de este CHANGELOG
  - **⚠️ El prefijo de ID de historia pasa de `FEAT-NNN` a `STORY-NNN`** — los tres niveles se nombran ya con el mismo criterio (`PROJ` / `EPIC` / `STORY`). El número se conserva 1:1 (`FEAT-042` ≡ `STORY-042`), así que toda referencia histórica sigue siendo trazable. Motivo: `FEAT` nombraba un **tipo**, no el nivel, y colisionaba con el prefijo de rama (`fix/FEAT-042` se contradice). **Era un bug real, no teórico:** existía `FIX-001-error-in-npm-install-locally` con prefijo inventado, invisible para el glob `03-stories/FEAT-*/story.md` que usan `story-creation`, `story-evaluation` y `epic-generate-stories` para calcular el siguiente ID libre — el cálculo podía asignar un número en colisión. Renumerada a `STORY-087` con `kind: fix`. Actualizadas 2590 referencias en 305 archivos (23 skills, 79 directorios de historia). Ver `ADR-0005`
  - **Sección `## Features` de `epic.md` renombrada a `## Historias`** — lista ítems del nivel L1, no "features" genéricas. Migrados los dos `epic-template.md`, los 18 `epic.md` que la tenían y los 4 skills que hardcodean el encabezado (`epic-creation`, `epic-generate-stories`, `epic-generate-all-stories`, `epic-from-project-plan`). `epic-format-validation` no necesitó cambios: extrae las secciones obligatorias del template en runtime
  - **Sin fallback retrocompatible.** **Migración manual** para proyectos con SDDF ya instalado:
    ```bash
    # 1. artefacto release.md → epic.md y su frontmatter
    find docs/specs/releases -name release.md -execdir git mv release.md epic.md \;
    sed -i 's/^type: release$/type: epic/' docs/specs/releases/*/epic.md
    sed -i 's/^## Propuesta de Releases$/## Propuesta de Épicas/;s/^### Release \([0-9]\{2\}\) —/### Épica \1 —/' docs/specs/projects/*/project-plan.md

    # 2. directorios de nivel → numerados
    git mv docs/specs/projects docs/specs/01-projects
    git mv docs/specs/releases docs/specs/02-epics
    git mv docs/specs/stories  docs/specs/03-stories

    # 3. referencias de ruta en tus propios documentos
    grep -rlZ 'specs/projects\|specs/releases\|specs/stories' docs \
      | xargs -0 sed -i -e 's|specs/projects|specs/01-projects|g' \
                        -e 's|specs/releases|specs/02-epics|g' \
                        -e 's|specs/stories|specs/03-stories|g'

    # 4. prefijo de historia FEAT- → STORY- (el número se conserva)
    for d in docs/specs/03-stories/FEAT-*; do git mv "$d" "${d/FEAT-/STORY-}"; done
    grep -rlZ 'FEAT-' docs | xargs -0 sed -i 's/FEAT-/STORY-/g'

    # 5. sección de las épicas y campo kind en las historias
    sed -i 's/^## Features *$/## Historias/' docs/specs/02-epics/*/epic.md
    sed -i '/^id: STORY-/a kind: feat' docs/specs/03-stories/*/story.md
    ```
    Después, reinstalar los skills (`npx agile-sddf install --force`) y borrar a mano los directorios `release-*` huérfanos en `.claude/skills/` (o `.agents/`, `.github/`). Los comandos `/release-*` dejan de existir: usar `/epic-*`.
    **Si tienes historias con prefijo propio** (`FIX-`, `BUG-`, `CHORE-`): renuméralas al siguiente `STORY-NNN` libre y ponles el `kind` correspondiente a mano — el paso 4 no las toca. **Revisa también el `kind: feat` por defecto** del paso 5: las historias que en realidad sean correcciones o tareas técnicas quedan mal clasificadas hasta que las ajustes
- **`release-spec-template.md` renombrado a `epic-template.md`** — era el único de los cinco templates centrales que no seguía el patrón `<tipo>-template.md` de sus hermanos; renombrados el central (`docs/specs/templates/`) y el seed (`skills/release-creation/assets/`), con 35 referencias actualizadas en 9 archivos operativos: `description` de frontmatter y cuerpo de `release-creation`, `release-format-validation`, `releases-from-project-plan` y `sddf-init` (tabla de templates centralizados del Paso 2b), más `evals.json`, 3 `examples/` y `docs/index.md`. **Upgrade:** quien ya corrió `sddf-init` conserva un `release-spec-template.md` huérfano en `$SPECS_BASE/specs/templates/` que hay que borrar a mano tras re-ejecutar `sddf-init`; sin re-ejecutarlo, los skills caen en el fallback al seed con el WARNING documentado (`central → seed → error`), sin romperse
- **`docs/index.md` regenerado** — el índice describía una sección `docs/wiki/` inexistente y ninguno de sus wikilinks resolvía (usaba una convención propia como `[[story-FEAT-001-project-begin]]` en vez del `slug` real del frontmatter). Reescrito contra el filesystem: 170 rutas enlazadas, 157 wikilinks, 0 rotos; cada entrada lleva wikilink más ruta relativa navegable en VS Code y GitHub; incorpora EPIC-10→18, los 31 `plan-NN.md`, FEAT-049→085, ADR-0003, `docs/policies/`, `docs/guides/` y `docs/runbooks/`
- **Rutas `docs/knowledge/guides/` → `docs/guides/`** — actualizadas en `CLAUDE.md`, `ADR-0002` y los SKILL.md de `security-audit`, `story-code-review` y `story-verify`, que apuntaban a la estructura anterior al aplanamiento. No se tocó `docs/specs/`: esos planes describen el estado del repo en su momento
- **`skills/docs-wiki-builder/assets/wiki-index-template.md`** — el template generaba la estructura obsoleta (`docs/wiki/`, `knowledge/{constitution,architecture,process,ux}/`); alineado con la estructura vigente (`policies/`, `adr/`, `guides/`, `runbooks/`)
- **`docs/policies/constitution.md`** — `type: constitution` → `type: policy`; añadida referencia a la Política de Creación de Skills
- **`README.md` — sección OpenSpec retirada** — eliminada la documentación de gestión de cambios con OpenSpec (`/openspec-init-config`, `/openspec-propose`, `/openspec-apply-change`, `/openspec-archive-change` y `/openspec-explore` ya no se documentan como flujo del framework)
- **Skills y agentes movidos a la raíz** — la fuente de verdad de skills y agentes dejó de vivir bajo `.claude/` y pasó a `skills/` y `agents/` en la raíz, para que el framework sea agnóstico del CLI/LLM; `scripts/install.js` (`SOURCE_DIR`) y `scripts/normalize-preflight-paso0.js` (`SKILLS_DIR`) actualizados para leer desde la nueva ubicación. El destino de instalación se mantiene (`.claude` / `.agents` / `.github`)
- **`package.json` — arreglo `files` simplificado** — las ~41 entradas individuales `.claude/skills/<nombre>` y `.claude/agents/` reemplazadas por las entradas de directorio `skills/` y `agents/`; se mantiene en sync automáticamente al agregar skills y elimina referencias a rutas inexistentes
- **`README.md`** — sustituido el bullet "Testing especializado y E2E" (que listaba como features skills ya no incluidos) por "Skills worker customizados (extensión)", aclarando que los workers de implementación, testing y utilidades se instalan por separado desde [`agile-sddf-extension`](https://github.com/dariopalminio/agile-sddf-extension) y se declaran en `sddf.config.yaml`

### Fixed

- **⚠️ `IN‑PROGRESS` llevaba un guion no-rompible (U+2011) en lugar del ASCII `-`** — afectaba a los **5 templates centrales** (`epic`, `story`, `project`, `project-intent`, `project-plan`), a los 5 seeds que `sddf-init` copia, y a ~35 `SKILL.md`/agentes: 156 ocurrencias en 48 archivos. Consecuencia: **todo artefacto generado desde un template nacía con U+2011**, invisible para el control WIP=1 y para cualquier comparación de `substatus: IN-PROGRESS` en ASCII (`project-begin`, `project-flow`, `project-discovery`). La contradicción se veía dentro de un mismo skill: `docs-wiki-builder` normalizaba a ASCII en una línea y conservaba U+2011 en la siguiente. Defecto preexistente, diagnosticado en `EPIC-17/plan-03-clean.md` y nunca aplicado; se cierra aquí porque esta versión reescribió el contrato de frontmatter que lo propagaba. **Upgrade:** re-ejecutar `sddf-init` no sobrescribe los templates ya centralizados — hay que corregir a mano `substatus:` en `$SPECS_BASE/specs/templates/*.md` y en los artefactos generados antes de esta versión
- **`epic-creation` ofrecía subestados inexistentes** — la tabla del Paso 3 preguntaba `¿Subestado? (IN-PROGRESS / REVIEW / READY)`, pero el conjunto canónico de `state-machine.md` es `TODO | IN-PROGRESS | DONE | BLOCKED`; `REVIEW` y `READY` no existen (es el origen de los 62 `substatus: READY` del corpus histórico). El valor por defecto pasa de `IN-PROGRESS` a **`TODO`**: una épica recién creada no debe quedar activa sin pasar por el límite WIP=1
- **`epic-generate-all-stories` generaba historias en `READY-FOR-IMPLEMENT`** — mientras `epic-generate-stories` usaba `SPECIFY` para el mismo artefacto. La variante batch nacía saltándose los gates SPECIFY y PLAN que la máquina de estados declara secuenciales, de modo que `story-implement` habría aceptado esas historias sin `design.md` ni `tasks.md`. Unificado a `status: SPECIFY` en ambos
- **`type: release` sobrevivía en 6 planes de `EPIC-16`** — la verificación de la migración solo barrió los `epic.md`. Corregidos a `type: plan`, coherente con los otros 25 planes del repo y con el conjunto `project | epic | story | wiki` que declara `header-aggregation`
- **`README.md` documentaba la estructura anterior** — el árbol de `docs/specs/` seguía mostrando `projects/`, `releases/`, `stories/` y `requirement-spec.md` en la misma versión cuyo *breaking change* es ese renombre, contradiciendo a `ADR-0004` y al propio README diez líneas más arriba. Actualizado a `01-projects/` / `02-epics/` / `03-stories/`, con `kind` añadido a la lista de campos de frontmatter y el ciclo de vida corregido (`PLANNING` no es un estado canónico; el de historia es `PLAN`)
- **`parent` sin resolver en 6 historias** — `STORY-053`, `073`, `074`, `075`, `076` y `077` conservaban el placeholder del template (`<nombre-del-release-padre>`, `~`), que el barrido `release → épica` no tocó por estar dentro de un marcador. Poblados con el directorio de su épica (`EPIC-10-*`, `EPIC-13-*`) o `null` cuando ninguna épica las reclama. Además, ambos generadores L2 escribían `parent: <EPIC-NN>` (ID desnudo) mientras `story-template.md` y `header-aggregation` definen `parent` como el **nombre del directorio**; alineados a `EPIC-NNN-<slug>`
- **`docs/decisions/README.md`** — la nota sobre los tres niveles de registro de decisiones apuntaba a `docs/specs/stories/STORY-NNN/design.md`, ruta inexistente desde la reestructura; contradecía a la regla 16 de la constitución, que sí quedó correcta
- **Contratos divergentes entre `epic-template.md` central y su seed** — el central listaba `- [ ] STORY-[INDEX] - **Nombre:**` y el seed no, pese a que `sddf-init` copia seed → central: un proyecto nuevo recibía un contrato distinto del que este repo usaba, y `STORY-[INDEX]` no es un ID válido para el parser de `epic-generate-stories` (que contempla "con ID" y "sin ID", no un placeholder literal). Alineados a la forma sin ID, coherente con la asignación *lazy* que documenta `epic-creation`
- **`epic-creation` hardcodeaba las claves de frontmatter que el gate deriva** — enumeraba la lista tres líneas después de declarar "nunca hardcodear"; si el template ganaba una clave obligatoria, el gate la exigía y el productor no la escribía. Ahora deriva las claves del template menos la allowlist de opcionales (`alwaysApply`, `parent`, `related`), la misma regla del Paso 3b de `epic-format-validation`
- **`## Backlog de Features` → `## Backlog de Historias`** — último residuo del barrido `FEAT- → STORY-`: la sección listaba ítems `STORY-NNN` bajo un encabezado que decía "Features". Migrada en los dos `project-plan-template.md` (seed y central) y en el `project-plan.md` vivo. Ningún skill la parsea por nombre
- **Defectos introducidos por el barrido `release → épica`** — el reemplazo masivo tradujo texto que debía permanecer en ASCII o describir el pasado: (a) el **valor de frontmatter** `type: project | épica | story` en `organization-of-artifacts`, `skill-structural-pattern` y `artifact-directory-migration` — el más grave, porque son plantillas que un agente copia literalmente al generar YAML; corregido a `project | epic | story`; (b) un directorio inexistente `épicas/` (con tilde) en 9 puntos de `organization-of-artifacts` y `root-folder-practices`; (c) `artifact-directory-migration.md` documentaba una migración *pasada* y el barrido reescribió los nombres **de origen** (`release-01-nombre.md` → `épica-01-nombre.md`), archivos que nunca existieron con ese nombre — restaurada la columna "ruta anterior" a lo realmente existente; (d) slugs con tilde (`EPIC-001-nombre-épica`), que por constitución son kebab-case ASCII; (e) el placeholder de argumento `{épica}` de `epic-generate-stories` → `{epic}`
- **`sddf-commands-pipeline.md`** — declaraba que el input de `epic-generate-stories` era `épica-*.md` y su output `stories/story-[ID]-[Nombre].md`; ambos obsoletos desde la migración a directorios por workitem. Corregidos a `epic.md` y `03-stories/FEAT-[NNN]-[nombre]/story.md`
- **`organization-of-artifacts.md`** — el ejemplo de rutas listaba `docs\specs\projects\PROJ-01-nombre-project\release.md`, un `release.md` dentro del directorio de proyecto que nunca tuvo sentido; corregido a `project.md`
- **17 guías restauradas en `docs/guides/`** — `branching-strategy-sddf-git-flow` se borró en `cb2e3e7` (2026-08-05) y las otras 16 en `63fb587` (2026-08-26) durante el aplanamiento de `docs/knowledge/`; el contenido único de `best-practices-for-skills.md` (modelo de delegación, patrón `.tmp/<skill>/` y contrato de invocación de agentes locales del ADR-0002) no había sobrevivido en ningún otro documento pese a seguir siendo citado como normativo por `CLAUDE.md`, `constitution.md` (principio #6), ADR-0002, ADR-0003 y tres SKILL.md. Recuperadas verbatim desde el historial de `main` (`63fb587^` y `cb2e3e7^`), verificadas hash a hash

### Removed

- **Skills worker movidos a repositorio de extensión** — `test-react-testing-library`, `test-cypress-cucumber`, `test-playwright-cucumber`, `code-frontend-library-react` y `changelog-generator` ya no se publican desde este paquete; los workers customizados por stack ahora viven en [`agile-sddf-extension`](https://github.com/dariopalminio/agile-sddf-extension)
- **`skill-master` y `skill-test-evals`** — retirados del paquete; la fábrica de skills y el generador de evals dejan de distribuirse desde este repositorio
- **`docs/how-to/`** — los dos how-to de Docker dev container se consolidaron en `docs/runbooks/`, que pasa a agrupar procedimientos operativos y guías paso a paso

---

## [1.13.0] — 2026-06-14 — Remediating and Improvement (EPIC-17)

### Added

- **`docs/knowledge/guides/state-machine.md`** — documento canónico de la máquina de estados SDDF con diagramas Mermaid para los 3 niveles (story, project, release), tabla de transiciones por skill y sección de inconsistencias conocidas; referenciado desde `specs_and_workflows.md` y `docs/index.md` (plan-09)
- **`ADR-0002`** — registro de decisión de arquitectura que formaliza el contrato de invocación de agentes locales de skill: bloque de mecanismo de 4 pasos insertado en los 3 SKILL.md afectados (`story-code-review`, `security-audit`, `story-implement`); propagado también a `best-practices-for-skills.md` (plan-07, plan-15)

### Changed

- **Descriptions de skills recortadas** — 47 descriptions normalizadas al patrón "cuándo invocarme" (qué + cuándo + triggers, ≤500 chars/skill); total reducido de 22.017 a ≤12.000 chars en el system prompt (plan-01)
- **`skill-preflight` — párrafo centralizado** — 29 SKILL.md normalizados al bloque canónico de 3 líneas vía `scripts/normalize-preflight-paso0.js`; detalles del protocolo quedan como fuente única en `skill-preflight/SKILL.md` (plan-12)
- **Frontmatter YAML de skills estandarizado** — zoo de 24 campos distintos reducido al estándar declarado en `skill-master`; eliminados campos muertos (`inputs`, `outputs`, `invocable`, `department`, etc.) no procesados por Claude Code (plan-05)
- **Templates compartidos centralizados** — 5 templates compartidos migrados a `$SPECS_BASE/specs/templates/` completando FEAT-055; 13 SKILL.md actualizados con lógica de resolución central → seed del dueño → error; `sddf-init` copia los templates en Paso 2b; `skill-preflight` verifica templates centrales (plan-06)
- **Soporte multi-cliente declarado alineado con el real** — `README.md` y `CLAUDE.md` consistentes con 3 plataformas soportadas (Claude Code, OpenCode, GitHub Copilot) + accesorios; `gem/` y `rovo/` documentados con `README.md` propio como utilidades accesorias, no runtime del framework (plan-08)
- **Resiliencia de entrevistas multivuelta** — Protocolo de Resiliencia de 4 niveles agregado a `project-pm.agent.md`; excepción de subagente interactivo documentada en `harness-engineering.md`; instrucción de resiliencia propagada a los 3 skills invocadores (`project-begin`, `project-discovery`, `project-flow`) (plan-10)
- **Skills agnósticos al CLI** — 13 referencias a `.claude/` eliminadas de `story-implement/SKILL.md` reemplazadas por rutas relativas agnósticas al LLM/CLI (plan-16)
- **`story-plan`** — estado `PLANNING` corregido a `PLAN` (plan-09)
- **`header-aggregation`** — substatus ampliado con `DONE` y `BLOCKED` (plan-09)
- **Esquema de evals unificado** — 5 archivos `evals.json` legacy (Schema 1: `skill_name` + `evals[]`) migrados a Schema 2 canónico (TC-NNN: `skill` + `version` + `cases[]`); total: 10 evals.json en esquema uniforme (plan-14)
- **Cobertura de evals ampliada** — 14 nuevos `evals/evals.json` creados para skills críticos del pipeline sin cobertura; cobertura aumentada de 10 a 24 skills (del 21% al ~51%) (plan-17)

### Fixed

- **`CLAUDE.md`** — información falsa sobre estructura del repo corregida para reflejar el estado real del filesystem; añadida regla explícita en `constitution.md`: "CLAUDE.md solo describe estructura verificable con el filesystem" (plan-02)
- **`story-code-review`** — inconsistencia entre description (prometía 4 subagentes con nombres ‹Inspector de Código, Guardián de Requisitos›) y body (lanzaba 3 subagentes con otros nombres) resuelta; un único modelo mental coherente en todo el artefacto (plan-04)
- **Instalador npm** — eliminado prompt por stdin en `postinstall` (anti-patrón); lógica de skip-if-exists reemplazada por diff de versión con flag `--force` para que upgrades propaguen skills ya instalados (plan-11)

### Removed

- **Assets muertos y legacy** — `constitution-template.md` duplicada junto a `project-constitution-template.md` usada; `skills-lock.json` con entradas de skills inexistentes; comandos `pnpm` de proyecto externo en `sddf.config.yaml` raíz; guion no-ASCII (U+2011) en `docs/index.md`; `story-improve/agents/` vacío (plan-03, plan-07)
- **Directorios `gem/` y `rovo/`** — 11 archivos de prompts legacy divergentes eliminados; referencias quitadas de `README.md` y `CLAUDE.md` (plan-13)

---

## [1.12.0] — 2026-06-07 — Safe Enhancement & Fortify Skills (EPIC-16)

### Added

- **`story-plan`** — genera `testcases.md` por defecto invocando `story-testcases`; acepta parámetros para generar solo `tasks.md`, solo `testcases.md`, o ambos (default); mantiene compatibilidad con flujos existentes que no usan testcases
- **Checklist de progreso en `testcases.md`** — nueva sección `## Test Cases Progress for {story_id}` con checkboxes `[ ]` / `[x]` / `[!]` por cada caso de prueba; `story-implement` actualiza los checkboxes automáticamente tras ejecutar las pruebas (mapping: unit→UT, component→CT, integration→IT, e2e→E2E, etc.); actualización silenciosa si `testcases.md` no existe o no tiene la sección
- **Selección de directorio de instalación de skills** — `scripts/install.js` y `scripts/cli.js` presentan un prompt de selección para elegir el directorio destino: `.agents`, `.claude` o `.github`; `postinstall.js` sin cambios para preservar compatibilidad con instalaciones globales/locales sin interacción
- **READMEs en `skill-master` y `skill-test-evals`** — documentación de uso, flags soportados y ejemplos de integración

### Changed

- **`story-verify`** — lee `sddf.config.yaml` para determinar el `delivery-model` (`batch` | `continuous`) y los comandos de ejecución de pruebas configurados en la sección `verify`; si `delivery-model: batch` ejecuta `e2e-regression` si está marcado como requerido; si `delivery-model: continuous` ejecuta `e2e-sanity`; solo deduce pruebas automáticamente si no encuentra configuración en `sddf.config.yaml`
- **`story-code-review`** — extendido con análisis de `testcases.md` y del reporte `implement-report.md` (opcional) generado por `story-implement`; los resultados de tests y cobertura quedan reflejados en `code-review-report.md`
- **`story-specify`** — renombrado desde `story-refine`; integra invocación a `story-improve` como parte del ciclo de especificación y refinamiento; descripción y triggers actualizados para reflejar el nuevo enfoque

### Added

- **`.github/workflows/docker-security.yml`** — workflow de CI que construye `Dockerfile.dev` y escanea la imagen con Trivy en cada push/PR que modifique archivos Docker; falla en hallazgos CRITICAL o HIGH sin parche disponible (SEC-076)
- **`sddf.config.yaml`** en raíz del proyecto — configuración operacional del framework (comandos de test por tipo, mapeo de skills `test_generators` y `code_generator`); movida desde `docs/policies/sddf-config.yaml` para ser agnóstica al CLI de IA (`.claude/` es propiedad de Anthropic; `.agents/` podría usarse en el futuro); ahora incluida en el array `files` de `package.json` para distribución npm
- **`sddf.config.yaml.example`** en `sddf-init/assets/` — configuración de ejemplo para proyectos de librería UI React + TypeScript; preconfigura `test-component-react-testing-library` como generador de tests de componente, `test-e2e-playwright-cucumber` como generador E2E e `impl-frontend-library-react-component` como code generator
- **EPIC-15 — Skills de Testing Especializado y E2E Capability** — release creado con 4 features: FEAT-084 (`impl-frontend-library-react-component`), FEAT-085 (`test-component-react-testing-library`), FEAT-086 (`test-e2e-cypress-cucumber`), FEAT-087 (`test-e2e-playwright-cucumber`); skills registrados en `package.json` files array

### Changed

- **`skill-test-evals`** — skill unificado que absorbe la funcionalidad de `skill-verify`; ahora soporta tres modos: `generate` (crea evals.json + skeleton SKILL.md), `evals` (1 run → informe pass/fail) y `benchmark` (N runs × caso → métricas estadísticas mean ± stddev); el modo se detecta automáticamente del primer argumento; soporte para `--runs N`, `--report`, `--from-skill`, `--auto`/`--manual`; versión `2.0.0`
- **`sddf-init`** — eliminado Paso "Generar openspec/config.yaml": OpenSpec tiene su propio skill de inicialización (`openspec-init-config`) y su configuración no debe delegarse a `sddf-init` (separación de responsabilidades); se eliminó también el template huérfano `assets/config.yaml.template`; añadido nuevo Paso 3 "Generar sddf.config.yaml" que crea el archivo de configuración operacional del framework desde `assets/sddf.config.yaml.template`
- **`Dockerfile.dev`** — imagen base pineada por digest SHA-256 (`debian:bookworm-slim@sha256:0104b334...`) para builds reproducibles y detectables (SEC-076); eliminado `curl` innecesario para reducir superficie de ataque; añadido usuario no-root `appuser` (UID/GID 1001 configurables vía `ARG`) con instrucción `USER appuser` antes de `CMD` (SEC-052); `docker-compose.dev.yml` actualizado con `user: "${UID:-1001}:${GID:-1001}"` para alinear UID del contenedor con el del host

### Security

- **SEC-056 (Unicode ASCII smuggling)** — añadida función `sanitize_for_llm()` en `skill-creator/scripts/utils.py`; aplica normalización NFKC y filtra caracteres zero-width (ZWSP, ZWNJ, ZWJ, BOM, soft-hyphen) y el bloque Unicode Tag (U+E0000–U+E007F) antes de enviar texto al LLM; aplicada sobre `query` en `run_eval.py` y sobre `skill_content` en `improve_description.py`

### Removed

- **Skill `skill-verify`** — eliminado; su funcionalidad (modos verify y benchmark) fue absorbida íntegramente por `skill-test-evals` v2.0.0; todos los skills y referencias actualizadas

---

## [1.10.0] — 2026-05-31 — Skills Factory (EPIC-14 + EPIC-13)

### Added

- New skills: story-testcases, skills-master, skill-test-evals
- **Skill `/story-improve`** (FEAT-077) — aplica automáticamente las recomendaciones del reporte FINVEST sobre `story.md`; lee `finvest-evaluation-report.md` del directorio de la historia, extrae scores y recomendaciones por dimensión, y aplica mínimo 1 mejora concreta por cada dimensión con score ≤ 3; gate de decisión: si `decision: APROBADA` informa y termina sin modificar ningún archivo; carga contexto de historias hermanas condicionalmente (solo si dimensión I ≤ 3) para evitar duplicar cobertura; crea `story.md.bak` antes de cualquier modificación (idempotente: sobreescribe si ya existe); genera `story-improvement-log.md` con trazabilidad de recomendación aplicada y cambio realizado por dimensión; incluido en `package.json` files para distribución npm

### Changed
- story-implement: add TDD support and skill complementaries.
- integrar-config-sddf-init: moved sddf.config.yaml template from docs/policies to skill assets and updated sddf-init to generate it
- **`story-evaluation`** — genera `finvest-evaluation-report.md` en disco además de mostrar el reporte en conversación; el archivo incluye frontmatter YAML con `story-id`, `finvest-score`, `decision` y `evaluated`; si el input fue ID o ruta de archivo, el reporte se persiste en el directorio de la historia; sobreescribe evaluaciones anteriores (la más reciente siempre reemplaza); la actualización del frontmatter de `story.md` a `SPECIFY/DONE` solo ocurre cuando `decision: APROBADA`

### Fixed

- **`story-evaluation`** — corregido bug de derivación de IDs idéntico al de `story-creation`: la búsqueda de IDs existentes fallaba silenciosamente cuando el directorio `specs/stories/` estaba vacío o el patrón glob no coincidía, resultando en IDs duplicados o mal formados
- **`release-generate-all-stories`** — corregido bug de derivación de IDs (misma causa raíz que `story-creation`) y eliminado caso donde INVEST se omitía sin justificación en la evaluación de historias generadas en lote
- **`release-generate-stories`** — corregido bug de derivación de IDs (misma causa raíz que `story-creation`) y eliminado caso donde INVEST se omitía sin justificación en la evaluación de historias individuales
- **`release-creation`** y **`story-creation`** — corregida asignación incorrecta de IDs cuando la búsqueda de IDs existentes fallaba silenciosamente; la falla silenciosa provocaba que los IDs se generaran desde 0 en lugar de continuar la secuencia existente
- Eliminada historia `FEAT-000` usada solo para pruebas del pipeline

### Added

- **Skill `/story-acceptance`** (FEAT-072, EPIC-13) — quality gate de validación humana final antes de INTEGRATION; guía al validador a través de los criterios de aceptación Gherkin de `story.md` y los criterios DoD ACCEPTANCE uno a uno; recopila resultado `PASS / FAIL / BLOCKED` con observaciones obligatorias para los no aprobados; genera `acceptance-report.md` con trazabilidad completa (ID, texto, resultado, observación, timestamp) y resumen ejecutivo; actualiza `story.md` a `ACCEPTANCE/DONE` si todos APPROVED o a `READY-FOR-IMPLEMENT/DONE` si hay rechazados; soporta sesiones interrumpibles y reanudables (`session-status: partial`), flag `--restart` y flag `--dry-run`; lee la sección ACCEPTANCE del DoD en runtime (dinámica) y usa solo criterios Gherkin si el DoD no tiene esa sección

- **Skill `/story-verify`** (FEAT-071, EPIC-13) — quality gate de verificación automática post-`story-code-review`; lanza el subagente QA Engineer que detecta el framework de testing del proyecto (Jest, pytest, Mocha, etc.) y ejecuta las suites; genera `verify-report.md` con resultado por suite, cobertura y estado final `VERIFY-PASSED / VERIFY-FAILED`; transiciona `story.md` a `VERIFY/DONE` si pasan o a `IMPLEMENT/IN-PROGRESS` si fallan; incluye ejemplos de proyectos Jest y pytest y evals de detección de modo

- **Skill `/security-audit`** (EPIC-13) — auditoría de seguridad condicional y automatizada; lanza en paralelo tres subagentes especializados: Context Detector (identifica el stack y la superficie de ataque), Checklist Evaluator (evalúa el proyecto contra `security-checklist.md` con más de 100 controles por categoría: auth, input validation, secrets, dependencies, cryptography, etc.) y Report Generator (consolida hallazgos con severidades `CRITICAL / HIGH / MEDIUM / LOW / INFO`); el skill es condicional: si no detecta superficie de riesgo omite la auditoría sin error; incluye evals de detección y ejemplos de proyectos JWT y vacíos

- **Skill `/story-code-review`** (FEAT-064, FEAT-065) — ejecuta una revisión multi-agente del código implementado en una historia SDD; lanza en paralelo tres subagentes especializados: Inspector de Código (convenciones, complejidad, seguridad), Guardián de Requisitos (cobertura de ACs) e Inspector de Integración (contratos de interfaz); consolida hallazgos en `code-review-report.md` con severidades `HIGH / MEDIUM / LOW / INFO`; cuando no hay hallazgos HIGH ni MEDIUM establece `review-status: approved` y transiciona `story.md` a `READY-FOR-VERIFY/DONE`; cuando detecta bloqueantes genera `fix-directives.md` con instrucciones concretas por archivo y retrocede `story.md` a `IMPLEMENT/IN-PROGRESS`; actúa como quality gate post-`story-implement` en el pipeline SDD

### Changed

- **`story-code-review`** (EPIC-13) — integra DoD CODE-REVIEW como quality gate; verifica los criterios de la sección `CODE-REVIEW` de `dod-story.md` antes de aprobar la revisión; el reporte `code-review-report.md` incluye sección de cumplimiento DoD; la transición a `READY-FOR-VERIFY/DONE` solo ocurre si se cumplen tanto los criterios de revisión de código como los del DoD
- **`story-implement`** (EPIC-13, FEAT-067) — integra DoD IMPLEMENT como quality gate; verifica los criterios de la sección `IMPLEMENT` de `dod-story.md` como paso previo a transicionar a `READY-FOR-CODE-REVIEW/DONE`; soporte para continuar implementaciones parciales: detecta tareas ya completadas en `tasks.md` (`[x]`) y procesa solo las pendientes (`[ ]`); integra automáticamente las correcciones de `fix-directives.md` si existe
- **`story-analyze`** (EPIC-13) — integra DoD PLAN como quality gate; verifica los criterios de la sección `PLAN` de `dod-story.md` (cobertura de ACs, trazabilidad en `design.md`, tareas atómicas ordenadas) como paso previo a transicionar a `READY-FOR-IMPLEMENT/DONE`
- **`dod-story.md`** (EPIC-13) — añadida sección `ACCEPTANCE` con criterios de aceptación funcional (escenarios Gherkin ejecutados manualmente, criterios no funcionales validados, valor de negocio confirmado, sin defectos bloqueantes) y criterios de documentación y trazabilidad (`acceptance-report.md` generado, confirmación explícita del validador humano); criterios de despliegue actualizados con validación npm (`npm pack --dry-run`, instalación limpia) y criterios de skills (uso de `skill-master`, inclusión en `files` de `package.json`); refactorizado junto con `constitution.md` para mejorar claridad y separación de responsabilidades por fase del pipeline
- **Máquina de estados del ciclo de vida de historias SDD** (EPIC-13) — extendida con los estados finales del pipeline: `→ READY-FOR-VERIFY/DONE → VERIFY/IN-PROGRESS → VERIFY/DONE → ACCEPTANCE/IN-PROGRESS → ACCEPTANCE/DONE → COMPLETED/DONE`; `story-verify` gestiona la transición `VERIFY`; `story-acceptance` gestiona la transición `ACCEPTANCE`; al ser rechazada en `ACCEPTANCE`, la historia regresa a `READY-FOR-IMPLEMENT/DONE` para corrección
- Renombrado `DOING` → `IN-PROGRESS` en el campo `substatus` de todos los artefactos de spec para alinear con la nomenclatura canónica de la máquina de estados
- Renombrado template `story-gherkin-template` → `story-template` como nombre canónico compartido
- **Restructura de `$SPECS_BASE/specs/`** — migrado a la convención workitem-per-directory: cada proyecto, release e historia ocupa su propio directorio con un archivo canónico (`project.md`, `release.md`, `story.md`); `project/` (flat) → `projects/PROJ-01-agile-sddf/`; 10 releases flat → `EPIC-NNN-nombre/release.md`; 42 stories flat → `FEAT-NNN-nombre/story.md`; wikilinks y referencias `parent:` actualizados

---

## [1.9.4] — 2026-05-01 — Docs & Wiki Builders + Planning Pipeline (Release 09)

### Added

- **Skill `/story-design`** — genera `design.md` a partir de `story.md`, modelando el sistema antes de codificar; implementa 12 principios de diseño explícitos (P1-P12: alternativas consideradas, trazabilidad AC-N, reutilización, vocabulario de dominio, uniformidad, diseño para el cambio, degradación gradual, diseño ≠ programación, autoevaluación estructural, revisión conceptual, cohesión/acoplamiento, KISS/YAGNI); fallback chain de 3 niveles para template y resolución de historia por ID; extracción de contexto técnico del proyecto; checklist de principios (Paso 6); mecanismo de Change Requests (Paso 7); template de fallback interno
- **Template `story-design-template.md`** — template canónico del skill `/story-design`; tabla de Componentes Afectados con columna AC, tabla de Interfaces, sección de Puntos de Variación, sección "Decisiones de complejidad justificada" (P12) y sección Registro de Cambios (CR)
- **Políticas del proyecto** — skill `/project-policies-generation` genera `docs/policies/constitution.md` y `docs/policies/dod-story.md` desde templates
- **Skill `/sddf-init`** (FEAT-054) — inicializa el entorno SDDF en un proyecto nuevo: crea los directorios `specs/projects/`, `specs/releases/` y `specs/stories/` bajo `SDDF_ROOT`, genera `.env.template` documentando `SDDF_ROOT`; idempotente; aborta con `[ERROR]` si `SDDF_ROOT` no existe; distingue `[CREADO]` vs `[YA EXISTÍA]`
- **Skill `/skill-preflight`** — protocolo centralizado de verificación de entorno; verifica `SDDF_ROOT`, subdirectorios de specs, templates requeridos; produce informe `[OK] / [WARNING] / [ERROR]`; todos los skills migrados para invocarlo en Paso 0
- **Variable de entorno `SDDF_ROOT`** (FEAT-049) — todos los skills del pipeline leen `SDDF_ROOT` para determinar `SPECS_BASE`; fallback `docs` si no definida
- **Skill `/story-tasking`** (FEAT-058) — genera `tasks.md` a partir de `story.md` y `design.md`; descompone el diseño en tareas atómicas trazables a AC; modo manual e invocable por orquestador
- **Skill `/story-analyze`** (FEAT-059) — audita coherencia entre `story.md`, `design.md` y `tasks.md`; detecta 4 tipos de inconsistencias (TIPO A-D); genera `analyze.md` con tabla de cobertura por AC
- **Skill `/story-plan`** (FEAT-060) — orquestador del pipeline de planning: `story-design → story-tasking → story-analyze`; flag `--skip-analyze`; tabla de estado por paso
- **Skill `/story-implement`** (FEAT-061) — implementa una historia SDD tarea por tarea siguiendo TDD; genera test fallido → código mínimo; actualiza `tasks.md` en tiempo real; genera `implement-report.md`; precondición de estado `READY-FOR-IMPLEMENT/DONE` requerida
- **Skill `/changelog-generator`** — genera release notes y changelogs profesionales; soporta Keep a Changelog, release notes amigables y técnicas; categoriza por tipo de cambio (feat, fix, security, etc.)
- **Máquina de estados del ciclo de vida de historias SDD** (FEAT-062) — define formalmente los estados válidos y transiciones: `BACKLOG/TODO → SPECIFY/IN‑PROGRESS → READY-FOR-PLAN/DONE → PLAN/IN‑PROGRESS → READY-FOR-IMPLEMENT/DONE → IMPLEMENT/IN‑PROGRESS → READY-FOR-CODE-REVIEW/DONE`

- **Skill `/docs-wiki-builder`** (FEAT-044) — reorganiza `docs/` como wiki navegable con índice central `docs/index.md` y wikilinks internos `[[slug]]`; patrón LLM Wiki (Karpathy); soporta `--update` y `--dry-run`
- **Skill `/header-aggregation`** (FEAT-040) — agrega tabla de contenido a documentos Markdown existentes
- **Skill `/readme-builder`** (FEAT-042) — genera `README.md` completo desde artefactos SDDF; descubrimiento de contenido en 3 tiers
- **Skill `/skill-master`** (FEAT-048) — ciclo iterativo de creación y mejora de skills; scripts Python y agentes `analyzer`, `comparator`, `grader`; viewer HTML de benchmarking
- **Wiki guides** — `docs/wiki/guides/` con buenas prácticas, estrategia de branching SDDF Git Flow y modelo Flight Levels
- **Runbook despliegue a npm** — `docs/runbooks/deployment-to-npm.md`

### Changed

- **`story-refine`** — añade gestión de ciclo de vida de estados: establece `status: SPECIFY / substatus: IN‑PROGRESS` al iniciar o retomar una historia y `status: READY-FOR-PLAN / substatus: DONE` al aprobar FINVEST; reemplaza los valores `IN-PROGRESS`/`DONE` por los estados canónicos de la máquina de estados; añade sección "Modos de Ejecución" (manual y retomar backlog)
- **`story-plan`** — añade transición `status: PLANNING / substatus: IN‑PROGRESS` al inicio del pipeline (incondicional, permite re-ejecución sobre cualquier estado previo); resumen final reporta si el estado fue actualizado correctamente; añade tabla de ciclo de vida de estados
- **`story-analyze`** — añade actualización de frontmatter a `status: READY-FOR-IMPLEMENT / substatus: DONE` al finalizar sin ERROREs; si hay inconsistencias ERROR-level el estado permanece en `PLAN/IN‑PROGRESS`; aplica tanto en modo manual como en modo Agent; confirmación final refleja el estado resultante
- **`story-implement`** — añade precondición de estado (`READY-FOR-IMPLEMENT/DONE` requerido); error descriptivo con estado actual si no se cumple; actualización a `IMPLEMENT/IN‑PROGRESS` antes de la primera tarea; actualización a `READY-FOR-CODE-REVIEW/DONE` y checklist del release al finalizar
- **`story-evaluation`** — añade sección "Modos de Ejecución" (manual y Agent), documentando qué retorna en cada modo para que el orquestador actualice el estado de `story.md`

- **Restructura de `$SPECS_BASE/specs/`** — migrado a la convención workitem-per-directory: cada proyecto, release e historia ocupa su propio directorio con un archivo canónico (`project.md`, `release.md`, `story.md`); wikilinks y referencias `parent:` actualizados
- **`substatus` en lugar de `Estado`** — reemplazado el campo `**Estado:**` por `substatus` en todos los skills y agentes del pipeline; afecta 17 archivos; incluye actualización del template `release-spec-template.md`
- **Assets empaquetados por skill** (FEAT-048) — renombradas todas las carpetas `templates/` dentro de los skills a `assets/`; actualizadas todas las referencias en SKILL.md, agentes y documentación
- **Skills multicliente con rutas relativas** (FEAT-047) — los skills del pipeline actualizados para usar rutas relativas a su directorio base; eliminada dependencia de paths absolutos

---

## [1.5.6] — 2026-04-25

### Fixed

- `package.json` — corrección de campos de metadata del paquete npm

---

## [1.5.5] — 2026-04-25

### Changed

- Eliminada integración por comandos `opsx:*` en favor de invocación por skills
- Añadida entrada en `.gitignore` para excluir archivos generados de `openspec/`

---

## [1.5.4] — 2026-04-25 — npm Package & Local Install

### Added

- **Publicación como paquete npm** (FEAT-039) — `package.json` con metadata completa; `npm install -g agile-sddf` instala el framework globalmente con script `postinstall` que copia skills y agentes a `~/.claude/`
- **Instalación local** (FEAT-041) — `npm install agile-sddf` copia skills y agentes a `./.claude/` del proyecto actual sin afectar la instalación global; `scripts/postinstall.js` detecta automáticamente el tipo de instalación (global vs local)
- **Assets empaquetados por skill** — cada directorio de skill incluye su propio subdirectorio `assets/` para portabilidad multi-cliente; los templates y recursos se copian junto con el skill en la instalación

### Fixed

- `scripts/postinstall.js` — incluido el directorio de agentes en el paso de copia (resuelto en 3 iteraciones de fix)

---

## [1.4.0] — 2026-04-23 — Release & Story Generator + OpenSpec Utilities

### Added

- **Skill `/release-generate-stories`** (FEAT-029) — genera archivos `story-[ID]-[nombre-kebab].md` en `$SPECS_BASE/specs/stories/` a partir de las features de un archivo de release; acepta nombre corto, nombre con extensión o ruta relativa como input; solicita confirmación antes de sobreescribir historias existentes
- **Skill `/release-generate-all-stories`** (FEAT-035) — procesa en modo batch todos los archivos `.md` de `$SPECS_BASE/specs/releases/` en orden alfabético; detecta conflictos anticipadamente con confirmación global única (sobreescribir todo / saltar todos / decidir uno por uno); muestra resumen consolidado con contadores al finalizar
- **Skill `/openspec-init-config`** (FEAT-036) — carga el contexto del proyecto en `openspec/config.yaml` leyendo exhaustivamente `README.md`, `CLAUDE.md` y `AGENTS.md`; actualiza únicamente el campo `context:` preservando `schema:` y `rules:`; ejecutado sobre el propio proyecto SDDF para inicializar el contexto de OpenSpec
- **Skill `/openspec-generate-baseline`** (FEAT-037) — genera una línea base de especificaciones OpenSpec mediante ingeniería inversa del código fuente (`src/`, `README.md`, `AGENTS.md`); invoca `/opsx:propose baseline` con instrucción de reverse engineering y archiva el change directamente sin fase de apply; detecta conflictos si ya existe un change `baseline` (opción de sobreescribir o usar sufijo de fecha)

### Changed

- **Centralización de skills y agentes** — `.claude/` es ahora la fuente única de verdad para skills y agentes; `.agents/` y `.github/` apuntan via symlinks a `.claude/skills/` y `.claude/agents/`
- **Rovo agents actualizados** — agentes Rovo (`release-creator`, `release-validator`) alineados con las convenciones de naming y estructura actuales del proyecto

### OpenSpec

- Specs archivadas y promovidas a `openspec/specs/`:
  - `release-generate-stories/spec.md` — 7 requisitos
  - `release-generate-all-stories/spec.md` — 5 requisitos
  - `openspec-load-context/spec.md` — 3 requisitos (renombrado a `openspec-init-config`)
  - `openspec-generate-baseline/spec.md` — 4 requisitos

---

## [1.3.3] — 2026-04-18

### Changed
- Clarified automatic rejection rule in `story-evaluation` to explicitly scope `INVE-T` as all INVEST dimensions except `S` (Small)
- Strengthened `story-product-owner` guidance with stricter story-writing checks:
  - Added explicit guardrails for a real, concrete user role in `Como`
  - Added explicit clarity criteria for `Quiero`
  - Expanded refinement guidance to include `DIVIDIR` decisions and separate weak cohesion from pure size issues

### Added
- Archived OpenSpec change `add-skill-story-refine` under `openspec/changes/archive/2026-04-18-add-skill-story-refine/` with full proposal/design/spec/tasks artifacts
- Promoted capability spec to `openspec/specs/story-refine-skill/spec.md`

---

## [1.3.2] — 2026-04-18

### Added
- Skill `/project-flow` as a single entry-point orchestrator for the full ProjectSpecFactory pipeline (`project-begin` → `project-discovery` → `project-planning`) in one interactive session
- Review gates between phases to enforce explicit confirmation and transition each output document from `**substatus**: IN‑PROGRESS` to `**substatus**: DONE`
- Startup state detection logic in `project-flow` to resume from the appropriate phase based on existing outputs in `$SPECS_BASE/specs/projects/`
- Main OpenSpec capability spec for `project-flow-skill` at `openspec/specs/project-flow-skill/spec.md`

---

## [1.3.1] — 2026-04-17

### Changed
- Renamed skill `finvest-evaluation` → `story-finvest-evaluation` for consistency with the `story-` prefix convention used by sibling skills (`story-creation`, `story-split`)
  - Renamed directories in `.claude/skills/`, `.agents/skills/`, `.github/skills/`
  - Updated `name:` and heading in all three copies of `SKILL.md`
  - Updated all references in `story-creation`, `story-split`, `rovo/` agents, and `README.md`

### Added
- **Restricciones de entrada** section in `story-finvest-evaluation/SKILL.md`: el skill ahora ignora adjuntos de imagen (wireframes, screenshots) y evalúa únicamente el texto Markdown de la historia de usuario

---

## [1.3.0] — 2026-04-17 — Reverse Engineering

### Added
- Skill `reverse-engineering` (invocation: `/reverse-engineering`)
- Reverse-engineering agents to follow `reverse-engineer-<rol>` convention:
  - `reverse-engineer-architect.agent.md`
  - `reverse-engineer-business-analyst.agent.md`
  - `reverse-engineer-ux-flow-mapper.agent.md`
  - `reverse-engineer-product-discovery.agent.md`
  - `reverse-engineer-synthesizer.agent.md`

---

## [1.2.1]

### Changed
- Renamed agent files to follow `project-` prefix convention:
  - `architect.agent.md` → `project-architect.agent.md` (`name: project-architect`)
  - `product-manager.agent.md` → `project-pm.agent.md` (`name: project-pm`)
  - `ux-designer.agent.md` → `project-ux.agent.md` (`name: project-ux`)
- Renamed skill directories and commands to follow `project-` prefix convention:
  - `/ps-begin-intention` → `/project-begin-intention`
  - `/ps-discovery` → `/project-discovery`
  - `/ps-planning` → `/project-planning`
- Updated all skill invocations, agent cross-references, specs, and documentation to reflect new names

---

## [1.2.0] — 2026-04-16 — ProjectSpecFactory CLI

### Added
- **ProjectSpecFactory CLI pipeline** — three-skill workflow for project specification:
  - `/ps-begin-intention` — captures project intent and produces `$SPECS_BASE/specs/projects/project-intent.md`
  - `/ps-discovery` — conducts user discovery and produces `$SPECS_BASE/specs/projects/project.md`
  - `/ps-planning` — generates prioritized release backlog and produces `$SPECS_BASE/specs/projects/project-plan.md`
- **Role-based agents** — three specialized agents replacing task-based agents:
  - `architect.agent.md` — technical architect for SPECIFY and Planning phases
  - `product-manager.agent.md` — PM for Begin Intention and Discovery phases
  - `ux-designer.agent.md` — UX Designer supporting Discovery phase
- **Skill templates** — `project-intent-template.md`, `project-template.md`, `project-plan-template.md`
- **Gem prompts** — standalone prompt files for `ps-begin-intention`, `ps-discovery`, `ps-planning`
- **OpenSpec workflow** — `opsx:propose`, `opsx:apply`, `opsx:archive`, `opsx:explore` skills and commands
- **OpenSpec specs** — baseline specifications for all pipeline capabilities
- **Sample output documents** — `project-intent.md`, `requirement-spec.md`, `project-plan.md` for ProjectSpecFactory itself

---

## [1.1.0] — 2026-04-09 — Features-spec-builder

### Added
- **`/story-creation`** — creates a user story in story-gherkin format (Como/Quiero/Para + Gherkin) applying Mike Cohn, 3 C's, and INVEST principles
- **`/story-split`** — splits a large story into smaller independent stories using 8 splitting patterns
- **`/finvest-evaluation`** — evaluates story quality with the FINVEST rubric (Formato + INVEST) on a Likert 1–5 scale; produces per-dimension scores, global score, and Ready / Refine / Reject decision
- **`story-template.md`** — canonical template shared across story skills
- **`output-template.md`** — evaluation output template for finvest-evaluation
- **Examples** — `example-ready.md`, `example-refinar.md`, `example-rechazar.md` for finvest-evaluation
- **Dockerization** — Docker support for local development
- **`CLAUDE.md`** — global project instructions
- **`skills-lock.json`** — skill dependency lock file
