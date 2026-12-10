---
type: adr
id: ADR-0025
slug: workflow-de-historia-sin-acceptance
title: "Workflow de historia sin ACCEPTANCE"
status: ACCEPTED
date: 2026-12-08
supersedes: ADR-0022
superseded-by: null
---

<!-- Referencias -->
[[EPIC-033-retirar-estado-acceptance]] · [[STORY-217-adr-de-workflow-sin-acceptance]] · [[workflows-sin-estados-buffer]] · [[guia-de-revision-review-md]] · [[NFR-006-control-de-ciclo-de-vida-con-status-substatus]]

# ADR-0025: Workflow de historia sin ACCEPTANCE

## Contexto y problema

[[workflows-sin-estados-buffer]] (ADR-0022) fija el workflow de historia
`SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → ACCEPTANCE → DELIVER → COMPLETED`. En `ACCEPTANCE`, el skill
`story-acceptance` guía al humano criterio por criterio y escribe `acceptance-report.md`; con `NEEDS-CHANGES` devuelve
la historia a `IMPLEMENT/TODO` con un `fix-directives.md`, así que ADR-0022 define tres gates de rework y tres
escritores de ese archivo. ADR-0022 fija además la ventana de transición del valor legado `READY-FOR-IMPLEMENT`, que
se abre en 6.0.0 y termina en 7.0.0.

El estado `ACCEPTANCE` casi no se usa. En el recuento de `changes/archive/` hecho al definir EPIC-033 (2026-12-08),
de 197 historias archivadas, solo 2 tienen `acceptance-report.md` (STORY-072, que creó el skill, y STORY-186), frente
a 94 `code-review-report.md` y 52 `verify-report.md` en el mismo archivo.
Repite lo que ya hace `story-verify`, que comprueba los criterios de aceptación con pruebas unitarias, e2e o manuales,
y suma una tercera confirmación humana seguida antes de entregar: la de `story-verify` en modo manual, la de
`story-acceptance` y la confirmación final de `/story-delivery`.

[[EPIC-033-retirar-estado-acceptance]] retira el estado `ACCEPTANCE` y el skill `story-acceptance` sin reemplazo: el
equipo que exige la aceptación del Product Owner la expresa como un criterio de su DoD de entrega. La decisión afecta a
los gates, a los dos ejecutores, a `story-delivery`, al DoD de historia, a `skill-preflight`, a `epic-analyze` y a la
documentación de autoridad, y restringe a STORY-218 a STORY-222. Por eso, según la regla 16 de la constitución, se
registra en un ADR. La épica deja abiertas cinco decisiones que este ADR cierra:

1. **Cuánto dura el aviso de `ACCEPTANCE`** en `skill-preflight`.
2. **Si §5 de `validation-contract-policy.md` conserva** las filas `final-status: ACCEPTANCE-*` y `session-status`,
   que ya no tienen lector.
3. **Dónde queda la mitigación de ADR-0021**, la historia que rebaja su propio listón.
4. **Qué pasa con FR-045**: `deprecated`, siguiendo el precedente de `dod-story-checklist.md`, o borrado.
5. **Qué hace `epic-analyze` con una historia hija en `ACCEPTANCE`**: MAD-03 o una nota de valor legado.

## Decisión

agile-sddf retira el estado `ACCEPTANCE` y el skill `story-acceptance`. Una historia verificada (`VERIFY/DONE`) pasa
directo a `DELIVER` con `/story-delivery`, y la aceptación del PO, cuando el equipo la quiere, es un criterio de su DoD
de entrega. El rework queda con dos gates y `fix-directives.md` con dos escritores. **No existe estado ni substatus de
rework.** Este ADR reemplaza a ADR-0022 y reafirma todo lo que ADR-0022 decidió y no cambia aquí.

### Workflows

**Historia:**

```
SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED
```

