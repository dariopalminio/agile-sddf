---
alwaysApply: false
type: design
id: STORY-217
slug: STORY-217-adr-de-workflow-sin-acceptance-design
title: "Design: ADR de workflow sin ACCEPTANCE"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-217
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-217-adr-de-workflow-sin-acceptance
  - EPIC-033-retirar-estado-acceptance
---

<!-- Referencias -->
[[STORY-217-adr-de-workflow-sin-acceptance]] · [[EPIC-033-retirar-estado-acceptance]] · [[workflows-sin-estados-buffer]] · [[guia-de-revision-review-md]] · [[desglose-por-costo-total-y-tipo-docs]]

## Context

EPIC-033 retira el estado `ACCEPTANCE` y el skill `story-acceptance`. La constitución (§16) exige un ADR para una decisión que afecta a varios skills y restringe a las demás historias. Esta historia registra ese ADR, y STORY-218 a STORY-222 lo aplican. Es `kind: docs` (ADR-0024): sus tareas se verifican con comandos, sin `testcases.md`.

Estado actual verificado en el filesystem (2026-12-08):

- `docs/decisions/` llega a ADR-0024. El siguiente número libre es **ADR-0025**. `package.json` está en `6.2.0`; la épica fija 7.0.0 (BREAKING).
- ADR-0022 (`status: ACCEPTED`, `supersedes: [ADR-0006, ADR-0008]`, `superseded-by: null`) fija el workflow `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → ACCEPTANCE → DELIVER → COMPLETED`, el rework de tres gates hacia `IMPLEMENT/TODO`, el contrato de `fix-directives.md` con tres escritores (tabla por gate), la regla de la ronda (máximo entre `fix-directives.md` e `implement-report.md`) y la ventana de `READY-FOR-IMPLEMENT`, que se abre en 6.0.0 y **termina en 7.0.0**.
- ADR-0021 (§ Consecuencias, línea 207-208) mitiga «una historia puede rebajar su propio listón» con la advertencia del informe y «la decisión humana en `/story-acceptance`»; la línea 104-105 repite la remisión.
- `docs/decisions/README.md`: tabla `| ID | Título | Estado | Fecha |`; un reemplazado se muestra como `SUPERSEDED → [ADR-NNNN](archivo.md)`. Su convención pide además «una nota visible de reemplazo bajo su título», que ADR-0019 tiene y ADR-0006 y ADR-0008 no.
- `docs/index.md:524-527` lista los ADR con la forma `- [[<slug>]] — [<archivo>](decisions/<archivo>) — <título>`; la última es ADR-0024.
- Datos para las cinco decisiones abiertas de la épica:
  1. `skills/skill-preflight/SKILL.md` Verificación 3b avisa de `READY-FOR-IMPLEMENT` y `READY-FOR-DEV` en `changes/*/story.md` y `changes/*/epic.md`, con `(ADR-0022, la ventana termina en 7.0.0)`.
  2. `docs/policies/validation-contract-policy.md` §5 tiene cuatro filas de `story-acceptance` (`final-status: ACCEPTANCE-APPROVED|REJECTED|BLOCKED` y `session-status: partial`). Sus únicos lectores posibles son consumidores de `acceptance-report.md`; tras la épica no queda ninguno (`epic-validate --mode manual` pasa a leer solo `verify-report.md`). De los dos `acceptance-report.md` archivados, STORY-072 usa `final-status` y STORY-186 ya usa `verdict`. El grep de cierre CS-6 sobre `docs` no admite `story-acceptance` en la política.
  3. `/story-delivery` es el único gate que exige confirmación humana por diseño («Automático: no disponible»), y `--force` no omite la confirmación final.
  4. FR-045 (`status: active`) tiene enlaces desde `docs/index.md`, `docs/requirements/index.md` y `docs/requirements/README.md`. El precedente de retiro es `dod-story-checklist.md` (`status: deprecated`, `superseded-by`, `removal`). CS-5 de la épica ya exige `status: deprecated` y la remisión a ADR-0025.
  5. `skills/epic-analyze/SKILL.md:239-249` clasifica una historia fuera del orden de estados como `no-clasificable` → MAD-03 (WARNING, cuenta en el veredicto: > 3 WARNING ⇒ `NEEDS-REFINEMENT`), y trata `READY-FOR-IMPLEMENT` como `lista` + nota de valor legado, que no cuenta.
