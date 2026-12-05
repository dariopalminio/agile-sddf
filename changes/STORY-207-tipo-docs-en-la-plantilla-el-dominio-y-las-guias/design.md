---
alwaysApply: false
type: design
id: STORY-207
slug: STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias-design
title: "Design: Tipo docs en la plantilla, el dominio y las guías"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-207
created: 2026-11-28
updated: 2026-11-28
related:
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias]]

## Context

ADR-0024 (`docs/decisions/ADR-0024-desglose-por-costo-total-y-tipo-docs.md`, `ACCEPTED`) añade `docs` a `kind`, fija el
límite de una historia `docs` (solo `*.md` fuera de `skills/`, `docs/templates/`, `docs/guardrails/` y
`docs/policies/`), su activación única con `kind: docs` y dos líneas de forma fija para las notas de `story.md`:
`Archivos de cambio` y `Tamaño (ADR-0024)`. Su sección «Reparto entre las historias de EPIC-031» asigna a esta historia
(«historia del ADR») la plantilla y el resto de los documentos que enumeran `kind`.

**Estado medido el 2026-11-28** con el grep de AC-1 (que excluye `skills/epic-generate-stories` y
`skills/epic-generate-all-stories`, de STORY-202): devuelve **13 líneas en 11 archivos**, ninguna con `docs`:

| Archivo | Línea(s) | Contenido actual |
|---|---|---|
| `README.md` | 518 | Guía de migración desde 1.x: «Añade o revisa el campo `kind` … (`feat`, `fix`, `chore` u `hotfix`)» |
| `docs/constitution.md` | 178, 187 | §7 (tipo en `kind`) y §8 (bloque YAML `kind: feat \| fix \| chore \| hotfix`) |
| `docs/domains/domain.md` | 161 | BR-007 |
| `docs/guides/branching-strategy-sddf-git-flow.md` | 68 | Nombres de ramas `<kind>/<story-id>-<slug>` |
| `docs/guides/organization-of-artifacts.md` | 107 | Campos opcionales recomendados |
| `docs/guides/skill-structural-pattern.md` | 111, 120 | Espejo de §7 y §8 de la constitución |
| `docs/requirements/non-functional/NFR-009-…md` | 21 | Descripción del frontmatter canónico |
| `docs/templates/story-template.md` | 5 | `kind: <feat \| fix \| chore \| hotfix>` |
| `skills/story-creation/assets/story-template.md` | 5 | Ídem (copia idéntica, verificado con `diff`) |
| `skills/header-aggregation/SKILL.md` | 23 | Esquema canónico `kind: <feat \| fix \| chore \| hotfix \| functional \| non-functional>` |
| `skills/story-creation/SKILL.md` | 249 | `kind: feat` por defecto; pregunta por `fix`, `chore`, `hotfix` |

Tras la implementación, el grep devuelve **15 líneas**, todas con `docs`: en `skills/story-creation/SKILL.md`, la
línea 249 se reemplaza por la pregunta fija de D-6, y se suman la línea del resumen de D-6 y la fila 1 de D-5, que
también enumeran los tipos (contratos 1 y 2).

Otros puntos de partida verificados:

- `docs/guides/flight-leves-model.md:40-47` — «Tipos de Story» define Feat, Fix, Chore y Hotfix; no define Docs.
- `docs/domains/domain-story-lifecycle.md:133-134` — las filas `PLAN` e `IMPLEMENT` de la tabla de estados (§5)
  describen solo el recorrido completo (`testcases.md`, TDD Rojo-Verde-Refactor).
- `docs/guides/branching-strategy-sddf-git-flow.md:71` ya nombra `docs:` en Conventional Commits.
- La sección de notas de la plantilla (`docs/templates/story-template.md:77-81`) tiene cuatro líneas de ejemplo
  (`Dependencia`, `Supuesto`, `Notas UX/UI`, `Datos de prueba`) y la anotación de sección `escritor: defecto · …`.
- `skills/header-aggregation/SKILL.md` preserva los campos existentes y deriva `kind: feat` solo «si falta» (tabla del
  Paso 2); no necesita una regla nueva para conservar `kind: docs`.
- `skills/story-creation/evals/evals.json` (v1.1.0, TC-001…TC-005) y `skills/header-aggregation/evals/evals.json`
  (v1.2.0, TC-001…TC-005) usan el esquema `id · name · type · description · input · expected{contains, not_contains} ·
  threshold`.
- Ningún script ni prueba valida la enumeración de `kind` (`grep -rn hotfix scripts test` sin resultados). Las copias de
  runtime (`.claude/skills/`, `.github/skills/`) no están versionadas: son salida de `agile-sddf install`.

