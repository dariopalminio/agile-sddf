---
type: adr
id: ADR-0024
slug: desglose-por-costo-total-y-tipo-docs
title: "Desglose de épicas por costo total y tipo de historia docs"
status: ACCEPTED
date: 2026-11-28
supersedes: null
superseded-by: null
---

<!-- Referencias -->
[[EPIC-031-optimizar-desglose-de-epicas]] · [[prefijo-story-para-el-nivel-l1]] · [[contrato-de-validacion]] · [[escritor-en-templates-de-autoria-manual]] · [[workflows-sin-estados-buffer]] · [[NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos]] · [[validation-contract-policy]] · [[domain-story-lifecycle]] · [[flight-leves-model]]

# ADR-0024: Desglose de épicas por costo total y tipo de historia docs

## Contexto y problema

El desglose de una épica en historias busca la historia más pequeña posible, no el menor costo total de la épica. En
este harness, cada historia tiene un costo fijo alto que no depende de su tamaño. Las cifras se midieron en
`changes/archive/` el 2026-11-28:

- **El costo fijo no depende del tamaño.** Las 8 historias de EPIC-029 suman entre 967 y 1.196 líneas de artefactos
  cada una. Sus superficies van de 0 a 5 `SKILL.md` y de 5 a 22 rutas citadas en su `implement-report.md`. STORY-180 a
  STORY-185 (EPIC-28), con 1 o 2 `SKILL.md` cada una, suman entre 1.180 y 1.268 líneas. Lo que crece con el desglose
  es el número de historias: cada una paga su `design.md`, su `analyze.md`, sus reportes y las puertas de evaluación,
  análisis, revisión, verificación, aceptación y entrega.
- **Las historias comparten archivos incluso después de reagrupar.** EPIC-029 pasó de 14 historias a 8 a mano, y aun
  así cuatro historias (STORY-188 a STORY-191) cambiaron `skills/story-implement/SKILL.md` y
  `skills/story-implement-tasks/SKILL.md`. STORY-189 y STORY-190 cambiaron las dos `story-verify`, `story-code-review`
  y `story-acceptance`, y STORY-191 y STORY-192 cambiaron `epic-generate-all-stories`. Cada una volvió a leer, diseñar,
  probar y revisar el mismo `SKILL.md`.
- **El tamaño choca con FINVEST.** La rúbrica de S cuenta como escenario cada fila de un Scenario Outline
  (`skills/story-evaluation/SKILL.md:311`). Con `S = 1`, la fila 3 de la tabla de veredicto emite `SPLIT`
  (`skills/story-evaluation/SKILL.md:151`). STORY-190 y STORY-191 obtuvieron `S = 1` con 6 y 11 casos contando las
  filas de `Ejemplos`, que fue justo la técnica con la que la reagrupación las acotó, y sus reportes se aprobaron a
  mano. La tabla de veredicto no puede producir esos reportes. Los reportes de STORY-187, STORY-188 y STORY-193 dicen
  que la señal primaria daba 1 y subieron S a 2 por criterio propio. Además, `/story-specify` invoca `/story-split`
  ante `SPLIT` o ante `NEEDS-REFINEMENT` con `**S – Small:** 1 / 5` (`skills/story-specify/SKILL.md:205`).
- **Las historias de documentación pagan TDD.** Una historia que solo cambia Markdown pasa por `testcases.md`, la fase
  RED y la verificación de pruebas, aunque su prueba real es un grep o el gate del repositorio. EPIC-030 se implementó
  en una sola sesión, sin `design.md`, `tasks.md`, `testcases.md` ni reportes de gate. Sus 7 historias suman 285
  líneas, solo `story.md`: el recorrido completo ya se esquivó a mano.
- **`kind` no tiene un valor para la documentación.** [[prefijo-story-para-el-nivel-l1]] (ADR-0005) fijó
  `kind: feat | fix | chore | hotfix` y anticipó que «añadir un tipo nuevo en el futuro es añadir un valor al enum».

EPIC-031 dejó abiertas siete decisiones, y este ADR las cierra:

1. El umbral de costo y cómo se calcula a partir de los archivos compartidos y la complejidad del cambio.
2. Dónde y con qué forma se registra la decisión del PO sobre el tamaño.
3. Cómo cuenta S las filas de `Ejemplos` de un mismo escenario.
4. Qué cuenta como archivo de cambio de un `story.md` y con qué código se identifica la familia nueva de
   `epic-analyze`.