- `story-implement` (SKILL.md:348) y `story-implement-tasks` (SKILL.md:466) mapean `based-on: acceptance-report.md` a `/story-acceptance`; un valor no reconocido da `[WARN] … origen del rework desconocido` y el rework continúa.

## Goals / Non-Goals

**Goals:**

- Registrar ADR-0025 con todas las secciones de `adr-template.md`, que reemplace a ADR-0022. // satisface: AC-1
- Marcar ADR-0022 como reemplazado cambiando solo `status` y `superseded-by`, y actualizar el índice. // satisface: AC-1, Regla-1
- Fijar en ADR-0025 el workflow sin `ACCEPTANCE`, el rework de dos gates, `fix-directives.md` con dos escritores, la aceptación del PO en el DoD de DELIVER, la mitigación de ADR-0021 y las ventanas de legado. // satisface: AC-2
- Reafirmar el workflow de épica, el rework sin estado propio y la regla de la ronda. // satisface: AC-2, Regla-2
- Cerrar las cinco decisiones abiertas de la épica con la opción elegida y su motivo, y fijar la regla PROPOSED/ACCEPTED si alguna quedara sin resolver. // satisface: AC-3, Regla-3

**Non-Goals:**

- Cambiar skills, scripts, tests, guardrails, plantillas, dominio, requisitos, guías o README (STORY-218 a STORY-222).
- Editar el cuerpo de ADR-0022 o de ADR-0021, o añadir la nota visible de reemplazo bajo el título de ADR-0022 (D-08, CR-001).
- Tocar `CHANGELOG.md` o la versión de `package.json`.

## Componentes afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | ADR de workflow sin ACCEPTANCE | crear | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | AC-1, AC-2, AC-3 |
| C-2 | Frontmatter de ADR-0022 | modificar (`status`, `superseded-by`) | `docs/decisions/ADR-0022-workflows-sin-estados-buffer.md` | AC-1, AC-3, Regla-1 |
| C-3 | Índice de ADRs | modificar (fila nueva y celda `Estado` de ADR-0022) | `docs/decisions/README.md` | AC-1, AC-3 |
| C-4 | Índice wiki | modificar (una línea tras la de ADR-0024) | `docs/index.md` | AC-1 (descubribilidad; mismo patrón que ADR-0021 a ADR-0024) |

P3: se reutilizan `adr-template.md`, la estructura de ADR-0022 (secciones de `## Decisión`) y las dos tablas de índice. No se crea ningún componente de código.

## Interfaces

| Interfaz | Contrato | Satisface |
|---|---|---|
| Frontmatter de ADR-0025 | `type: adr` · `id: ADR-0025` · `slug: workflow-de-historia-sin-acceptance` · `title: "Workflow de historia sin ACCEPTANCE"` · `status: ACCEPTED` (o `PROPOSED`, D-09) · `date: <fecha de implementación, YYYY-MM-DD>` · `supersedes: ADR-0022` · `superseded-by: null` | AC-1, AC-3 |
| Frontmatter de ADR-0022 tras el cambio | Con ADR-0025 `ACCEPTED`: `status: SUPERSEDED` · `superseded-by: ADR-0025`; ningún otro byte cambia (`git diff` muestra 2 líneas `-` y 2 `+`). Con ADR-0025 `PROPOSED`: sin cambios | AC-1, AC-3, Regla-1 |
| Fila nueva en `docs/decisions/README.md` | `\| [ADR-0025](ADR-0025-workflow-de-historia-sin-acceptance.md) \| Workflow de historia sin ACCEPTANCE \| <status> \| <misma fecha que date> \|`, al final de la tabla | AC-1, AC-3 |
| Celda `Estado` de ADR-0022 en el índice | `SUPERSEDED → [ADR-0025](ADR-0025-workflow-de-historia-sin-acceptance.md)`; con ADR-0025 `PROPOSED` sigue `ACCEPTED` | AC-1, AC-3 |
| Línea en `docs/index.md` | `- [[workflow-de-historia-sin-acceptance]] — [ADR-0025-workflow-de-historia-sin-acceptance.md](decisions/ADR-0025-workflow-de-historia-sin-acceptance.md) — Workflow de historia sin ACCEPTANCE`, tras la línea de ADR-0024 | AC-1 |