## Goals / Non-Goals

**Goals:**

- Que cada línea que devuelve el grep de AC-1 nombre `docs`, sin cambiar el significado de `feat`, `fix`, `chore` y
  `hotfix` (Regla-1, CNF-2). // satisface: AC-1
- Definir el tipo Docs en «Tipos de Story» con su límite y su activación única (Regla-2). // satisface: AC-1
- Describir la vía ligera en las filas `PLAN` e `IMPLEMENT` de `domain-story-lifecycle`. // satisface: AC-1
- Añadir `docs` y las dos líneas opcionales de ADR-0024 a las dos copias de la plantilla, idénticas (Regla-5).
  // satisface: AC-2
- Que `/story-creation` ofrezca siempre `docs` y lo proponga solo cuando toda la superficie identificada cae dentro del
  límite (Regla-4). // satisface: AC-3, AC-4
- Escribir los evals antes que los `SKILL.md` (CNF-1) y mantener el gate verde (CNF-3).

**Non-Goals:**

- La línea de `kind` de `epic-generate-stories` y `epic-generate-all-stories` (STORY-202).
- Añadir `story-split` a la anotación `escritor:` de `Tamaño (ADR-0024)` (STORY-203).
- Que `story-plan`, `story-tasking`, `story-analyze`, `story-implement-tasks`, `story-implement` y `story-verify`
  recorran la vía ligera (STORY-205 y STORY-206).
- Editar ADR-0024 o ADR-0005; reclasificar historias existentes; editar `changes/archive/` o entradas anteriores de
  `CHANGELOG.md`.
- Reinstalar las copias de runtime: no son fuente ni están versionadas.

## Decisions

### D-1 — Forma de la enumeración: `docs` al final, sin reordenar // satisface: AC-1, AC-2

Cada enumeración añade `docs` como último valor de las cuatro historias: `feat | fix | chore | hotfix | docs` en las
líneas con barras, `` `feat`, `fix`, `chore`, `hotfix` o `docs` `` en prosa, y `feat/`, `fix/`, `chore/`, `hotfix/` o
`docs/` en la guía de ramas. En `header-aggregation` el valor va tras `hotfix` y antes de los de requisito:
`<feat | fix | chore | hotfix | docs | functional | non-functional>`.

- **Rechazada — orden alfabético (`chore | docs | feat | …`):** cambia la lectura de las cuatro existentes y rompe la
  forma literal que exige AC-2 (`feat | fix | chore | hotfix | docs`).
- **Rechazada — una nota aparte («y `docs`, ADR-0024») en lugar de ampliar la enumeración:** deja dos fuentes para el
  mismo enum y obliga al lector a combinarlas.

### D-2 — Las dos líneas opcionales de la plantilla // satisface: AC-2

En la sección `## 🔗 Notas adicionales …` de la plantilla se añaden, al final de las cuatro líneas de ejemplo, dos
líneas con la forma fija de ADR-0024 y una anotación de línea en comentario HTML, como las anotaciones de sección
existentes:

| Línea | Placeholder | Anotación |
|---|---|---|
| `- **Archivos de cambio:**` | `` `<ruta/relativa/a/REPO_ROOT>`, `<otra/ruta>` `` — rutas literales entre backticks, sin globs; solo los archivos que la historia crea, modifica o borra (ADR-0024) | `<!-- línea opcional · escritor: defecto · autoría manual -->` |
| `- **Tamaño (ADR-0024):**` | `excepción C-<n> \| decisión del PO — <motivo> (<YYYY-MM-DD>)` | `<!-- línea opcional · escritor: autoría manual -->` |

El comentario de `kind` (línea 5) conserva sus escritores y añade al final «· `docs` activa la vía ligera
(ADR-0024)». La línea `kind` queda `kind: <feat | fix | chore | hotfix | docs>   # escritor: … — tipo de historia;
determina el prefijo de rama; docs activa la vía ligera (ADR-0024)`.

- **Rechazada — anotar las dos líneas en el comentario de la sección:** la sección tiene sus propios escritores
  (`story-refine`, `story-split`, `epic-refine`); mezclarlos haría ilegible quién escribe cada línea y AC-2 exige la
  anotación de cada línea.
- **Rechazada — claves de frontmatter (`change-files`, `size-decision`):** ADR-0024 ya la descartó (amplía NFR-009 y
  `header-aggregation`).

### D-3 — Sincronizar las dos copias de la plantilla por bytes // satisface: AC-2 (Regla-5)