- Más el estado terminal `CANCELED`, alcanzable desde cualquier estado activo.
- `story-analyze` con `APPROVED` escribe `PLAN/DONE` (reafirmado de ADR-0022).
- `story-implement` y `story-implement-tasks` aceptan como entrada `PLAN/DONE` (ejecución inicial), `IMPLEMENT/TODO`
  (rework) e `IMPLEMENT/IN-PROGRESS` (reanudación).
- `story-verify` con `APPROVED` escribe `VERIFY/DONE` y sugiere `/story-delivery` como siguiente paso.
- `/story-delivery` acepta `VERIFY/DONE` como única precondición de estado, que `--force` omite. Rechaza
  `ACCEPTANCE/DONE` sin cambiar `story.md`: no hay alias del valor retirado.

**Épica (reafirmado sin cambios):**

```
DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED
```

- La aprobación del PO es `PLAN/DONE` y se escribe a mano: ningún skill la escribe.

**Reglas comunes (reafirmadas):**

- `status` expresa la etapa y `substatus` el progreso ([[NFR-006-control-de-ciclo-de-vida-con-status-substatus]]).
- `TODO` significa «pendiente de iniciar» en cualquier estado activo, no solo en el primero.
- No hay WIP limit de cola. El WIP de la constitución (§9) solo limita `IN-PROGRESS`. La cola de trabajo listo es una
  consulta: primero `IMPLEMENT/TODO`, después `PLAN/DONE`.
- Los conjuntos cerrados de `status` y `substatus` solo pierden valores: este ADR retira `ACCEPTANCE` y no añade
  ninguno.

### Rework y contrato de fix-directives.md con dos escritores

- `story-code-review` y `story-verify` con `NEEDS-CHANGES` escriben `status: IMPLEMENT` y `substatus: TODO` en
  `story.md`, y escriben `fix-directives.md` en el directorio de la historia.
- Se conserva la decisión de ADR-0008 y ADR-0022: **la única señal de rework es la presencia de `fix-directives.md`**.
  Los ejecutores entran en modo rework por la existencia del archivo, no por el estado, un substatus, un campo de
  `story.md` ni una tarea de `tasks.md`.

Los dos escritores escriben el mismo contrato: frontmatter `type: fix-directives`, `story`, `title`, `date`,
`max-severity`, `round` y `based-on`; la tabla
`| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |`; la lista blanca de archivos permitidos
para modificar; y el ciclo de corrección. Lo que cambia por gate:

| Gate | `based-on` | Filas que entran | `Dimensión` | `Archivo:Línea` | `Severidad` | Lista blanca |
|---|---|---|---|---|---|---|
| `story-code-review` | `code-review-report.md` | los hallazgos bloqueantes, sin los `PREEXISTENTE` ni los `no verificado`; un hallazgo fusionado entra una vez, con `Reportado por:` (ADR-0021) | la del revisor (`code-quality`, `requirements-coverage`, `integration-architecture`, `security`) o `DoD-CODE-REVIEW` | la del hallazgo | la del hallazgo | los archivos de las filas que entran |
| `story-verify` | `verify-report.md` | cada defecto `CRITICAL` o `HIGH` abierto de `## Findings` y cada criterio del DoD VERIFY con `❌` | `verify-defect` | el `Location` del defecto, o `<ruta del DoD>:<línea>` del criterio | la del defecto, o `HIGH` en un criterio del DoD | las rutas del repositorio citadas en el `Location` de las filas que entran |

- **Ciclo de corrección común.** Todo rework vuelve a pasar por `/story-code-review`, que es el único que borra
  `fix-directives.md`, y solo al aprobar. `story-verify` nunca lo borra. Tras la revisión, la historia vuelve a
  recorrer el pipeline hasta el gate que la rechazó.
- **Plantilla común.** El contrato vive en `docs/templates/fix-directives-template.md`, con `based-on` como
  placeholder; la plantilla y sus copias nombran dos escritores (lo aplica STORY-219).