## Decisions

### D-01 — Número, nombre y `supersedes` // satisface: AC-1

- **Elegida:** `ADR-0025-workflow-de-historia-sin-acceptance.md` (la ruta que fija la historia), `supersedes: ADR-0022` como escalar.
- **Rechazadas:** (a) reemplazar también a ADR-0021, porque solo cambia el punto donde se aplica una de sus mitigaciones y el resto (REVIEW.md, advertencia, regla de fusión) sigue vigente (ver D-05). (b) Un ADR parcial que solo «enmiende» ADR-0022 sin reemplazarlo: la convención no admite enmiendas y dejaría dos ADR vigentes que describen el workflow.

### D-02 — Workflow de historia y de épica // satisface: AC-2, Regla-2

- **Historia:** `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`, más el terminal `CANCELED`.
  - `story-verify` con `APPROVED` deja `VERIFY/DONE` y sugiere `/story-delivery`.
  - `/story-delivery` acepta `VERIFY/DONE` como única precondición de estado, que `--force` omite; rechaza `ACCEPTANCE/DONE` sin cambiar `story.md` y no tiene alias.
- **Épica (reafirmado sin cambios):** `DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED`; la aprobación del PO es `PLAN/DONE` y se escribe a mano.
- **Reglas comunes (reafirmadas):** `status` es la etapa y `substatus` el progreso (NFR-006); `TODO` es «pendiente de iniciar» en cualquier estado activo; no hay WIP de cola; los conjuntos cerrados de `status` y `substatus` solo pierden valores (este ADR retira `ACCEPTANCE` y no añade ninguno).
- **Rechazadas:** (a) conservar `ACCEPTANCE` como etapa opcional configurable: mantiene el skill, el DoD y las ramas que la épica retira. (b) Un substatus de aceptación dentro de `DELIVER`: abre el conjunto cerrado de substatus y mezcla etapa y progreso. (c) Un alias `ACCEPTANCE/DONE` en `/story-delivery`: fuera de alcance en la épica, y prolongaría el valor sin ventana.

### D-03 — Rework de dos gates y `fix-directives.md` con dos escritores // satisface: AC-2, Regla-2

- `story-code-review` y `story-verify` con `NEEDS-CHANGES` escriben `IMPLEMENT/TODO` y `fix-directives.md`. **No existe estado ni substatus de rework**; la única señal es la presencia de `fix-directives.md` (reafirma ADR-0008 vía ADR-0022).
- El ADR reescribe la tabla del contrato con dos filas, idénticas a las de ADR-0022:

| Gate | `based-on` | Filas que entran | `Dimensión` | `Archivo:Línea` | `Severidad` | Lista blanca |
|---|---|---|---|---|---|---|
| `story-code-review` | `code-review-report.md` | hallazgos bloqueantes, sin `PREEXISTENTE` ni `no verificado`; un fusionado una vez, con `Reportado por:` (ADR-0021) | la del revisor o `DoD-CODE-REVIEW` | la del hallazgo | la del hallazgo | los archivos de las filas |
| `story-verify` | `verify-report.md` | cada defecto `CRITICAL`/`HIGH` abierto y cada criterio del DoD VERIFY con `❌` | `verify-defect` | `Location`, o `<ruta del DoD>:<línea>` | la del defecto, o `HIGH` | rutas del repositorio citadas en `Location` |