Se edita `skills/story-creation/assets/story-template.md` (seed del skill dueño) y se copian sus bytes a
`docs/templates/story-template.md`. Es el mismo procedimiento de STORY-201 (D-3) y el que respeta
`memory-system scaffold`, cuya prueba compara las dos copias byte a byte (`test/memory-system.test.js:476-477`).

- **Rechazada — editar las dos copias por separado:** riesgo de divergencia (espacios, BOM, U+FEFF literal; ver
  memoria del proyecto sobre escapes Unicode).
- **Rechazada — un script de sincronización:** una sola copia por historia no lo justifica (YAGNI).

### D-4 — Archivos de cambio que identifica `/story-creation` // satisface: AC-3, AC-4

`/story-creation` identifica los archivos de cambio de la necesidad en el Paso 3 (Recopilar contexto) con esta regla
determinista: son las **rutas literales de archivo** (con extensión, relativas a `REPO_ROOT`) que la necesidad cita
como archivos a crear, modificar o borrar. Un directorio (`docs/guides/`), un glob o un skill nombrado por su comando
(`/story-split`) no identifican un archivo. Los artefactos de la propia historia (`changes/STORY-NNN-<slug>/`) no
cuentan (ADR-0024).

- **Rechazada — inferir archivos de los skills o directorios que nombra la necesidad:** ADR-0024 la descartó por
  falsos positivos y negativos.
- **Rechazada — preguntar siempre la lista de archivos:** añade una pregunta a toda historia, incluidas las `feat`
  de producto, donde no aporta; Regla-4 ya define qué hacer sin archivos identificables.

### D-5 — Regla de propuesta de `kind` // satisface: AC-3, AC-4 (Regla-2, Regla-4)

El valor propuesto se decide con una tabla de primera coincidencia:

| # | Condición | Propuesta | Motivo que se muestra |
|---|---|---|---|
| 1 | No hay archivos de cambio identificados (D-4) | el defecto actual: `feat`, o `fix` si el trabajo es una corrección, `chore` si es una tarea técnica u `hotfix` si es urgente en producción (como hoy); no propone `docs` | — |
| 2 | Algún archivo de cambio no termina en `.md`, o su ruta empieza por `skills/`, `docs/templates/`, `docs/guardrails/` o `docs/policies/` | el defecto actual | `docs no se propone: <archivo> sale del límite de docs (ADR-0024)` (primer archivo fuera del límite) |
| 3 | Todos los archivos de cambio caen dentro del límite | `docs` | `todos los archivos de cambio caen dentro del límite de docs (ADR-0024)` |

`docs` se ofrece siempre entre las opciones (AC-4: «ofrece docs entre los tipos»). El usuario puede elegir cualquier
valor; la regla solo decide la propuesta.

- **Rechazada — proponer `docs` si la mayoría de los archivos cae dentro del límite:** contradice el límite de ADR-0024
  («solo crea, modifica o borra» archivos dentro del límite).
- **Rechazada — no ofrecer `docs` cuando sale del límite:** contradice AC-4 y quita al autor una elección que es suya.

### D-6 — Forma fija de la pregunta y del resumen del tipo // satisface: AC-3, AC-4

- **Modo manual:** antes de guardar, `/story-creation` pregunta con una línea fija:
  `¿Tipo de la historia? feat | fix | chore | hotfix | docs (propuesto: <kind>)`, seguida del motivo de D-5 si lo hay.
  Una respuesta vacía acepta la propuesta.
- **Modo automático** (invocado por un orquestador, sin interacción): no pregunta y usa la propuesta.
- **En ambos modos**, el resumen final («Mostrar resumen») añade la línea
  `**Tipo de la historia:** <kind> — opciones: feat | fix | chore | hotfix | docs` y, si lo hay, el motivo de D-5.

La línea fija hace los evals deterministas: `contains` puede exigir `feat | fix | chore | hotfix | docs` y
`kind: docs` o `kind: feat` sin depender de la redacción libre.

- **Rechazada — pregunta en redacción libre (como hoy):** los evals no podrían comprobar que se ofrece `docs`.
- **Rechazada — preguntar también en modo automático:** rompe el contrato «reporta resultado sin interacción» de los
  modos de ejecución del skill.

### D-7 — `/story-creation` escribe la línea `Archivos de cambio` // satisface: AC-3 (resuelve el Supuesto de story.md)