**Ronda de rework (reafirmada).** `round` cuenta todas las rondas de rework de la historia, venga del gate que venga,
y no vuelve a 1 cuando `story-code-review` aprueba. Los dos gates la calculan igual:

- `round = ronda previa + 1`.
- La ronda previa es el **máximo** entero ≥ 1 entre dos fuentes versionadas del directorio de la historia:
  1. el `round` del frontmatter de `fix-directives.md`, si el archivo existe;
  2. los `N` de los encabezados de nivel 2 de `implement-report.md` con la forma `## Ciclo de corrección — ronda N`
     (`story-implement`) o `## Correcciones de fix-directives.md (ronda N)` (`story-implement-tasks`).
- Sin ningún valor válido, la ronda previa es `0` y `round` es `1`, sin error.

**`fix-directives.md` legado de aceptación.** Tras 7.0.0, los ejecutores dejan de reconocer
`based-on: acceptance-report.md` como origen. Un archivo legado con ese valor sigue siendo una señal de rework válida:
el ejecutor aplica su degradación existente (`[WARN] fix-directives.md sin based-on reconocible`), muestra
`Origen: desconocido` y el rework continúa. No hace falta alias.

### Aceptación del PO en el DoD de DELIVER

- Un equipo que exige la aceptación del PO la expresa como una línea `- [ ]` de su
  `docs/guardrails/dod-story-deliver.md`, por ejemplo «El Product Owner aceptó la historia contra sus criterios de
  aceptación». `/story-delivery` ya pregunta al humano por los criterios que no puede observar en los artefactos; si
  responde «n», la entrega queda bloqueada y `story.md` no cambia.
- El criterio es opcional: la semilla del DoD de DELIVER no lo incluye.
- La explicación vive en `docs/guardrails/README.md` y en el README de `story-delivery` (lo aplica STORY-220), **nunca**
  como una línea `- [ ]` comentada dentro de `dod-story-deliver.md`, porque `story-delivery` lee toda línea `- [ ]`
  como criterio.

### Mitigación de ADR-0021

- [[guia-de-revision-review-md]] (ADR-0021) mitiga «una historia puede rebajar su propio listón» (editar `REVIEW.md`
  o el DoD con el que se la revisa) con la advertencia del informe de `story-code-review` y con la decisión humana en
  `/story-acceptance`. Desde 7.0.0, esa decisión humana es la **confirmación final de `/story-delivery`**.
- ADR-0021 no se edita: sus remisiones a `/story-acceptance` (en `## Decisión` y en `## Consecuencias`) se leen como
  `/story-delivery`. El resto de ADR-0021 sigue vigente.
- La advertencia de `story-code-review` pasa a remitir a `/story-delivery` (lo aplica STORY-219). `/story-delivery`
  no lee `code-review-report.md`: la mitigación mantiene el nivel que tenía, porque `story-acceptance` tampoco lo leía.

### Valores legados y ventanas

**`ACCEPTANCE/*` → `VERIFY/DONE`:**

- Una historia con `status: ACCEPTANCE`, con cualquier `substatus`, ya pasó VERIFY: un rechazo de aceptación la movía
  a `IMPLEMENT/TODO`. Se edita a mano a `VERIFY/DONE`. No hay `memory-system migrate` para este cambio.
- Ningún ejecutor acepta el valor legado. El único tratamiento es el aviso de `skill-preflight` (Verificación 3b), que
  emite por cada `changes/*/story.md` activa con `status: ACCEPTANCE`, sin modificar ningún archivo:

  ```
  [WARNING] Status legado: <ruta relativa a REPO_ROOT> tiene status ACCEPTANCE — edítalo a mano a VERIFY/DONE (ADR-0025, la ventana termina en 8.0.0)
  ```