- Ciclo común reafirmado: todo rework vuelve a `/story-code-review`, el único que borra `fix-directives.md`, y solo al aprobar; después la historia recorre el pipeline hasta el gate que la rechazó. La plantilla común sigue en `docs/templates/fix-directives-template.md` y sus copias nombran dos escritores.
- **Regla de la ronda (reafirmada literal):** `round = ronda previa + 1`; la ronda previa es el máximo entero ≥ 1 entre el `round` de `fix-directives.md` y los `N` de `## Ciclo de corrección — ronda N` y `## Correcciones de fix-directives.md (ronda N)` de `implement-report.md`; sin valores, `0`.
- **`fix-directives.md` legado con `based-on: acceptance-report.md`:** los ejecutores dejan de reconocerlo y aplican su degradación existente (`[WARN] … origen del rework desconocido`, el rework continúa con `Origen: desconocido`). No hace falta alias. // P7
- **Rechazadas:** (a) remitir a ADR-0022 para el contrato sin reescribirlo: un ADR `SUPERSEDED` deja de ser vinculante. (b) Que `story-delivery` escriba `fix-directives.md` cuando el PO no acepta: convierte DELIVER en un tercer gate de rework, que es justo lo que se retira; un criterio de DoD incumplido bloquea la entrega y el equipo decide.

### D-04 — Aceptación del PO como criterio opcional del DoD de DELIVER // satisface: AC-2

- Un equipo que exige la aceptación del PO la expresa como una línea `- [ ]` de su `docs/guardrails/dod-story-deliver.md` (ejemplo de la épica: «El Product Owner aceptó la historia contra sus criterios de aceptación»). `/story-delivery` ya pregunta al humano los criterios que no puede observar; con «n» la entrega queda bloqueada y `story.md` no cambia (SMOKE-3).
- La explicación vive en `docs/guardrails/README.md` y en el README de `story-delivery`, **no** como línea `- [ ]` comentada en `dod-story-deliver.md`, porque `story-delivery` lee toda línea `- [ ]` como criterio (restricción de la épica).
- **Rechazadas:** (a) criterio obligatorio en la semilla del DoD: impone a todos los equipos una tercera confirmación seguida, el problema que la épica resuelve. (b) Un skill, estado, substatus o reporte nuevo de aceptación: fuera de alcance (opción C del mantenedor).

### D-05 — Mitigación de ADR-0021 en la confirmación de `/story-delivery` (decisión abierta 3) // satisface: AC-2, AC-3

- **Elegida:** la historia que rebaja su propio listón (edita `REVIEW.md` o el DoD) se mitiga con la advertencia del informe de `story-code-review` y con la confirmación humana final de `/story-delivery`. ADR-0021 no se edita: ADR-0025 declara que sus remisiones a `/story-acceptance` (líneas 104-105 y 207-208) se leen como `/story-delivery`.
- **Motivo:** `/story-delivery` es el único gate sin modo automático y `--force` no omite su confirmación final, así que la decisión humana sigue siendo obligatoria en todas las historias.
- **Alcance de la mitigación (verificado):** hoy `story-acceptance` no lee `code-review-report.md` ni muestra la advertencia; la mitigación es que la advertencia de `story-code-review` (SKILL.md:332, «revísalo en /story-acceptance») remite al humano a un gate con decisión humana. ADR-0025 mantiene ese mismo nivel: el texto de la advertencia pasa a remitir a `/story-delivery` (lo aplica STORY-219) y `/story-delivery` **no** lee `code-review-report.md`. Mostrar la advertencia dentro de `/story-delivery` sería un refuerzo nuevo, fuera del alcance de la épica.
- **Rechazadas:** (a) en `story-verify`: tiene modos automáticos y no garantiza una decisión humana. (b) Que la advertencia de `story-code-review` bloquee: contradice la decisión de ADR-0021 de no cambiar `verdict` ni `max-severity`. (c) Reemplazar ADR-0021 con otro ADR: cambia una mitigación de `Consecuencias`, no su decisión. (d) Que `/story-delivery` lea `code-review-report.md` y repita la advertencia antes de la confirmación: añade un insumo y casos de eval a `story-delivery` que la mitigación actual nunca tuvo.

### D-06 — Valores legados y ventanas (decisión abierta 1) // satisface: AC-2, AC-3