Cuando D-4 identifica al menos un archivo, `/story-creation` escribe en `## 🔗 Notas adicionales …` la línea
`- **Archivos de cambio:** ` + las rutas, entre backticks, separadas por `, `, en el orden en que la necesidad las cita.
Sin archivos identificados, omite la línea. **Nunca** escribe la línea `Tamaño (ADR-0024)` (su escritor es la autoría
manual) y omite ambas líneas de ejemplo cuando no tienen contenido, como ya hace con las secciones `*(si aplica)*`.

Es el valor de `escritor: defecto` de D-2: deja declarada la superficie con la que propuso el tipo, de modo que
`epic-analyze` (DES-01) y el umbral de `story-evaluation` la puedan leer.

- **Rechazada — no escribirla nunca y dejarla a la autoría manual:** `kind: docs` quedaría sin la superficie que lo
  justifica y la anotación `escritor: defecto` no tendría escritor real.
- **Rechazada — escribirla solo cuando propone `docs`:** una historia `feat` con superficie conocida también la
  necesita para DES-01 y el umbral; la regla «si hay archivos, se escribe» es más simple.

### D-8 — `header-aggregation`: solo la enumeración, más un eval de preservación // satisface: AC-1 (Regla-1)

Cambia la línea 23 del esquema canónico (D-1). La derivación de la tabla del Paso 2 (`feat` si falta) no cambia:
`docs` nunca se deriva de la ruta, solo se preserva, porque `header-aggregation` no es escritor de `kind` en una
historia que ya lo tiene (principio 13) y la activación de `docs` es una decisión de autoría (ADR-0024). El eval nuevo
(D-10) comprueba que un `kind: docs` existente se conserva.

- **Rechazada — derivar `docs` cuando la historia solo cambia Markdown:** `header-aggregation` no conoce la superficie
  y ADR-0024 prohíbe inferir el recorrido.

### D-9 — Redacción de los documentos // satisface: AC-1

| Documento | Cambio |
|---|---|
| `docs/constitution.md` §7 (l. 178) y §8 (l. 187) | Enumeraciones con `docs` (D-1). En §7, tras «vive en el campo `kind`…», nada más: la definición del tipo vive en la guía de Flight Levels. |
| `docs/guides/skill-structural-pattern.md` (l. 111, 120) | Mismo texto que la constitución (es su espejo). |
| `docs/domains/domain.md` BR-007 (l. 161) | `(` `feat`, `fix`, `chore`, `hotfix`, `docs` `)`. |
| `docs/requirements/non-functional/NFR-009-…md` (l. 21) | `` (`feat` \| `fix` \| `chore` \| `hotfix` \| `docs`) ``. |
| `docs/guides/organization-of-artifacts.md` (l. 107) | `kind: feat \| fix \| chore \| hotfix \| docs` para historias. |
| `docs/guides/branching-strategy-sddf-git-flow.md` (l. 68) | `` `feat/`, `fix/`, `chore/`, `hotfix/` o `docs/` `` y una frase: «una historia `docs` usa `docs/<STORY-NNN>-<slug>`» (Regla-3). La línea 71 (`docs:`) no cambia. |
| `docs/guides/flight-leves-model.md` «Tipos de Story» | Viñeta nueva tras Hotfix: **Docs:** cambio solo de documentación: crea, modifica o borra solo archivos `*.md` fuera de `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/` (ADR-0024). Sigue una vía ligera, sin `testcases.md` ni TDD, que se activa solo con `kind: docs`: un `chore` que solo cambia Markdown sigue el recorrido completo. |
| `docs/domains/domain-story-lifecycle.md` §5, fila `PLAN` | Se añade: «Una historia `kind: docs` (ADR-0024) no genera `testcases.md`: cada tarea de `tasks.md` declara su comando de verificación (`Verificación: \`<comando>\` → <resultado esperado>`).» |
| `docs/domains/domain-story-lifecycle.md` §5, fila `IMPLEMENT` | Se añade: «Una historia `kind: docs` no ejecuta la fase RED ni genera pruebas: comprueba cada tarea con su comando de verificación.» |
| `README.md` (l. 518) | Ver D-11. |

Los archivos editados que tienen `updated:` en su frontmatter lo actualizan a la fecha de implementación. Son tres:
`docs/constitution.md`, `docs/domains/domain.md` y NFR-009. Los demás usan `date:` o no tienen ese campo, y no se
les añade.

- **Rechazada — definir Docs también en la constitución:** duplicaría la definición; la constitución solo fija que el
  tipo vive en `kind`.

### D-10 — Evals primero // satisface: AC-3, AC-4, CNF-1

Se escriben antes de cambiar los `SKILL.md`. `skills/story-creation/evals/evals.json` pasa a v1.2.0 con:

| Caso | Tipo | Necesidad (input.context) | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-006 | happy-path | Reescribir `docs/guides/branching-strategy-sddf-git-flow.md` y `docs/guides/organization-of-artifacts.md`; el usuario acepta la propuesta | `kind: docs`, `feat \| fix \| chore \| hotfix \| docs`, `**Archivos de cambio:**`, `` `docs/guides/organization-of-artifacts.md` `` | `kind: feat`, `Tamaño (ADR-0024)` |
| TC-007 | edge-case | Cambiar una regla de `skills/story-split/SKILL.md` | `kind: feat`, `feat \| fix \| chore \| hotfix \| docs`, `sale del límite de docs` | `kind: docs` |
| TC-008 | edge-case | Cambiar un criterio de `docs/policies/validation-contract-policy.md` | `kind: feat`, `feat \| fix \| chore \| hotfix \| docs`, `sale del límite de docs` | `kind: docs` |
| TC-009 | edge-case | Mejorar «la documentación de ramas» sin citar archivos | `kind: feat`, `feat \| fix \| chore \| hotfix \| docs` | `kind: docs`, `**Archivos de cambio:**` |

`skills/header-aggregation/evals/evals.json` pasa a v1.3.0 con:

| Caso | Tipo | Input | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-006 | happy-path | `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md`, frontmatter parcial con `kind: docs` (faltan `id`, `substatus`, `parent`, `created`, `updated`); elección «Sobrescribir con propuesta» | `kind: docs`, `STORY-903`, `Frontmatter aplicado` | `kind: feat` |

El fixture nuevo se crea junto a `STORY-902-fixture-con-frontmatter` (mismo `repo_root` y `sddf.config.yaml`). Ver
CR-001. Los evals se ejecutan a mano (`npm run test:eval -- story-creation` y `-- header-aggregation`, principio 14).

- **Rechazada — reutilizar el fixture STORY-902 cambiando su `kind`:** TC-002 depende de que le falte `kind`.
- **Rechazada — un solo caso de story-creation con varias necesidades:** el runner evalúa una salida por caso; mezclar
  necesidades haría ambiguo qué `kind: feat` corresponde a cuál.

### D-11 — `README.md:518` (guía de migración desde 1.x) // satisface: AC-1

Se conserva la enumeración y se nombra `docs` con su restricción:
«Añade o revisa el campo `kind` de cada historia (`feat`, `fix`, `chore` u `hotfix`; `docs` no se asigna a las
historias migradas, ADR-0024).» Las historias que se migran desde 1.x son historias existentes, que ADR-0024 no
reclasifica.

- **Rechazada — añadir `docs` como un valor más:** invitaría a reclasificar historias migradas, contra ADR-0024.
- **Rechazada — dejar de enumerar y remitir a la plantilla:** saca la línea del grep, pero la guía pierde la lista que
  el lector necesita para revisar `kind` en un paso manual.

### D-12 — `CHANGELOG.md` no se edita en esta historia // satisface: CNF-2

`/epic-ship` escribe el bloque de la épica con una viñeta por historia, clasificada por `kind`. ADR-0024 trata
`CHANGELOG.md` como archivo índice y no figura en `Archivos de cambio`.

- **Rechazada — una entrada manual en `## [Unreleased]` (como STORY-201):** se duplicaría con el bloque que escribe
  `epic-ship` para EPIC-031.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Seed de la plantilla de historia | modificar | `skills/story-creation/assets/story-template.md` | AC-2 |