- Solo se consultan `changes/*/story.md`: ninguna épica tuvo el valor `ACCEPTANCE`, así que `epic.md` no se revisa.
- **La ventana se abre en 7.0.0 y termina en 8.0.0**, que retira el aviso de `skill-preflight`.
- `epic-analyze` saca `ACCEPTANCE` de su orden de estados
  (`SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`). Una historia hija en `ACCEPTANCE` cae en
  la fila «fuera de la lista» → `no-clasificable` → MAD-03 (WARNING), cuya acción, normalizar `status`/`substatus` al
  vocabulario de `domain-story-lifecycle`, es la misma edición manual a `VERIFY/DONE`. No hay fila ni nota de valor
  legado.

**Cierre de la ventana de `READY-FOR-IMPLEMENT` en 7.0.0 (fijado por ADR-0022 y confirmado):**

- `story-implement` y `story-implement-tasks` rechazan `READY-FOR-IMPLEMENT/DONE` como cualquier otro estado no
  admitido: se retira el alias que lo trataba como `IMPLEMENT/TODO` o `PLAN/DONE`.
- `skill-preflight` deja de avisar de `READY-FOR-IMPLEMENT` y `READY-FOR-DEV`.
- `epic-analyze` deja de tratar `READY-FOR-IMPLEMENT` como valor legado: queda fuera del orden de estados y cae en
  MAD-03.

### Decisiones abiertas de la épica

| # | Decisión | Opción elegida | Motivo |
|---|---|---|---|
| 1 | Duración del aviso de `ACCEPTANCE` en `skill-preflight` | Ventana de 7.0.0 a 8.0.0: el aviso se retira en 8.0.0 | Un ciclo mayor completo, igual que la ventana de ADR-0022, con la fecha de cierre escrita para que el aviso no quede permanente |
| 2 | Filas de `story-acceptance` en §5 de `validation-contract-policy.md` | Retirarlas (`final-status: ACCEPTANCE-*` y `session-status: partial`), junto con su fila de §4, el valor `PENDING` de §2, sus menciones en G-04/G-05 y el ejemplo §7.6 (lo aplica STORY-219) | §5 existe para que un consumidor traduzca reportes heredados y, tras la épica, ningún skill lee `acceptance-report.md`; los dos archivados son registro histórico que no se reescribe, y el grep de cierre CS-6 no admite `story-acceptance` en `docs/policies/` |
| 3 | Ubicación de la mitigación de ADR-0021 | La confirmación humana final de `/story-delivery`, junto con la advertencia del informe de `story-code-review` | `/story-delivery` es el único gate sin modo automático y `--force` no omite su confirmación final: la decisión humana sigue siendo obligatoria en toda historia |
| 4 | FR-045 | `status: deprecated`, con una nota bajo el título que remite a ADR-0025 y a la aceptación del PO en el DoD de DELIVER (lo aplica STORY-218) | Sigue el precedente de `dod-story-checklist.md` y conserva los enlaces de `docs/index.md`, `docs/requirements/index.md` y `docs/requirements/README.md` y la traza de las historias archivadas |
| 5 | `epic-analyze` ante una historia hija en `ACCEPTANCE` | MAD-03 desde 7.0.0, sin fila ni nota de valor legado | La decisión del usuario del 2026-12-08 trata los valores legados solo con el aviso de `skill-preflight`; MAD-03 es el mismo destino que `READY-FOR-IMPLEMENT` desde 7.0.0 y no crea una obligación de retiro en 8.0.0 |

Regla de registro: este ADR queda `ACCEPTED` y reemplaza a ADR-0022 solo si las cinco filas tienen opción elegida y
motivo. Si una quedara abierta, el ADR quedaría `PROPOSED`, ADR-0022 seguiría `ACCEPTED` con `superseded-by: null` y
las filas resueltas conservarían su opción y su motivo.

## Rationale