- **`ACCEPTANCE/*` → `VERIFY/DONE`:** una historia con `status: ACCEPTANCE`, con cualquier `substatus`, ya pasó VERIFY; se edita a mano a `VERIFY/DONE`. Ningún ejecutor la acepta: solo `skill-preflight` (Verificación 3b) emite por cada `changes/*/story.md` activa `[WARNING] Status legado: <ruta> tiene status ACCEPTANCE — edítalo a mano a VERIFY/DONE (ADR-0025, la ventana termina en 8.0.0)`, sin modificar archivos. `epic.md` no se consulta: ninguna épica tuvo ese valor. Sin `memory-system migrate`.
- **Duración elegida: la ventana se abre en 7.0.0 y termina en 8.0.0**, que retira el aviso de `skill-preflight`. Es el único tratamiento del valor legado: ningún otro skill lo reconoce (D-10).
- **Motivo:** un ciclo mayor completo, igual que la ventana de ADR-0022 (su argumento 5), con fecha de cierre escrita para que el aviso no quede permanente.
- **Cierre de `READY-FOR-IMPLEMENT` en 7.0.0 (fijado por ADR-0022 y confirmado):** `story-implement` y `story-implement-tasks` rechazan `READY-FOR-IMPLEMENT/DONE`, `skill-preflight` deja de avisar de `READY-FOR-IMPLEMENT` y `READY-FOR-DEV`, y `epic-analyze` deja de tratarlo como legado (pasa a MAD-03 por estar fuera del orden).
- **Rechazadas:** (a) aviso permanente: el valor quedaría de forma indefinida en el vocabulario. (b) Ventana hasta una menor (7.1.0): retiraría un aviso sin versión mayor. (c) Sin aviso: contradice la decisión del usuario del 2026-12-08. (d) Destino según `acceptance-report.md` (p. ej. `IMPLEMENT/TODO` si rechazó): un rechazo de aceptación ya movía la historia a `IMPLEMENT/TODO`, así que toda historia que sigue en `ACCEPTANCE` está verificada.

### D-07 — §5 de `validation-contract-policy.md` (decisión abierta 2) // satisface: AC-3

- **Elegida:** retirar las cuatro filas de `story-acceptance` de §5 (`final-status: ACCEPTANCE-*` y `session-status: partial`), junto con la fila de §4, el valor `PENDING` de §2, sus menciones en G-04/G-05 y el ejemplo §7.6 (lo aplica STORY-219).
- **Motivo:** §5 existe para que un consumidor traduzca reportes heredados; tras la épica ningún skill lee `acceptance-report.md`, y los dos archivados son registro histórico que no se reescribe. Además el grep de cierre CS-6 no admite `story-acceptance` en `docs/policies/`.
- **Rechazadas:** (a) conservarlas como registro histórico: tabla normativa sin lector y contradice CS-6. (b) Moverlas a una nota sin el nombre del skill: oculta de qué skill es el valor y sigue sin lector.

### D-08 — Cambios en ADR-0022: solo dos campos // satisface: AC-1, Regla-1

- **Elegida:** cambiar solo `status: ACCEPTED → SUPERSEDED` y `superseded-by: null → ADR-0025`, sin la nota visible bajo el título, igual que ADR-0022 hizo con ADR-0006 y ADR-0008.
- **Rechazada:** añadir la nota que pide la convención de `docs/decisions/README.md`: la prohíben AC-1 y Regla-1. Se registra como CR-001.

### D-09 — Registro con decisiones abiertas sin resolver // satisface: AC-3, Regla-3

- ADR-0025 incluye en `## Decisión` una subsección «Decisiones abiertas de la épica» con una fila por decisión: `| # | Decisión | Opción elegida | Motivo |`.
- Regla de registro: si las cinco filas tienen opción elegida y motivo, ADR-0025 queda `ACCEPTED` y se aplican C-2 y la celda de ADR-0022 en C-3. Si alguna queda sin opción (la celda dice `Sin resolver`), ADR-0025 queda `PROPOSED`, ADR-0022 no se toca (`ACCEPTED`, `superseded-by: null`) y las filas resueltas conservan su opción y motivo.
- Este diseño resuelve las cinco (D-05, D-06, D-07, D-10, D-11), así que el camino esperado es `ACCEPTED`; si el mantenedor rechaza alguna al revisar, la tarea de registro toma la rama `PROPOSED`.
- **Rechazada:** registrar `ACCEPTED` con una decisión marcada «pendiente»: haría vinculante un ADR incompleto y las historias siguientes partirían de supuestos.

### D-10 — `epic-analyze` ante una hija en `ACCEPTANCE` (decisión abierta 5) // satisface: AC-3