5. Hasta dónde llega una historia `docs` y qué pasa con un `chore` que solo cambia Markdown.
6. Dónde se declara el comando de verificación de cada tarea y cómo lo registran `implement-report.md` y
   `verify-report.md`.
7. Si este ADR reemplaza a ADR-0005 o lo complementa.

## Decisión

El desglose busca el tamaño de lote que minimiza el costo total de la épica. La superficie de cambio de cada historia
es la unidad de costo. `S – Small = 1` se concilia con ese costo por tres vías registradas, sin valores de veredicto
nuevos. `docs` es un valor nuevo de `kind`, que activa una vía ligera sin `testcases.md` ni TDD.

### Unidad de costo: archivo de cambio y complejidad

- **Archivo de cambio:** un archivo que la historia crea, modifica o borra. Se declara en una línea opcional, con
  forma fija, en la sección de notas adicionales de `story.md`:

  ```markdown
  - **Archivos de cambio:** `skills/<skill>/SKILL.md`, `docs/guides/<guía>.md`
  ```

  Las rutas son literales, relativas a `REPO_ROOT`, van entre backticks y no admiten globs. Solo cuentan las rutas de
  esa línea: las que aparecen en el contexto, los criterios de aceptación, las reglas, las notas o el fuera de alcance
  son contexto. Los artefactos de la propia historia (`changes/STORY-NNN-<slug>/`) no son archivos de cambio. Una
  historia sin esta línea no tiene superficie declarada, y las comprobaciones que la necesitan no la infieren: no
  emiten hallazgos sobre ella ni le aplican el umbral.
- **Superficie de una línea planificada (F1):** todavía no hay `story.md`. `/epic-generate-stories` infiere la
  superficie a partir de la línea y de las notas de la épica, y la escribe en el `story.md` que genera.
- **Archivos índice:** `docs/index.md`, `docs/decisions/README.md` y `CHANGELOG.md` solo registran entradas de otros
  archivos y no cuentan en ninguna comparación de superficies.
- **Complejidad del cambio**, por archivo:

  | Complejidad | Qué cambia | Ejemplos |
  |---|---|---|
  | `mecánica` | Texto que un grep verifica, sin regla nueva | Renombrado, reemplazo literal, alta o baja de un valor de una enumeración, enlaces, entradas de índice |
  | `local` | Una regla, un paso o una sección dentro del archivo, sin cambiar lo que otros archivos leen de él | Una regla de redacción, un paso interno de un skill |
  | `estructural` | Un contrato que leen otros archivos, o una pieza nueva del harness | Estado, campo de frontmatter, formato de artefacto, veredicto, interfaz de script, paso de orquestación, script o prueba nuevos |

### Criterios de desglose por costo total

Cinco criterios gobiernan el desglose. `/epic-generate-stories` y `/epic-generate-all-stories` los aplican a las
líneas F1 antes de asignar IDs, `/story-split` los aplica a su corte antes de escribir, y `/epic-analyze` aplica C-1 a
las historias hijas.

- **C-1 — Superficie de cambio:** dos historias que comparten un archivo de cambio que no es índice, con complejidad
  local o estructural en ambas, se fusionan, salvo que la historia fusionada supere el umbral de tamaño. Compartir
  solo cambios mecánicos no obliga a fusionar, porque no hay nada que volver a diseñar.
- **C-2 — Independencia:** un corte viola C-2 en dos casos. El primero, cuando una de las partes, entregada sola,
  deja el repositorio en un estado que ninguna versión publicada tendría, como un estado sin ejecutor o un contrato a
  medio cambiar. El segundo, cuando necesita un andamiaje que retira otra historia hermana, como un valor, una
  compatibilidad o un aviso transitorios.
- **C-3 — Micro-historia:** una historia es una micro-historia si sus cambios son solo mecánicos, o si tiene ≤ 2
  criterios de aceptación y un único archivo de cambio que no es índice. Se fusiona con la hermana con la que comparte
  superficie, o, si no la hay, con la que cubre el mismo criterio de salida. No se divide por «complejidad de
  criterios»: los casos parecidos van como filas de un mismo Esquema del escenario.
- **C-4 — Documentación que se valida en conjunto:** las piezas de Markdown que verifica un mismo comando (el mismo
  grep de un criterio de salida o el mismo gate) van en una sola historia.