| Plantilla del proyecto | modificar (copia por bytes del seed, D-3) | `docs/templates/story-template.md` | AC-2 |
| Identificación de archivos, propuesta de `kind`, pregunta y línea `Archivos de cambio` | modificar (Paso 3, Paso 7 «Completar frontmatter» y «Mostrar resumen») | `skills/story-creation/SKILL.md` | AC-1, AC-3, AC-4 |
| Evals del tipo `docs` | modificar (TC-006…TC-009, v1.2.0) | `skills/story-creation/evals/evals.json` | AC-3, AC-4, CNF-1 |
| Esquema canónico | modificar (l. 23) | `skills/header-aggregation/SKILL.md` | AC-1 |
| Eval de preservación de `kind: docs` | modificar (TC-006, v1.3.0) | `skills/header-aggregation/evals/evals.json` | AC-1, CNF-1 |
| Fixture de eval (CR-001) | crear | `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md` | CNF-1 |
| Constitución §7 y §8 | modificar | `docs/constitution.md` | AC-1 |
| BR-007 | modificar | `docs/domains/domain.md` | AC-1 |
| Filas `PLAN` e `IMPLEMENT` | modificar | `docs/domains/domain-story-lifecycle.md` | AC-1 |
| NFR-009 | modificar | `docs/requirements/non-functional/NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos.md` | AC-1 |
| Guía de migración desde 1.x | modificar (D-11) | `README.md` | AC-1 |
| «Tipos de Story» | modificar | `docs/guides/flight-leves-model.md` | AC-1, AC-4 |
| Nombres de ramas | modificar | `docs/guides/branching-strategy-sddf-git-flow.md` | AC-1 |
| Campos recomendados | modificar | `docs/guides/organization-of-artifacts.md` | AC-1 |
| Espejo de §7 y §8 | modificar | `docs/guides/skill-structural-pattern.md` | AC-1 |
| ADR-0024 | solo lectura (fuente del límite y de las formas fijas) | `docs/decisions/ADR-0024-desglose-por-costo-total-y-tipo-docs.md` | AC-1…AC-4 |

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| Plantilla → `/story-creation`, `/epic-generate-stories`, `/story-evaluation`, `/epic-analyze` | `kind ∈ {feat, fix, chore, hotfix, docs}`; las líneas `- **Archivos de cambio:**` y `- **Tamaño (ADR-0024):**` en `## 🔗 Notas adicionales …` con la forma fija de ADR-0024. | AC-2 |
| Seed ↔ `docs/templates/` | Igualdad byte a byte, UTF-8 sin BOM. | AC-2 |
| Necesidad → `/story-creation` (archivos de cambio) | Rutas literales de archivo con extensión, relativas a `REPO_ROOT`, citadas como archivos a crear/modificar/borrar (D-4). | AC-3, AC-4 |
| `/story-creation` → usuario (tipo) | Pregunta fija `¿Tipo de la historia? feat \| fix \| chore \| hotfix \| docs (propuesto: <kind>)` en modo manual; línea `**Tipo de la historia:** <kind> — opciones: feat \| fix \| chore \| hotfix \| docs` en el resumen; motivo de D-5. | AC-3, AC-4 |
| `/story-creation` → `story.md` | `kind: <elegido>`; `- **Archivos de cambio:** …` solo con archivos identificados; nunca `Tamaño (ADR-0024)`. | AC-3 |
| `kind: docs` → STORY-205 / STORY-206 | La vía ligera la recorren `story-plan`, `story-tasking`, `story-analyze`, `story-implement-tasks`, `story-implement` y `story-verify`; esta historia solo la documenta en el dominio. | AC-1 |

## Esquema de datos

Frontmatter de `story.md`: el campo `kind` admite un valor más, `docs`. Sin campos nuevos. Las dos líneas de notas
son Markdown de forma fija (ADR-0024), no datos estructurados.

## Flujos clave

### F-1 — Necesidad solo de guías (escenario principal de creación) // AC-3

1. Paso 3: D-4 identifica `docs/guides/branching-strategy-sddf-git-flow.md` y `docs/guides/organization-of-artifacts.md`.
2. Paso 7: D-5 fila 3 → propuesta `docs`; manual: pregunta fija; el usuario acepta.
3. `story.md` con `kind: docs` y `- **Archivos de cambio:** \`docs/guides/…\`, \`docs/guides/…\``; sin `Tamaño`.
4. Resumen con `**Tipo de la historia:** docs — opciones: …` y el motivo.

### F-2 — Necesidad fuera del límite (escenario alternativo) // AC-4

D-4 identifica `skills/story-split/SKILL.md` (o `docs/policies/validation-contract-policy.md`). D-5 fila 2 → propuesta
`feat` y motivo `docs no se propone: skills/story-split/SKILL.md sale del límite de docs (ADR-0024)`. `docs` sigue entre
las opciones de la pregunta y del resumen.

### F-3 — Necesidad sin archivos identificables // Regla-4, CNF-1

D-4 no identifica archivos → D-5 fila 1 → propuesta por defecto, sin motivo, sin línea `Archivos de cambio`.

### F-4 — Actualización de la documentación (escenario principal) // AC-1, AC-2

1. Editar el seed de la plantilla (D-2) y copiar sus bytes (D-3).
2. Editar los 8 documentos de D-9 y `README.md` (D-11), y `header-aggregation` (D-8).
3. Ejecutar el grep de AC-1 sin nombres de archivo y comprobar que todas las líneas nombran `docs` (contrato 1).

### F-5 — Degradación // P7

- Si `docs/templates/story-template.md` falta en un proyecto instalado, `/story-creation` usa su seed, con el mismo
  contenido.