- **Elegida:** MAD-03 desde 7.0.0. `ACCEPTANCE` sale del orden de estados de `epic-analyze` (`SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`) y cae en la fila «fuera de la lista» → `no-clasificable` → MAD-03 (WARNING), cuya acción («normalizar status/substatus al vocabulario de domain-story-lifecycle») es justo la edición manual a `VERIFY/DONE`. No se añade ninguna fila ni nota de valor legado.
- **Motivo:** la decisión del usuario del 2026-12-08 fija para las historias legadas «solo un `[WARNING]` de `skill-preflight` y edición manual»; una nota legada en `epic-analyze` sería un segundo tratamiento. MAD-03 no exige cambiar la tabla más allá de quitar `ACCEPTANCE` del orden, no crea una obligación de retiro en 8.0.0 ni casos de eval nuevos, y es el mismo destino que tiene `READY-FOR-IMPLEMENT` desde 7.0.0. El coste es acotado: un WARNING por hija legada, y el veredicto solo cambia con más de tres WARNING; `epic-analyze` es un gate previo a la aprobación de la épica, donde una hija en `ACCEPTANCE` es rara.
- **Rechazada:** `lista` + nota de valor legado hasta 8.0.0, como `READY-FOR-IMPLEMENT` en 6.x: no penaliza una historia ya verificada, pero contradice el «solo `skill-preflight`» de la decisión del usuario y añade una fila, su texto y su retiro en 8.0.0.

### D-11 — FR-045 (decisión abierta 4) // satisface: AC-3

- **Elegida:** `status: deprecated`, con una nota bajo el título que remite a ADR-0025 y a la aceptación del PO como criterio del DoD de DELIVER (lo aplica STORY-218; ya lo exige CS-5).
- **Motivo:** sigue el precedente de `dod-story-checklist.md`, conserva los enlaces de `docs/index.md`, `docs/requirements/index.md` y `docs/requirements/README.md` y la traza de las historias archivadas.
- **Rechazada:** borrarlo: rompe esos enlaces (`check-doc-links`) y pierde el registro del requisito.
- **Consecuencia verificada:** `skills/memory-system/scripts/requirements.js` (`fragmentIssues`) bloquea `memory-system migrate --from=requirements-fragmented` si un fragmento no tiene `status: active`, y no admite claves fuera de su lista (no hay `superseded-by`). `memory-system check` no valida el `status` de requisitos, así que el gate no falla. El ADR lo registra en `Consecuencias` y STORY-218 decide si amplía la regla.

## Esquema de datos // satisface: AC-1, AC-2, AC-3

Estructura de ADR-0025, en el orden de `adr-template.md` y sin comentarios `escritor:` (como los ADR aceptados):

| Sección | Contenido mínimo | Satisface |
|---|---|---|
| Frontmatter | ver «Interfaces» | AC-1, AC-3 |
| Línea `<!-- Referencias -->` | `[[EPIC-033-retirar-estado-acceptance]]`, `[[STORY-217-adr-de-workflow-sin-acceptance]]`, `[[workflows-sin-estados-buffer]]`, `[[guia-de-revision-review-md]]`, `[[NFR-006-control-de-ciclo-de-vida-con-status-substatus]]` | AC-1 |
| `# ADR-0025: Workflow de historia sin ACCEPTANCE` | igual a `title` | AC-1 |
| `## Contexto y problema` | el estado `ACCEPTANCE` y la evidencia de uso (2 de 197 historias archivadas con `acceptance-report.md`, frente a 94 `code-review-report.md` y 52 `verify-report.md`), la repetición con `story-verify`, la tercera confirmación seguida, y las cinco decisiones abiertas | AC-1, AC-3 |
| `## Decisión` | subsecciones Workflows (D-02), Rework y `fix-directives.md` (D-03, con la tabla de dos filas y la regla de la ronda), Aceptación del PO (D-04), Mitigación de ADR-0021 (D-05), Valores legados y ventanas (D-06), Decisiones abiertas de la épica (D-09: tabla de cinco filas con D-06, D-07, D-05, D-11, D-10) | AC-2, AC-3 |
| `## Rationale` | simplicidad y evidencia de uso; la verificación ya la hace `story-verify`; la confirmación de DELIVER mantiene una decisión humana obligatoria; las ventanas siguen el argumento 5 de ADR-0022 | AC-1 |
| `## Alternativas consideradas` | las rechazadas de D-02 a D-07, D-10 y D-11, agrupadas por tema, como ADR-0022 | AC-3, Regla-3 |
| `## Consecuencias` | **Positivas** (un gate y un escritor menos, conjunto de `status` más pequeño, la aceptación sigue disponible donde el equipo la quiera). **Negativas / trade-offs** (BREAKING 7.0.0; edición manual de `ACCEPTANCE/*` y de los `READY-FOR-*` que queden; sin aceptación humana por defecto; `fix-directives.md` legado de aceptación con `Origen: desconocido`; FR-045 `deprecated` bloquea `migrate --from=requirements-fragmented`) | AC-2 |
| `## Referencias` | ADR-0022 (reemplazado), ADR-0021, ADR-0024, NFR-006, FR-045, EPIC-033 y STORY-218 a STORY-222 por su slug | AC-1 |