- **C-5 — Objetivos mezclados:** si las historias de una épica forman dos o más grupos que no comparten archivos de
  cambio, criterios de salida ni smoke tests, cada grupo se podría liberar solo. En ese caso, se avisa de que la épica
  mezcla objetivos y se sugiere separarla. Es un aviso: no fusiona historias ni bloquea la generación.

### Tamaño de historia: conteo de S, umbral y conciliación

- **Conteo de S:** un Esquema del escenario con `Ejemplos` cuenta como **un** escenario, y sus filas son datos de ese
  escenario. Las filas solo cuentan para la señal de alerta (una tabla de ≥ 4 filas): pueden bajar S un nivel como
  máximo respecto del que da el número de escenarios, y nunca producen `S = 1` por sí solas. Cada escenario
  independiente, con su propio `Cuando`, cuenta como uno. S sigue midiendo el tamaño: FINVEST no se relaja.
- **Umbral de tamaño:** una historia supera el umbral si su superficie declarada tiene **más de 5 archivos `SKILL.md`**
  o **más de 20 archivos de cambio que no son índice**, contando en ambos casos solo los cambios de complejidad local o
  estructural. Se calibró con el máximo observado en `changes/archive/`: STORY-189 y STORY-190 cambiaron 5 `SKILL.md`
  cada una, y STORY-190 cita 22 rutas de todas las complejidades en su `implement-report.md`. El umbral solo se revisa
  con un ADR nuevo.
- **Conciliación de `S – Small = 1`:** `story-evaluation` evalúa las tres vías siempre que S vale 1 y registra en
  `finvest-evaluation-report.md` la primera que aplica, con la línea
  `**Conciliación de tamaño (ADR-0024):** <vía> — <evidencia>`. La conciliación solo cambia el veredicto cuando
  aplicaría la fila 3. En ese caso, la fila 3 no aplica, el score de S se conserva y el veredicto sale de las filas
  siguientes de la tabla. No se crean valores de veredicto: el vocabulario sigue siendo el de
  [[validation-contract-policy]] (G-03).

  | Vía | Condición | Dónde se registra | Escritor |
  |---|---|---|---|
  | Umbral | La superficie declarada no supera el umbral de tamaño | Solo en `finvest-evaluation-report.md`, con los conteos | `story-evaluation` |
  | Excepción documentada | `story.md` nombra el criterio (C-1 a C-4) que violaría cualquier corte | Línea `Tamaño (ADR-0024)` de `story.md` y, citada, en el reporte | `story-split`, cuando propone no dividir y el humano confirma, o el autor a mano |
  | Decisión del PO | El PO decide conservar la historia entera; vale también por encima del umbral | Línea `Tamaño (ADR-0024)` de `story.md` y, citada, en el reporte | Solo el PO, a mano |

  La línea de `story.md` va en la sección de notas adicionales, con una de estas dos formas fijas:

  ```markdown
  - **Tamaño (ADR-0024):** excepción C-<n> — <motivo> (<YYYY-MM-DD>)
  - **Tamaño (ADR-0024):** decisión del PO — <motivo> (<YYYY-MM-DD>)
  ```

  Si no aplica ninguna vía, la fila 3 emite `SPLIT`, como ahora.
- **`/story-specify`** no invoca `/story-split` cuando el reporte registra una conciliación de tamaño.
- **`/story-split`** evalúa C-1 a C-4 sobre el corte que propone antes de escribir. Si el corte viola alguno de esos
  criterios, propone no dividir, nombra el criterio y no crea archivos sin confirmación humana.

### Tipo `docs` y su vía ligera

- **Valor nuevo:** `kind: feat | fix | chore | hotfix | docs`. La rama de una historia `docs` es
  `docs/<STORY-NNN>-<slug>`, y el prefijo de Conventional Commits, `docs:`. `/epic-ship` ya clasifica como `Changed` un
  `kind` que no conoce (`skills/epic-ship/references/release-content.md:35`), así que no cambia.
- **ADR-0005 se complementa, no se reemplaza.** Su decisión, que el prefijo del ID nombra el nivel y que el tipo vive en
  `kind` y en la rama, sigue vigente. Este ADR solo añade un valor a la enumeración, como ADR-0005 anticipó. ADR-0005
  sigue en `ACCEPTED`, sin cambios.
- **Límite de una historia `docs`:** solo crea, modifica o borra archivos `*.md` que estén fuera de `skills/`,
  `docs/templates/`, `docs/guardrails/` y `docs/policies/`. Esos cuatro directorios guardan el Markdown que los skills
  leen como contrato en tiempo de ejecución. Una historia `docs` nunca cambia scripts, pruebas, `evals.json`,
  configuración (`*.json`, `*.yaml`), `package.json` ni workflows de CI.