- Si la necesidad cita rutas que no existen todavía (archivos a crear), D-4 las cuenta igual: el límite es por ruta,
  no por existencia.
- Una historia anterior sin `Archivos de cambio` sigue siendo válida: la línea es opcional y ningún consumidor de esta
  historia la exige.

### F-6 — Puntos de cambio // P6

- Un tipo nuevo de `kind` repite este patrón: enumeración (D-1), «Tipos de Story» y la tabla de D-5.
- Un cambio del límite de `docs` (nuevo ADR) solo toca la fila 2 de D-5 y la viñeta de «Tipos de Story».
- Las líneas `Archivos de cambio` y `Tamaño` tienen escritores adicionales en STORY-202 y STORY-203, que solo cambian
  la anotación `escritor:`.

## Decisiones de complejidad justificada

- **Tabla de propuesta de tres filas (D-5) en lugar de un condicional libre:** es la forma más corta que cubre los tres
  casos que fijan AC-3, AC-4 y Regla-4, y deja el motivo verificable por evals.
- **Línea fija para la pregunta y el resumen (D-6):** sin ella AC-3 y AC-4 no son verificables por `contains`.
- **Un fixture nuevo (CR-001):** no hay un fixture con `kind` existente; modificar STORY-902 rompería TC-002.
- **Sin script ni prueba unitaria nueva:** la enumeración no la consume ningún script; el grep de AC-1 y los evals la
  verifican (YAGNI).

## Contratos de verificación

Todos los comandos se ejecutan desde `REPO_ROOT` y no modifican archivos.

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Cada línea del grep de AC-1 nombra `docs` | `git grep -h -i -E "chore.{0,40}hotfix" -- README.md docs skills ':!docs/decisions' ':!docs/index.md' ':!**/evals.json' ':!skills/epic-generate-stories' ':!skills/epic-generate-all-stories' \| grep -c -v -w docs` → `0` (`-h` quita el nombre de archivo, que contiene `docs/`) | AC-1 |
| 2 | El grep devuelve 15 líneas: las 13 medidas, con `skills/story-creation/SKILL.md:249` reemplazada por la pregunta fija de D-6, más la línea del resumen de D-6 y la fila 1 de D-5 | el mismo `git grep -h …` con `\| wc -l` → `15` | AC-1 |
| 3 | «Tipos de Story» define Docs con límite y activación | `grep -c -E "^\* \*\*Docs:\*\*.*skills/.*docs/templates/.*docs/guardrails/.*docs/policies/.*kind: docs" docs/guides/flight-leves-model.md` → `1` | AC-1 |
| 4 | Filas `PLAN` e `IMPLEMENT` de la tabla de estados | `grep -c -E "^\| \`PLAN\` .*kind: docs.*testcases.md.*comando de verificación" docs/domains/domain-story-lifecycle.md` → `1`; `grep -c -E "^\| \`IMPLEMENT\` .*kind: docs.*fase RED.*comando de verificación" docs/domains/domain-story-lifecycle.md` → `1` | AC-1 |
| 5 | Línea `kind` de la plantilla | `grep -c "^kind: <feat | fix | chore | hotfix | docs>" docs/templates/story-template.md` → `1` | AC-2 |
| 6 | Líneas opcionales con su anotación | `grep -c -F "**Archivos de cambio:**" docs/templates/story-template.md` → `1` y la misma línea contiene `escritor: defecto · autoría manual`; `grep -c -F "**Tamaño (ADR-0024):**" …` → `1` con `escritor: autoría manual` | AC-2 |
| 7 | Copias idénticas | `git diff --no-index --quiet docs/templates/story-template.md skills/story-creation/assets/story-template.md` → código de salida `0` | AC-2 |
| 8 | Sin BOM ni U+FEFF en los archivos editados | `node -e` que lee cada archivo de `Componentes afectados` y falla si contiene `\uFEFF` → código de salida `0` | AC-2, CNF-3 |
| 9 | Rama `docs/` en la guía de ramas | `grep -c -F "docs/<STORY-NNN>-<slug>" docs/guides/branching-strategy-sddf-git-flow.md` → ≥ `1` | AC-1 (Regla-3) |
| 10 | Evals escritos | `node -e` sobre ambos `evals.json`: story-creation `version` `1.2.0` con TC-006…TC-009; header-aggregation `1.3.0` con TC-006 → código `0` | AC-3, AC-4, CNF-1 |
| 11 | Evals ejecutados (manual) | `npm run test:eval -- story-creation` y `npm run test:eval -- header-aggregation` → TC-006…TC-009 y TC-006 en pass | AC-3, AC-4, CNF-1 |
| 12 | Gate verde | `npm test` y `npm run verify:repository` → código `0` | CNF-3 |
| 13 | Cambio aditivo | `git diff --stat -- changes/archive` → vacío; ningún `story.md` de `changes/` cambia `kind` (`git diff -- 'changes/*/story.md' \| grep -c "^[-+]kind:"` → `0`) | CNF-2 |
| 14 | Grafo de conocimiento actualizado tras los cambios (instrucción de `AGENTS.md`) | `graphify update .` → código de salida `0` | CNF-3 |