1. **Simplicidad y evidencia de uso.** Al definir EPIC-033, dos historias de 197 archivadas usaron `ACCEPTANCE`. Un
   estado, un skill, una etapa de DoD y un escritor de `fix-directives.md` que casi nadie usa cuestan más de lo que
   aportan: casos de eval, ramas en los ejecutores, filas en la política de validación y documentación que mantener.
2. **La verificación ya la hace `story-verify`.** Comprueba los criterios de aceptación con pruebas o con una sesión
   manual guiada y devuelve la historia a `IMPLEMENT/TODO` con `fix-directives.md` si algo falla. `story-acceptance`
   repetía esa comprobación criterio por criterio.
3. **La decisión humana obligatoria se conserva.** La confirmación final de `/story-delivery` no tiene modo automático
   y `--force` no la omite. El equipo que quiere la aceptación explícita del PO la añade como criterio de su DoD de
   entrega, sin un gate más para los demás.
4. **Se reafirma lo que ADR-0022 decidió y este ADR no cambia.** El workflow de épica, el rework sin estado propio, la
   señal única `fix-directives.md` y la regla de la ronda se reescriben aquí porque un ADR reemplazado deja de ser
   vinculante.
5. **Una ventana de una versión mayor, como en ADR-0022 (argumento 5).** Retirar un valor aceptado es un cambio
   BREAKING. Abrir la ventana del aviso de `ACCEPTANCE` en 7.0.0 y cerrarla en 8.0.0 da un ciclo mayor completo y deja
   escrita la fecha de cierre.

## Alternativas consideradas

**Workflow:**

- **Conservar `ACCEPTANCE` como etapa opcional configurable:** sin cambio BREAKING — descartada porque mantiene el
  skill, el DoD y las ramas que la épica retira.
- **Un substatus de aceptación dentro de `DELIVER`:** conserva el paso sin un estado propio — descartada porque abre el
  conjunto cerrado de substatus y mezcla la etapa con el progreso (NFR-006).
- **Un alias `ACCEPTANCE/DONE` en `/story-delivery`:** entrega las historias legadas sin editarlas — descartada porque
  la épica lo deja fuera de alcance y prolongaría el valor sin ventana.

**Rework:**

- **Remitir a ADR-0022 para el contrato de `fix-directives.md` sin reescribirlo:** un ADR más corto — descartada porque
  un ADR `SUPERSEDED` deja de ser vinculante y el contrato quedaría sin fuente vigente.
- **Que `story-delivery` escriba `fix-directives.md` cuando el PO no acepta:** — descartada porque convierte DELIVER en
  un tercer gate de rework, justo lo que se retira; un criterio de DoD incumplido bloquea la entrega y el equipo
  decide.

**Aceptación del PO:**

- **Criterio obligatorio en la semilla del DoD de DELIVER:** — descartada porque impone a todos los equipos una
  tercera confirmación seguida, el problema que la épica resuelve.
- **Un skill, estado, substatus o reporte nuevo de aceptación:** — descartada porque el mantenedor eligió retirar sin
  reemplazo (opción C de la épica).

**Mitigación de ADR-0021:**

- **En `story-verify`:** — descartada porque tiene modos automáticos y no garantiza una decisión humana.
- **Que la advertencia de `story-code-review` bloquee:** — descartada porque contradice la decisión de ADR-0021 de no
  cambiar `verdict` ni `max-severity`.
- **Reemplazar también ADR-0021:** — descartada porque solo cambia el punto donde se aplica una mitigación de sus
  `Consecuencias`, no su decisión.
- **Que `/story-delivery` lea `code-review-report.md` y repita la advertencia:** — descartada porque añade un insumo y
  casos de eval que la mitigación nunca tuvo; sería un refuerzo nuevo, fuera del alcance de la épica.

**Valor legado y ventanas:**