- **Activación única:** la vía ligera se activa solo con `kind: docs`. Un `chore`, o cualquier otro valor, sigue el
  recorrido completo aunque solo cambie Markdown. `/story-creation` y `/epic-generate-stories` proponen `docs` cuando
  toda la superficie declarada cae dentro del límite. Las historias que ya existen no se reclasifican.
- **PLAN:** `/story-plan` ejecuta `story-design → story-tasking → story-analyze`, sin `story-testcases`, y no genera
  `testcases.md`. Cada tarea de `tasks.md` declara al final de su línea su comando de verificación, con esta forma
  fija:

  ```markdown
  Verificación: `<comando>` → <resultado esperado>
  ```

  El comando no modifica archivos y se ejecuta desde `REPO_ROOT`. Puede ser un `grep`, un `git diff --quiet`, un script
  de verificación del repositorio o el gate (`npm run verify:repository`). El resultado esperado es un conteo, un código
  de salida o un texto literal. `/story-analyze` aprueba la planificación sin `testcases.md` y registra como ERROR una
  tarea sin comando de verificación. `docs/guardrails/dod-story-plan.md:23` ya admite `tasks.md` sin `testcases.md`.
- **IMPLEMENT:** `/story-implement-tasks` no genera pruebas. Aplica cada tarea, ejecuta su comando de verificación y
  registra el resultado en la tabla «Verificación por tarea» de `implement-report.md`, con las columnas
  `Tarea | Comando | Esperado | Obtenido | Estado`. Una tarea cuyo comando no da el resultado esperado no está
  terminada. `/story-implement` no ejecuta la fase RED ni genera pruebas: aplica las tareas y usa sus comandos como
  comprobación.
- **Salida de la vía ligera:** si una tarea cambia un archivo fuera del límite de `docs`, el ejecutor emite un aviso
  con la tarea y el archivo. Desde esa tarea aplica el recorrido completo: TDD y, sin `testcases.md`, el fallback
  actual que genera las pruebas desde `story.md` y `design.md` (`skills/story-implement/SKILL.md:434`). El aviso queda
  en `implement-report.md`. El ejecutor no cambia `kind`, porque no es su escritor (principio 13 de la constitución):
  el aviso pide al autor que lo corrija.
- **VERIFY:** `/story-verify` vuelve a ejecutar los comandos que declara `tasks.md` y los usa como evidencia. Registra
  cada comando con su resultado en `verify-report.md`, y emite `APPROVED` solo si todos dan el resultado esperado.
- **CODE-REVIEW y ACCEPTANCE** no cambian: la vía ligera solo omite `testcases.md` y el TDD.

### Aviso de sobre-desglose en `epic-analyze`

`/epic-analyze` gana la familia de hallazgos **DES** (desglose):

| Código | Severidad | Condición | Elemento | Ubicación | Recomendación |
|---|---|---|---|---|---|
| DES-01 | WARNING | Un archivo de cambio que no es índice aparece en la línea `Archivos de cambio` de dos o más historias hijas que siguen en `changes/` | Ruta del archivo | `<ruta del story.md>:<línea>` de cada historia | Reagrupar las historias antes de planificar (C-1 de ADR-0024) |

Se emite un hallazgo por archivo, no uno por pareja de historias. DES-01 no modifica `epic.md` ni los `story.md`, y no
cambia las reglas de las familias INT, SAL y MAD. En el orden determinista de hallazgos, `DES-` precede a `INT-`.

### Reparto entre las historias de EPIC-031

- **Historia del ADR:**
  - **Plantilla de historia:** añade `docs` a la enumeración de `kind` y las dos líneas opcionales de notas
    adicionales en las dos copias, `docs/templates/story-template.md` y
    `skills/story-creation/assets/story-template.md`, que siguen siendo idénticas. La línea `Archivos de cambio` se
    anota con `escritor: defecto · autoría manual`, y la línea `Tamaño (ADR-0024)` con `escritor: autoría manual`.
  - **Resto de documentos:** admiten `docs` la constitución, `domain.md` (BR-007), `domain-story-lifecycle` (etapas
    `PLAN` e `IMPLEMENT`), NFR-009, `README.md`, las guías (`flight-leves-model`, `branching-strategy-sddf-git-flow`,
    `organization-of-artifacts` y `skill-structural-pattern`), `/story-creation` y `/header-aggregation`.