## Flujos clave

**F-1 — Registro (AC-1, AC-3):** crear C-1 desde `adr-template.md` → comprobar las cinco filas de «Decisiones abiertas» (D-09) → todas resueltas: `status: ACCEPTED`, editar los dos campos de C-2, fila nueva y celda de ADR-0022 en C-3; alguna sin resolver: `status: PROPOSED`, fila nueva en C-3 y ADR-0022 intacto → línea de C-4 → `npm run verify:repository` y `npm test`.

**F-2 — Lo que fija el ADR para una historia (AC-2):** `VERIFY/DONE` (`story-verify` APPROVED) → `/story-delivery` evalúa el DoD de DELIVER (con o sin criterio del PO) y pide la confirmación final → `DELIVER/DONE` → `/story-complete`. Rechazo en CODE-REVIEW o VERIFY → `IMPLEMENT/TODO` + `fix-directives.md` → ejecutor → `/story-code-review` → … hasta el gate que rechazó.

**F-3 — Valor legado (AC-2):** `/skill-preflight` encuentra `status: ACCEPTANCE` en `changes/*/story.md` → `[WARNING]` con destino `VERIFY/DONE` → el mantenedor edita a mano → `/story-delivery`.

## Decisiones de complejidad justificada

- **Reescribir el contrato completo en ADR-0025 (D-03)** en vez de remitir a ADR-0022: un ADR reemplazado deja de ser vinculante; repetir dos filas y la regla de la ronda cuesta menos que dejar el contrato sin fuente vigente.
- **Línea en `docs/index.md` (C-4):** no la exige el AC, pero ADR-0021 a ADR-0024 la tienen y `check-doc-links` valida el enlace.

## Contratos de verificación

| # | Criterio | Método de verificación | Origen |
|---|---|---|---|
| V-1 | Existe C-1 con `id: ADR-0025`, `supersedes: ADR-0022` y `status` ∈ {`ACCEPTED`, `PROPOSED`} según D-09 | lectura del frontmatter | AC-1, AC-3 |
| V-2 | ADR-0025 tiene los 6 encabezados `##` de `adr-template.md` | `grep "^## "` y comparación con la plantilla | AC-1 |
| V-3 | Con `ACCEPTED`: ADR-0022 `status: SUPERSEDED`, `superseded-by: ADR-0025` y nada más | `git diff -- docs/decisions/ADR-0022-*` (2 `-` y 2 `+`) | AC-1, Regla-1 |
| V-4 | Con `PROPOSED`: ADR-0022 sin cambios | `git diff --quiet -- docs/decisions/ADR-0022-*` | AC-3 |
| V-5 | `README.md`: fila ADR-0025 con título, estado y fecha iguales al frontmatter; celda de ADR-0022 coherente con V-3/V-4 | grep y comparación | AC-1, AC-3 |
| V-6 | ADR-0025 contiene el workflow literal `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`, `story-code-review` y `story-verify` como escritores de `fix-directives.md`, y la tabla de dos filas | grep | AC-2 |
| V-7 | ADR-0025 contiene `dod-story-deliver`, `/story-delivery` como mitigación de ADR-0021, `VERIFY/DONE` como destino del legado, `8.0.0` y `7.0.0` para `READY-FOR-IMPLEMENT` | grep | AC-2 |
| V-8 | ADR-0025 reafirma `DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED`, «no existe estado ni substatus de rework» y la regla de la ronda | grep | AC-2, Regla-2 |
| V-9 | La tabla «Decisiones abiertas de la épica» tiene 5 filas, cada una con opción elegida y motivo no vacíos (o `Sin resolver` y entonces `PROPOSED`) | lectura de la tabla | AC-3, Regla-3 |
| V-10 | `docs/index.md` tiene la línea de C-4 | grep | AC-1 |
| V-11 | Gate verde | `npm run verify:repository` y `npm test`, salida 0 | gate del repositorio |
| V-12 | Los 4 archivos tocados sin BOM ni U+FEFF y sin CR añadidos | comprobación por bytes con Node | memoria del proyecto (U+FEFF recurrente) |
| V-13 | No cambia ningún archivo fuera de C-1 a C-4 (salvo los artefactos de la historia) | `git status --porcelain` | Non-Goals |