## Risks / Trade-offs

- **[Las filas `PLAN`/`IMPLEMENT` describen la vía ligera antes de que exista]** → aceptado en el Supuesto de
  `story.md`: con `delivery-model: batch` ninguna versión publicada muestra el dominio por delante de los skills.
- **[El modelo no sigue la tabla D-5 en una necesidad ambigua]** → TC-006…TC-009 fijan los tres casos; la línea fija
  de D-6 los hace comprobables.
- **[Plantilla compartida con STORY-203]** → el cambio de STORY-203 es mecánico (anotación `escritor:`); si se
  planifica en paralelo, el segundo en implementar parte de la versión del primero.
- **[D-4 solo reconoce rutas literales]** → una necesidad que nombra un archivo sin ruta («la guía de ramas») no
  propone `docs`; el autor puede elegirlo a mano. Es el comportamiento conservador que pide Regla-4.

## Open Questions

Ninguna: las decisiones abiertas de la historia (escritor de `Archivos de cambio`, `README.md:518`) se resuelven en
D-7 y D-11.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 (D-1, D-8, D-9, D-11), AC-2 (D-2, D-3), AC-3 (D-4…D-7, D-10), AC-4 (D-5, D-6, D-10); Regla-1…5 y
  CNF-1…3 tienen contrato de verificación.
- **Ambigüedad:** «necesidad que solo cambia Markdown de `docs/guides/`» se interpreta como rutas literales (CR-002).
- **Nombres:** un solo nombre por concepto: «archivo de cambio», «límite de docs», «vía ligera», «propuesta».
- **Estructura:** sin dependencias cíclicas; la plantilla no depende de `story-creation`, y `story-creation` solo lee
  la plantilla y ADR-0024; cada componente tiene una razón de cambio.

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: el eval de `header-aggregation` (CNF-1) necesita un fixture con `kind: docs` que no figura en la línea
  `Archivos de cambio` de `story.md`: `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md`.
- **Documento afectado**: story.md
- **Acción requerida**: añadir esa ruta a `Archivos de cambio` (autoría manual). La superficie pasa a 16 archivos, 2
  `SKILL.md`: no supera el umbral de ADR-0024.

### CR-002

- **Tipo**: ambigüedad
- **Descripción**: AC-3 dice «una necesidad que solo cambia Markdown de `docs/guides/`» sin precisar cómo se identifican
  los archivos. El diseño la resuelve con rutas literales de archivo (D-4), coherente con ADR-0024 (sin globs ni
  inferencia).
- **Documento afectado**: design.md
- **Acción requerida**: ninguna en `story.md`; TC-006 fija la interpretación.

### CR-003

- **Tipo**: decisión de implementación
- **Descripción**: la fila 1 de D-5 se redactó en `skills/story-creation/SKILL.md` como «`feat`, salvo que la necesidad
  declare una corrección (`fix`), una tarea técnica (`chore`) o una urgencia en producción (`hotfix`), como hoy; no
  propone `docs`» (recomendación 1 de `analyze.md`). Fija `feat` como propuesta por defecto, como exige Regla-4, y evita
  que una necesidad de documentación sin archivos (TC-009) se proponga como `chore`. La línea sigue en el grep de AC-1
  y nombra `docs`: el contrato 2 sigue en 15.
- **Documento afectado**: design.md (D-5, fila 1)
- **Acción requerida**: ninguna.

### CR-004

- **Tipo**: decisión de implementación
- **Descripción**: además de la línea 68, la jerarquía de ramas de batch delivery de
  `docs/guides/branching-strategy-sddf-git-flow.md:35` añade `docs` (`` (`feat/`/`fix`/`chore`/`docs`) ``), porque una
  historia `docs` de una épica también cuelga de `epic/` (recomendación 2 de `analyze.md`, Regla-1). La línea no
  nombra `hotfix` y no entra en el grep de AC-1.
- **Documento afectado**: design.md (D-9, fila de la guía de ramas)
- **Acción requerida**: ninguna.