- **Revisión del desglose:** cambia la línea de `kind` de `/epic-generate-stories` y `/epic-generate-all-stories`, y
  aplica C-1 a C-5 sobre las líneas F1.
- **Conciliación del tamaño:** cambia `/story-evaluation`, `/story-split` y `/story-specify`. Además, añade
  `story-split` a la anotación `escritor:` de la línea `Tamaño (ADR-0024)` de la plantilla.
- **Sobre-desglose:** añade DES-01 a `/epic-analyze`.
- **Planificación de historias `docs`:** cambia `/story-plan`, `/story-tasking` y `/story-analyze`.
- **Implementación y verificación de historias `docs`:** cambia `/story-implement-tasks`, `/story-implement` y
  `/story-verify`.

## Rationale

- **Curva en U del tamaño de lote:** el costo de transacción por historia es alto y fijo (≈ 1.000–1.270 líneas de
  artefactos y una puerta por etapa), mientras que el costo de mantener un lote más grande es bajo en un harness de
  Markdown versionado, donde cada cambio se revisa y se revierte. El óptimo está en historias más grandes que las que
  produce un desglose guiado solo por INVEST.
- **El archivo de cambio sirve en los tres momentos.** Se puede declarar antes de implementar y sirve igual para
  generar, dividir y analizar. Declararlo en una línea explícita evita los falsos positivos que darían las referencias
  de contexto.
- **Tres niveles de complejidad bastan.** Separan el cambio que se puede compartir sin costo, el mecánico, del que
  obliga a rediseñar y revisar de nuevo.
- **El umbral sale de datos medidos del harness.** Las cifras de otras herramientas son estimaciones (restricción de
  la intención de EPIC-031).
- **Conciliar sin relajar.** S sigue midiendo el tamaño, y las tres vías van de la automática a la humana. Todas
  quedan escritas y ninguna crea un valor de veredicto, lo que respeta G-03 ([[contrato-de-validacion]], ADR-0015).
  Contar un Esquema como un escenario alinea la rúbrica con la técnica que recomienda C-3.
- **Una nota de forma fija, no una clave de frontmatter.** No amplía el esquema canónico
  ([[NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos]], `header-aggregation`, §8 de la constitución) para un
  dato que casi siempre falta y que leen dos skills. Una sola línea cubre la excepción y la decisión del PO, y
  [[escritor-en-templates-de-autoria-manual]] (ADR-0012) admite `autoría manual` como escritor.
- **Un límite de `docs` por ubicación.** Es determinista, porque se comprueba con la ruta, y coincide con lo que ya
  tiene su propia prueba: los skills, con sus evals (principio 11); los scripts, con pruebas unitarias; y las
  plantillas, el DoD y las policies, como contratos que los skills leen en tiempo de ejecución.
- **Una sola activación.** El recorrido de la historia se puede predecir leyendo su `story.md`, y los ejecutores no
  tienen que inferirlo del diff.
- **Salir de la vía ligera por el fallback existente.** No añade estados ni retrocesos al pipeline
  ([[workflows-sin-estados-buffer]], ADR-0022).

## Alternativas consideradas

- **Una clave de frontmatter para la decisión de tamaño (`size-decision`):** descartada porque amplía el esquema
  canónico, NFR-009 y `header-aggregation` para un dato opcional que solo leen `story-evaluation` y `story-specify`.
- **Inferir los archivos de cambio de las rutas citadas en los criterios de aceptación o de los skills que nombra el
  «Quiero»:** descartada porque da falsos positivos con las referencias de contexto y falsos negativos en las historias
  que nombran el skill por su comando.
- **Un umbral por número de criterios de aceptación o de escenarios:** descartada porque mide el texto, no el costo.
  Las 14 historias medidas de EPIC-28 y EPIC-029 tienen de 2 a 5 criterios de aceptación, con superficies de 0 a 5
  `SKILL.md`.
- **Un umbral por líneas de diff estimadas:** descartada porque el diff no se conoce antes de implementar, y el costo
  fijo medido no depende de él.
- **Quitar la fila 3 de la tabla de veredicto o relajar la rúbrica de S:** descartada porque la intención de EPIC-031
  exige no relajar FINVEST.
- **Un veredicto nuevo (`APPROVED-WITH-EXCEPTION`):** descartada porque viola el vocabulario cerrado (G-03).
- **Seguir contando las filas de `Ejemplos` como escenarios:** descartada porque castiga la técnica que recomienda C-3
  y ya obligó a aprobar a mano los reportes de STORY-190 y STORY-191.