## Risks / Trade-offs

- [Enlace roto o wikilink sin resolver en ADR-0025 o en `docs/index.md`] → slugs verificados en `changes/` y `docs/decisions/`; el gate (`check-doc-links`) lo detecta.
- [La edición de ADR-0022 cambia más bytes (fin de línea, BOM)] → V-3 y V-12.
- [ADR-0021 sigue diciendo `/story-acceptance` en su texto] → es inmutable; ADR-0025 declara la nueva lectura (D-05) y CS-6 admite los ADR históricos.
- [Un `fix-directives.md` legado de aceptación tras 7.0.0] → degradación existente de los ejecutores (D-03).
- [FR-045 `deprecated` bloquea `migrate --from=requirements-fragmented`] → registrado en `Consecuencias`; lo decide STORY-218 (D-11).
- [El mantenedor rechaza alguna de las cinco opciones al revisar] → rama `PROPOSED` de D-09, sin tocar ADR-0022.

## Open Questions

Ninguna. Las cinco decisiones abiertas de la épica se cierran en D-06 (1), D-07 (2), D-05 (3), D-11 (4) y D-10 (5).

Revisión del 2026-12-08 tras el primer análisis: 1, 2 y 4 se confirman; 3 se precisa (la mitigación mantiene el nivel actual: `/story-delivery` no lee `code-review-report.md`); 5 se corrige de «nota de valor legado» a MAD-03, por la decisión del usuario de tratar los valores legados solo en `skill-preflight`.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → D-01, D-08, C-1 a C-4, V-1 a V-5, V-10. AC-2 → D-02 a D-06, V-6 a V-8. AC-3 → D-09 y las cinco decisiones, V-4, V-9. Regla-1 → D-08. Regla-2 → D-02, D-03. Regla-3 → D-09.
- **Ambigüedad:** «el cierre en 7.0.0 de la ventana de READY-FOR-IMPLEMENT» se concreta en tres efectos (ejecutores, `skill-preflight`, `epic-analyze`). La fecha de ADR-0025 es la de implementación, igual en frontmatter e índice (V-5).
- **Nombres:** «valor legado», «ventana», «ronda», «gate» y «mitigación» se usan como en la épica y ADR-0022. El slug coincide con el nombre del archivo sin el prefijo `ADR-0025-`.
- **Estructura:** sin ciclos: C-1 no depende de nada; C-2, C-3 y C-4 referencian a C-1. Cada componente tiene una razón de cambio.

## Registro de Cambios (CR)

### CR-001

- **Tipo:** ambigüedad
- **Descripción:** la convención de `docs/decisions/README.md` («se añade una nota visible de reemplazo bajo su título») contradice AC-1 («el cuerpo de ADR-0022 no cambia fuera de esos dos campos») y Regla-1. Es el mismo conflicto que registró STORY-186 (CR-001).
- **Documento afectado:** design.md (D-08).
- **Acción requerida:** ninguna en esta historia: se aplica la historia y no se añade la nota. Alinear la convención («opcional») queda como propuesta aparte.