- **Aviso permanente de `ACCEPTANCE`:** — descartada porque el valor quedaría de forma indefinida en el vocabulario.
- **Ventana hasta una versión menor (7.1.0):** — descartada porque retiraría el aviso sin una versión mayor.
- **Sin aviso:** — descartada porque contradice la decisión del usuario del 2026-12-08.
- **Destino según `acceptance-report.md` (p. ej. `IMPLEMENT/TODO` si rechazó):** — descartada porque un rechazo de
  aceptación ya movía la historia a `IMPLEMENT/TODO`, así que toda historia que sigue en `ACCEPTANCE` está verificada.
- **`epic-analyze` con `lista` y una nota de valor legado hasta 8.0.0:** no penaliza una historia ya verificada —
  descartada porque contradice el tratamiento solo en `skill-preflight` y añade una fila, su texto y su retiro.

**Política de validación y FR-045:**

- **Conservar las filas de §5 como registro histórico:** — descartada porque sería una tabla normativa sin lector y
  contradice CS-6.
- **Moverlas a una nota sin el nombre del skill:** — descartada porque oculta de qué skill es el valor y sigue sin
  lector.
- **Borrar FR-045:** — descartada porque rompe sus enlaces (`check-doc-links`) y pierde el registro del requisito.

## Consecuencias

**Positivas:**

- Un gate y un escritor de `fix-directives.md` menos: el rework tiene dos orígenes y la plantilla común dos escritores.
- El conjunto cerrado de `status` pierde `ACCEPTANCE` y el DoD de historia pierde la etapa `acceptance`.
- Una historia verificada se entrega sin una tercera confirmación humana seguida.
- La aceptación del PO sigue disponible donde el equipo la quiera, como criterio de su DoD de entrega.
- STORY-218 a STORY-222 aplican una sola decisión y no reabren el workflow, el rework ni el tratamiento de los valores
  legados en su `design.md`.

**Negativas / trade-offs:**

- **Cambio BREAKING (7.0.0):** los proyectos consumidores editan a mano a `VERIFY/DONE` las historias en `ACCEPTANCE`,
  con el aviso de `skill-preflight`, y los `READY-FOR-*` que les queden, ya sin aviso ni alias.
- Por defecto no hay aceptación humana explícita del PO: depende de que el equipo añada el criterio a su DoD.
- Un `fix-directives.md` legado con `based-on: acceptance-report.md` se aplica con `Origen: desconocido`.
- La mitigación de ADR-0021 depende de que el humano lea `code-review-report.md` antes de confirmar la entrega:
  `/story-delivery` no repite la advertencia.
- FR-045 en `status: deprecated` hace que `memory-system migrate --from=requirements-fragmented` lo bloquee
  (`fragmentIssues` exige `status: active` y no admite `superseded-by`). `memory-system check` no valida el `status` de
  los requisitos, así que el gate no falla; STORY-218 decide si amplía la regla.

## Referencias

- [[workflows-sin-estados-buffer]] — ADR-0022, reemplazado por este ADR
- [[guia-de-revision-review-md]] — ADR-0021, cuya mitigación pasa a la confirmación de `/story-delivery`; no se edita
- [[desglose-por-costo-total-y-tipo-docs]] — ADR-0024, tipo de historia `docs` con el que se registra este ADR
- [[NFR-006-control-de-ciclo-de-vida-con-status-substatus]] — `status` como etapa y `substatus` como progreso
- [[FR-045-aceptacion-humana-final-fase-acceptance]] — requisito que pasa a `deprecated`
- [[EPIC-033-retirar-estado-acceptance]] — épica que origina la decisión
- [[STORY-217-adr-de-workflow-sin-acceptance]] — historia que registra este ADR
- [[STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance]],
  [[STORY-219-entrega-desde-verify-done-sin-story-acceptance]], [[STORY-220-dod-de-historia-sin-etapa-de-aceptacion]],
  [[STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance]],
  [[STORY-222-guias-readme-y-diagramas-sin-acceptance]] — historias que aplican este ADR