- **Activar la vía ligera por el diff (si solo cambia Markdown), sin un `kind` nuevo:** descartada porque el ejecutor
  tendría que inferir el recorrido, y `story.md` no lo declararía.
- **Que un `chore` que solo cambia Markdown use la vía ligera:** descartada porque crea dos condiciones de activación,
  y `chore` dejaría de predecir el recorrido.
- **Que `docs` admita todo el Markdown salvo los `SKILL.md`:** descartada porque las plantillas, el DoD, las policies
  y los `references/` de los skills son contratos en tiempo de ejecución, y sus cambios los prueban evals o pruebas.
- **Reemplazar ADR-0005:** descartada porque su decisión no cambia. Añadir un valor a `kind` es lo que él mismo
  anticipó.
- **Reclasificar como `docs` las historias existentes:** descartada porque son registros históricos.
- **Que el ejecutor cambie `kind` al salir de la vía ligera:** descartada porque los ejecutores no son escritores de
  `kind` (principio 13).
- **Declarar el comando de verificación en `design.md` o en `testcases.md`:** descartada porque `design.md` describe el
  diseño y no se ejecuta, y `testcases.md` es justamente lo que la vía ligera omite. `tasks.md` es la unidad que el
  ejecutor recorre.
- **Un skill que fusione historias ya creadas:** descartada en este ADR. Después de asignar IDs, la reagrupación sigue
  siendo manual, como en EPIC-029, y DES-01 solo avisa.

## Consecuencias

**Positivas:**

- Menos historias por épica, y menos veredictos `SPLIT` aprobados a mano.
- Las historias `docs` no pagan `testcases.md` ni el TDD, y se verifican con lo que de verdad las prueba.
- Una sola definición de superficie y de criterios sirve para generar, dividir y analizar historias.
- El cambio es aditivo: `docs` es un valor nuevo y los demás tipos conservan su recorrido. Basta una versión menor.
- Las demás historias de EPIC-031 aplican una sola decisión y no reabren el umbral, la conciliación ni el contrato de
  la vía ligera en su `design.md`.

**Negativas / trade-offs:**

- Sin la línea `Archivos de cambio`, una historia no tiene umbral ni DES-01. El aviso depende de que los autores la
  declaren.
- Clasificar la complejidad de un cambio exige criterio. La frontera entre `local` y `estructural` puede discutirse.
- El umbral se calibró con 14 historias de 2 épicas. Si los datos nuevos lo contradicen, hace falta un ADR que lo
  reemplace.
- En la vía ligera, un comando de verificación débil aprueba una tarea mal hecha: la calidad del comando queda en
  manos de `story-tasking` y de la revisión.
- Las historias más grandes tienen un `design.md` y una revisión más largos. Reducir `design.md` queda para una épica
  futura.
- Una historia que sale de la vía ligera termina con evidencia mixta: comandos para unas tareas y pruebas para otras.

## Referencias

- [[EPIC-031-optimizar-desglose-de-epicas]] — épica que origina la decisión (`epic.md` e `intent.md`)
- [[prefijo-story-para-el-nivel-l1]] — ADR-0005, enumeración de `kind` que este ADR amplía sin reemplazarla
- [[escritor-en-templates-de-autoria-manual]] — ADR-0012, anotación `escritor: autoría manual`
- [[contrato-de-validacion]] — ADR-0015, vocabulario cerrado de veredictos
- [[workflows-sin-estados-buffer]] — ADR-0022, pipeline de historia sin estados de rework
- [[separar-changes-de-specs]] — ADR-0023, layout de `changes/` y `changes/archive/` donde se midieron los datos
- [[NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos]] — frontmatter canónico y valores de `kind`
- [[validation-contract-policy]] — G-03, vocabulario cerrado
- [[domain-story-lifecycle]] — etapas `PLAN` e `IMPLEMENT` que recorre la vía ligera
- [[flight-leves-model]] — «Tipos de Story»
- [[EPIC-029-eliminar-estados-buffer]] y [[EPIC-030-separar-changes-de-specs]] — épicas de las que salen los datos de
  calibración
- [[STORY-190-directivas-de-correccion-desde-verify-y-acceptance]] y
  [[STORY-191-valor-legado-durante-la-ventana-de-transicion]] — veredictos `SPLIT` aprobados a mano
