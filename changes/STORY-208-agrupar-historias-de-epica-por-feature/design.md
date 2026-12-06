---
alwaysApply: false
type: design
id: STORY-208
slug: STORY-208-agrupar-historias-de-epica-por-feature-design
title: "Design: Agrupar las historias de la épica por feature"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-208
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-208-agrupar-historias-de-epica-por-feature]]

## Context

STORY-208 es la historia de plantilla y contrato de EPIC-032 (CS-1, CS-2 y la parte de CS-7 que toca FR-027). Origen:
mejora-024 (`.temp/propuestas-de-mejoras/mejora-024-template-epic.md`). Los términos dominio, capacidad y feature ya
están definidos en `docs/domains/glossary.md` (líneas 6, 10 y 14): esta historia los usa, no los redefine.

**Estado verificado el 2026-12-05:**

| Fuente | Estado actual |
|---|---|
| `docs/templates/epic-template.md` (43 líneas) | Sección `## Historias <!-- sección obligatoria · clave: historias · escritor: … -->` (línea 22), comentario guía de 2 líneas con F1/F2/F3 y dos ejemplos planos `- [Nombre feature N]: [descripción breve]` |
| `skills/epic-creation/assets/epic-template.md` | Copia idéntica byte a byte (verificado con `diff`; lo exige `UT-002` de `test/epic-template.test.js`) |
| `test/epic-template.test.js` | `UT-001` limita el template a **≤ 45 líneas**; `UT-003`/`UT-020` fijan `V2_HEADINGS` con `'Historias'`; `UT-003b` busca `## Historias` y exige ejemplos F1; `UT-005…UT-012` comparan la migración v1 contra el template central con los `expected.md`; `UT-006` corta la salida por `'## Historias'` (línea 217) |
| `skills/memory-system/examples/epic-template-v1/docs/specs/epics/EPIC-0{1..5}-*/expected.md` | Los cinco contienen `## Historias`: `planEpicMigration` escribe el título del template central (`epic-template.js:364`) |
| `skills/epic-format-validation/SKILL.md` | Paso 4c valida solo líneas `- ` de nivel superior (F1/F2/F3); no conoce los encabezados `###` de la sección `historias`. Tipos de defecto: `campo-faltante`, `seccion-faltante`, `formato-historias`, `formato-smoke-tests` |
| `skills/epic-analyze/SKILL.md` Paso 3 | La sección abarca hasta el siguiente `## ` y solo produce entradas de las líneas `- ` de nivel superior: un `###` ya no es entrada ni cierra la sección (comportamiento correcto, no documentado explícitamente) |
| `skills/epic-improve/scripts/epic-improve.js:479` | Un `tipo` de defecto desconocido se convierte en pregunta al PO (`poDecisions`): degradación controlada para los tipos nuevos hasta STORY-210 |
| `docs/domains/domain-epic-lifecycle.md` §9 «Estructura de `epic.md`» | Tabla de claves con `historias` → «Historias» · «Formatos F1/F2/F3»; no describe agrupamiento |
| `docs/requirements/functional/FR-027-validacion-de-formato-de-epica-gate.md` | Describe el gate sin agrupamiento |
| Lectores de la sección (`epic-analyze`, `epic-track-progress`, `epic-validate`, `story-implement`, `story-implement-tasks`, `epic-generate-stories`, `epic-generate-all-stories`, `epic-refine`) | Todos localizan la sección en `epic.md` por el **título** que el template declara para `clave: historias` |
| `changes/EPIC-*/epic.md` activas | Solo `EPIC-032`, con `## Historias` (línea 27) en lista plana |
| `docs/decisions/ADR-0005-prefijo-story-para-el-nivel-l1.md` (ACCEPTED) | Decisión 3: «La sección `## Features` de `epic.md` pasa a llamarse `## Historias`, porque lista ítems que son historias del nivel L1, no "features" genéricas» (ver CR-002) |

Stack: solo Markdown + Node.js (`node --test`) sin dependencias; los skills son instrucciones, no hay script de
`epic-format-validation`. Los destinos de runtime (`.claude/`, `.codex/`, `.github/`, `.opencode/`, `.agents/`) son
salida de `agile-sddf install` y no se editan.

## Goals / Non-Goals

**Goals:**

- La plantilla de épica (central y seed) titula «Features/Historias» la sección de clave `historias`, con dos
  encabezados de ejemplo `### <Dominio>-<Capacidad>-<Feature>:` y un comentario guía que define los cuatro términos
  y conserva F1/F2/F3 (AC-1, Regla-1, Regla-4).
- `domain-epic-lifecycle` §9 describe los encabezados de feature junto a F1/F2/F3 (AC-1).
- `/epic-format-validation` valida la forma del encabezado y que ninguna feature quede vacía, y sigue aprobando la
  lista plana (AC-2, AC-3, Regla-2, Regla-3, Regla-5).
- `/epic-analyze` lee igual la sección agrupada y la plana, con evidencia en evals (AC-2).
- FR-027 y los `evals.json` de los dos skills recogen las reglas nuevas (CS-7, parte de esta historia).

**Non-Goals:**

- `/epic-creation` y `/epic-from-project-plan` siguen escribiendo líneas planas (STORY-209 / fuera de alcance).
- `/epic-improve`, `/epic-refine` (STORY-210) y `/epic-generate-stories`, `/epic-generate-all-stories` (STORY-211)
  no cambian.
- No se migran al formato agrupado las épicas existentes; tampoco se exige que, en una sección agrupada, toda línea
  quede bajo una feature.
- No se registra dominio, capacidad ni feature en el frontmatter de `story.md`.
- `CHANGELOG.md` no se edita (lo escribe `/epic-ship`).

## Decisions

### D-1 — Texto exacto de la sección en la plantilla // satisface: AC-1 (Regla-1, Regla-4)

La sección (líneas 22–26 actuales) se reemplaza por este bloque, idéntico en `docs/templates/epic-template.md` y en
`skills/epic-creation/assets/epic-template.md`. El marcador `<!-- sección obligatoria · clave: historias · escritor: … -->`
conserva sin cambios la lista de escritores; solo cambia el título.

```markdown
## Features/Historias <!-- sección obligatoria · clave: historias · escritor: (lista actual, sin cambios) -->
<!-- Agrupa las historias bajo la feature que implementan, con un encabezado `### <Dominio>-<Capacidad>-<Feature>:` (tres partes sin guiones internos). Dominio: área funcional del producto (p. ej. Compras) · capacidad: capacidad reconocible dentro del dominio (p. ej. Gestionar pedidos) · feature: comportamiento concreto dentro de la capacidad (p. ej. Cancelar pedido) · historia: unidad de trabajo que implementa la feature. Toda feature agrupa al menos una historia; una lista sin encabezados de feature también es válida.
     Las líneas de historia, bajo una feature o sin ella, conservan los formatos F1/F2/F3 — Planificada (F1): `- [Nombre]: [desc]` · Creada (F2): `- [ ] **STORY-NNN** — [Nombre]: [desc]` · Completada (F3): `- [x] **STORY-NNN** — [Nombre]: [desc]`. epic-generate-stories asigna el ID (F1 → F2); story-implement marca [x] (F2 → F3). -->
### [Dominio]-[Capacidad]-[Feature 1]:
- [Nombre historia 1]: [descripción breve]
### [Dominio]-[Capacidad]-[Feature 2]:
- [Nombre historia 2]: [descripción breve]
```

- Los ejemplos siguen siendo F1 (lo exige `UT-003b`) y los tres formatos conservan sus subcadenas literales
  (`- [Nombre]: [desc]`, `- [ ] **STORY-NNN** — [Nombre]: [desc]`, `- [x] **STORY-NNN** — [Nombre]: [desc]`).
- Los placeholders `[Dominio]`, `[Capacidad]`, `[Feature N]` siguen la convención `[…]` del template y forman un
  encabezado válido según D-4 (tres partes no vacías y `:` final).
- Balance de líneas: la sección pasa de 5 a 7 líneas; el template queda en **45 líneas** y respeta `UT-001`.

**Alternativas rechazadas:**
- *Línea en blanco entre grupos de feature:* más legible, pero el template pasa a 46–47 líneas y obliga a relajar
  `UT-001`, que limita el tamaño desde STORY-103. Markdown no la necesita para renderizar el `###`.
- *Placeholders `<Dominio>` en lugar de `[Dominio]`:* rompe la convención de placeholders del template (`[Nombre]`,
  `[Criterio técnico verificable]`) y un `<…>` puede leerse como HTML al renderizar.
- *Comentario guía en 3 líneas:* supera las 45 líneas; se funden la definición de términos y la nota de
  transiciones existente.

### D-2 — Copias de la plantilla sincronizadas por bytes // satisface: AC-1

Se edita `docs/templates/epic-template.md` y se copia byte a byte al seed (`UT-002` lo verifica). Ninguna otra copia
fuente existe (`find skills docs -name epic-template.md -not -path "*/evals/*"` devuelve solo las dos). El template de
la fixture `skills/epic-format-validation/evals/fixtures/tc-016/` **no** se toca: es independiente del repo a propósito
(`test/run-evals.test.js`, TC-016, exige que su sección anterior a «Criterios de salida» sea `Historias`).

**Alternativas rechazadas:** *editar las dos copias por separado* (riesgo de divergir en espacios o el U+2014);
*regenerar el seed con un script* (no existe y sería maquinaria para una copia de un archivo).

### D-3 — Descripción del contrato en `domain-epic-lifecycle` §9 // satisface: AC-1 (Regla-2…Regla-5)

En «Estructura de `epic.md`»:

1. Fila `historias` de la tabla de claves: título por defecto «Features/Historias»; regla de máquina «Formatos
   F1/F2/F3 y encabezados de feature (abajo)».
2. Columna «Es contrato fijo»: añadir «el encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:` de
   `historias`».
3. Párrafo nuevo **«Encabezados de feature»**, tras la tabla de formatos F1/F2/F3, con: los cuatro términos con los
   ejemplos Compras / Gestionar pedidos / Cancelar pedido y enlace `[[glossary]]`; las reglas de forma (tres partes no
   vacías separadas por `-`, sin guiones internos, `:` final); la regla de feature no vacía; que las líneas bajo una
   feature conservan F1/F2/F3; que la lista plana y las líneas sueltas antes del primer encabezado son válidas; y que
   los lectores del índice delimitan la sección hasta el siguiente `## ` y solo leen líneas `- ` de nivel superior, de
   modo que un `###` no es historia ni cierra la sección.

**Alternativa rechazada:** *describirlo solo en el SKILL.md de `epic-format-validation`*: el propio skill declara
que F1/F2/F3 y `SMOKE-N` son contrato de dominio (§9) y que «los aplica, no los redefine»; el encabezado de feature
debe vivir en el mismo lugar.

### D-4 — Regla de forma de los encabezados de feature en `/epic-format-validation` // satisface: AC-2, AC-3 (Regla-2, Regla-3, Regla-5)

El Paso 4c se amplía en dos subreglas, sin cambiar la de líneas F1/F2/F3:

- **4c.1 — Líneas de historia** (regla actual, sin cambios). La sección abarca desde su `## <título>` hasta el
  siguiente `## ` fuera de bloques de código; los `###` no la cierran.
- **4c.2 — Encabezados de feature.** Dentro de la sección, cada línea que empieza por `### ` fuera de bloques de
  código es un encabezado de feature:
  1. **Forma:** el texto tras `### ` termina en `:` (se ignoran espacios finales); el texto previo al `:` se divide por
     el guion ASCII `-` en **exactamente tres** partes que, sin espacios en los extremos, no están vacías. Si no
     cumple → defecto `formato-feature`, corrección `### <Dominio>-<Capacidad>-<Feature>:`.
  2. **No vacía:** entre el encabezado y el siguiente `### ` o el fin de la sección debe haber al menos una línea de
     nivel superior que empiece por `- `. Si no hay ninguna → defecto `feature-sin-historias`, corrección `al menos una
     historia F1, F2 o F3 bajo la feature`.
  3. Ambas comprobaciones se aplican a todo encabezado, bien o mal formado, y son independientes.
- Una sección **sin** encabezados `###` se valida solo con 4c.1 (lista plana, Regla-5). Las líneas `- ` anteriores al
  primer encabezado se aceptan (Non-Goal de mezcla).

**Precisiones deterministas:**
- Para la regla 2 cuenta **cualquier** línea `- ` de nivel superior, también una con formato inválido: ese defecto ya lo
  reporta 4c.1 como `formato-historias`, y contarla como ausente duplicaría el diagnóstico de una misma línea.
- `####` o más no son encabezados de feature (no empiezan por `### `): no se validan, igual que hoy.
- Orden dentro de 4c: por número de línea ascendente; en la misma línea, `formato-feature` antes de
  `feature-sin-historias`.
- Ubicación: `línea <n> (## <título>)`, con el título leído del template; Encontrado: el encabezado literal entre
  comillas invertidas. En consola ambos tipos van en el bloque `Formato inválido:`.

**Alternativas rechazadas:**
- *Un solo tipo `formato-historias` para todo:* `epic-improve` (STORY-210) necesita distinguir «reescribir el
  encabezado» de «añadir o mover una historia»; un tipo por corrección le evita reanalizar.
- *Exigir que la línea bajo la feature tenga formato válido para no contar como vacía:* produce dos defectos para un
  único error de la línea (ver arriba).
- *Permitir más de tres partes uniendo las sobrantes a la feature:* el guion es el separador (Supuesto de la
  historia); aceptar `A-B-C-D` volvería ambiguo qué parte es la capacidad.

### D-5 — Tipos de defecto nuevos en el reporte // satisface: AC-3

Se añaden dos filas a la tabla de tipos del Paso 5 de `SKILL.md` y al comentario de `## Defectos` de
`assets/epic-format-validation-report-template.md`:

| Tipo | Ubicación | Encontrado | Corrección esperada |
|---|---|---|---|
| `formato-feature` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `### <Dominio>-<Capacidad>-<Feature>:` |
| `feature-sin-historias` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `al menos una historia F1, F2 o F3 bajo la feature` |

El orden de detección pasa a 4a → 4b → 4c (4c.1 y 4c.2 intercalados por línea) → 4d. La comprobación final del Paso 5
(«cada ubicación de formato debe señalar la línea física cuyo texto literal figura en `Encontrado`») se extiende a
los dos tipos nuevos. La `description` del frontmatter y la sección «What it does» del `README.md` del skill mencionan
los encabezados de feature (la `description` se mantiene breve).

**Alternativa rechazada:** *nombres en inglés (`feature-heading`)*: los tipos existentes están en español.

### D-6 — `/epic-analyze`: una aclaración en el Paso 3 y evals // satisface: AC-2 (Regla-4, Regla-5)

El comportamiento ya es correcto: la sección acaba en el siguiente `## ` y solo las líneas `- ` producen entradas. Se
añade una frase al Paso 3: «Los encabezados `### <Dominio>-<Capacidad>-<Feature>:` agrupan entradas: no son entradas,
no son líneas no reconocidas y no cierran la sección; su forma la valida `/epic-format-validation`». Así el contrato
queda explícito (P5) y un `###` nunca se reporta como nota de «línea del índice no reconocida».

**Alternativas rechazadas:** *no tocar el SKILL.md* (deja implícita una garantía de la que depende CS-6);
*añadir un hallazgo INT para encabezados mal formados* (duplicaría el gate de formato, misma razón por la que las
líneas no reconocidas no son hallazgo).

### D-7 — Evals primero (principio 11) // satisface: AC-2, AC-3

Antes de editar cada `SKILL.md`:

- `skills/epic-format-validation/evals/evals.json` (3.0.0 → **3.1.0**), cuatro casos con `template_content` del
  template nuevo (título «Features/Historias») y `epic_content` inline, mismo esquema que TC-013:
  - **TC-017** (happy-path, AC-2 agrupada): STORY-901 y STORY-902 en F2 bajo `### Compras-Gestionar pedidos-Cancelar
    pedido:`, STORY-903 bajo `### Compras-Gestionar pedidos-Consultar pedido:` → `APPROVED`, `Sin defectos.`; no contiene
    `formato-feature` ni `feature-sin-historias`.
  - **TC-018** (regression, AC-2 plana): las tres líneas sin encabezados bajo `## Features/Historias` → `APPROVED`.
  - **TC-019** (edge-case, AC-3 fila 1): el encabezado `### Compras-Gestionar pedidos-Cancelar pedido:` en la **línea
    física 20** del `epic.md` seguido directamente de otro `###` → `NEEDS-REFINEMENT`, `feature-sin-historias`,
    `línea 20`, `al menos una historia F1, F2 o F3 bajo la feature`, `defects: 1`.
  - **TC-020** (edge-case, AC-3 fila 2): `### Cancelar pedido:` en la línea 20 seguido de
    `- [ ] **STORY-901** — Cancelar pedido: el cliente anula un pedido aún no enviado` → `NEEDS-REFINEMENT`,
    `formato-feature`, `línea 20`, `### <Dominio>-<Capacidad>-<Feature>:`, `defects: 1`.
- `skills/epic-analyze/evals/evals.json` (1.8.0 → **1.9.0**), dos casos con el esquema de TC-001 (épica con
  `## Features/Historias`, STORY-901…903 F2 con `parent` a la épica y `SPECIFY/DONE`):
  - **TC-043** (happy-path): sección agrupada (dos features) → sin INT-01, INT-02, INT-03, INT-04 ni INT-06 y sin nota
    de «línea del índice no reconocida».
  - **TC-044** (regression): la misma sección en plano → mismos resultados.

Los casos se ejecutan a criterio humano (`npm run test:eval -- epic-format-validation --only TC-017`), según AGENTS.md.

**Alternativa rechazada:** *fixture en disco (como TC-016)*: los casos nuevos no necesitan reproducir un repositorio;
el esquema inline es el de la mayoría de los casos y lo valida `test/run-evals.test.js`.

### D-8 — Pruebas unitarias del template y fixtures de migración // satisface: AC-1

En `test/epic-template.test.js`:
- `V2_HEADINGS`: `'Historias'` → `'Features/Historias'` (afecta `UT-003` y `UT-020`).
- `UT-003b`: `indexOf('## Historias')` y `block('Historias')` → `Features/Historias`.
- `UT-006` (línea 217): cortar la salida migrada por `'## Features/Historias'`. Las épicas v1 de **entrada** con
  `## Historias` (líneas 201 y 250) no cambian: son el origen v1 que `V1_TITLES` (`/^historias$/i`) reconoce.
- **UT-003d** nuevo (AC-1 · STORY-208): en el bloque `Features/Historias` hay exactamente dos líneas que casan
  `^### [^-\n]+-[^-\n]+-[^-\n]+:$`, cada una seguida de una línea `- `; el comentario contiene `Compras`,
  `Gestionar pedidos`, `Cancelar pedido`, `F1`, `F2` y `F3`.
- Añadir una prueba que lea `docs/domains/domain-epic-lifecycle.md` y compruebe que §9 contiene
  `### <Dominio>-<Capacidad>-<Feature>:` y la fila `historias` con «Features/Historias» (cierra la última cláusula de
  AC-1 con una verificación automática).

Los cinco `expected.md` de `skills/memory-system/examples/epic-template-v1/docs/specs/epics/` cambian su línea
`## Historias` por `## Features/Historias`: la migración escribe el título del template vigente y `UT-005…UT-012`
comparan byte a byte. `expected-custom.md` (template personalizado con `## Features`) no cambia.

**Alternativa rechazada:** *congelar en las pruebas una copia del template v2 anterior*: las pruebas dejarían de
verificar la plantilla que se distribuye, que es justo lo que cambia esta historia.

### D-9 — `EPIC-032` adopta el título nuevo en la misma entrega // satisface: AC-2 (Regla-5) · resuelve CR-001

`changes/EPIC-032-agrupar-historias-por-feature/epic.md:27` pasa de `## Historias` a `## Features/Historias`, sin tocar
sus líneas (sigue en lista plana, válida por Regla-5). Sin este cambio, al cambiar el título del template central
`epic-format-validation` reportaría `seccion-faltante`, `epic-analyze` INT-06 y `story-implement` no encontraría la
línea de STORY-208 para marcarla `[x]`. No es una migración al formato agrupado (Non-Goal): solo alinea el título.

**Alternativas rechazadas:**
- *Alias de título declarado en el marcador del template (`alias: Historias`)* leído por todos los lectores: exige
  cambiar ~10 skills y `readTemplateContract` fuera del alcance de la épica, para proteger una sola épica activa.
- *Mantener `## Historias` en el template:* incumple AC-1.

### D-10 — FR-027 // satisface: AC-2, AC-3 (CS-7)

Se añade a la descripción: «El sistema SHALL reportar como defecto, con su número de línea, todo encabezado de feature
de la sección de historias que no tenga tres partes no vacías separadas por `-` y terminadas en `:`, y toda feature
sin al menos una línea de historia; una sección de historias sin encabezados de feature SHALL seguir siendo válida.»
Fuente: añadir `STORY-208 · EPIC-032`; `updated: 2026-12-05`. FR-025, FR-028 y FR-029 los actualizan STORY-209 y
STORY-211.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Plantilla de épica (central) | modificar | `docs/templates/epic-template.md` | AC-1 |
| Plantilla de épica (seed) | modificar (copia byte a byte) | `skills/epic-creation/assets/epic-template.md` | AC-1 |
| Contrato de `epic.md` | modificar §9 | `docs/domains/domain-epic-lifecycle.md` | AC-1 |
| Gate de formato | modificar Objetivo, 4c, Paso 5, description | `skills/epic-format-validation/SKILL.md` | AC-2, AC-3 |
| Template del reporte de formato | modificar comentario de `## Defectos` | `skills/epic-format-validation/assets/epic-format-validation-report-template.md` | AC-3 |
| README del gate | modificar «What it does» | `skills/epic-format-validation/README.md` | AC-3 |
| Evals del gate | añadir TC-017…TC-020, versión 3.1.0 | `skills/epic-format-validation/evals/evals.json` | AC-2, AC-3 |
| Gate de integridad | aclarar Paso 3 | `skills/epic-analyze/SKILL.md` | AC-2 |
| Evals de integridad | añadir TC-043, TC-044, versión 1.9.0 | `skills/epic-analyze/evals/evals.json` | AC-2 |
| Requisito del gate | modificar descripción y fuente | `docs/requirements/functional/FR-027-validacion-de-formato-de-epica-gate.md` | AC-2, AC-3 |
| Pruebas del template | modificar UT-003, UT-003b, UT-006, UT-020; añadir UT-003d y la prueba de §9 | `test/epic-template.test.js` | AC-1 |
| Fixtures de migración v1 | modificar la línea del título (×5) | `skills/memory-system/examples/epic-template-v1/docs/specs/epics/EPIC-0{1..5}-*/expected.md` | AC-1 |
| Épica activa | renombrar el título de la sección | `changes/EPIC-032-agrupar-historias-por-feature/epic.md` | AC-2 (CR-001) |
| Reglas de cruce de `epic-track-progress` | título por clave también en el seed; aclarar los `###` de la Vía A | `skills/epic-track-progress/references/story-sources.md` | AC-2 (CR-005) |
| Evals de los lectores de la sección | renombrar `## Historias` → `## Features/Historias`; versión de parche | `skills/{epic-analyze,epic-validate,epic-track-progress,epic-generate-stories,epic-generate-all-stories}/evals/evals.json` | AC-2 (CR-006) |
| Evals del escritor desde el roadmap | alinear el título esperado de TC-008 con el template; versión 2.0.1 | `skills/epic-from-project-plan/evals/evals.json` | AC-2 (CR-006, ronda 2) |

No cambian: `skills/memory-system/scripts/epic-template.js` (lee solo `## ` y escribe el título del contrato),
`skills/epic-improve/` (STORY-210), los demás lectores de la sección (ya ignoran `###` y leen el título por clave; `epic-track-progress` lo hace desde CR-005), `package.json` (no hay skill
nuevo) ni los destinos de runtime.

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| Encabezado de feature en `epic.md` | `### <Dominio>-<Capacidad>-<Feature>:` dentro de la sección de clave `historias`; tres partes no vacías separadas por `-`, sin guiones internos, `:` final | AC-1, AC-2, AC-3 |
| Fila de defecto `formato-feature` | `\| D-<n> \| formato-feature \| línea <n> (## <título>) \| \`<encabezado>\` \| ### <Dominio>-<Capacidad>-<Feature>: \|` | AC-3 |
| Fila de defecto `feature-sin-historias` | `\| D-<n> \| feature-sin-historias \| línea <n> (## <título>) \| \`<encabezado>\` \| al menos una historia F1, F2 o F3 bajo la feature \|` | AC-3 |
| Consola de `/epic-format-validation` | `- Línea <n> (<título>): \`<encabezado>\` → se esperaba <corrección>` bajo `Formato inválido:` | AC-3 |
| Lectura del índice (todos los lectores) | Sección = `## <título>` … siguiente `## `; entradas = líneas `- ` de nivel superior; `###` ignorado | AC-2 |

## Esquema de datos

Estructura de la sección de clave `historias` (gramática informal):

- `sección := "## " título [comentario] línea* `
- `línea := historia (F1 | F2 | F3) | encabezado-feature | otra (vacía, comentario, sub-ítem indentado)`
- `encabezado-feature := "### " parte "-" parte "-" parte ":"` con `parte` no vacía tras recortar espacios y sin `-`
- `grupo := encabezado-feature historia+` (Regla-3); las historias previas al primer encabezado no pertenecen a ningún
  grupo y son válidas.

## Flujos clave

### F-1 — PO redacta una épica con la plantilla nueva // AC-1
PO abre `docs/templates/epic-template.md` → lee «Features/Historias», la guía con los cuatro términos y los dos
ejemplos → escribe `### <Dominio>-<Capacidad>-<Feature>:` y debajo sus líneas F1/F2/F3.

### F-2 — Validación de una sección agrupada o plana // AC-2
`/epic-format-validation` lee el template → localiza la sección por clave (título «Features/Historias») → 4c.1 valida
cada `- ` → 4c.2 valida cada `###` (forma y no vacía) → sin defectos → `APPROVED`. `/epic-analyze` delimita la misma
sección, ignora los `###` y cruza STORY-901…903 con sus `parent` → sin INT-01…04 ni INT-06.

### F-3 — Feature vacía o mal identificada // AC-3
4c.2 detecta en la línea 20 el encabezado sin historias (→ `feature-sin-historias`) o sin tres partes
(→ `formato-feature`) → `NEEDS-REFINEMENT`, `defects: 1`, fila con `línea 20 (## Features/Historias)` y la corrección.

### F-4 — Degradación // P7
- Template central ausente → se usa el seed (comportamiento actual), que tiene la misma sección.
- Proyecto cuyo template central conserva `## Historias` (las instalaciones existentes: `scaffold` copia solo si falta)
  → sus épicas siguen validando; no ven la guía de features hasta actualizar el template.
- `epic-improve` recibe `formato-feature` o `feature-sin-historias` antes de STORY-210 → los convierte en pregunta al PO
  (`epic-improve.js:479`), sin fallar.
- `epic-creation` (hasta STORY-209) escribe la lista plana bajo «Features/Historias» → épica válida (Regla-5).

### F-5 — Puntos de cambio // P6
El separador (`-`), el número de partes y el texto de las correcciones viven en un único lugar normativo (§9) y en
4c.2; el título de la sección sigue siendo libre por clave. STORY-209…211 consumen el mismo contrato sin redefinirlo.

## Decisiones de complejidad justificada

- **Dos tipos de defecto nuevos en lugar de uno:** cada uno tiene una corrección distinta que `epic-improve` aplicará
  (STORY-210); un solo tipo obligaría a reanalizar la línea.
- **Prueba unitaria de §9 del dominio:** AC-1 incluye una cláusula sobre un documento; un `assert` sobre dos
  subcadenas es más barato que dejarla solo a revisión manual.
- **Renombrar el título de EPIC-032:** una línea evita romper cinco skills en la épica activa; la alternativa genérica
  (alias de título) sería maquinaria para un único caso (YAGNI).
- Nada más: no se añade script para `epic-format-validation` ni se cambia `readTemplateContract`.

## Contratos de verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Título «Features/Historias», dos `###` válidos con historia, guía con Compras/Gestionar pedidos/Cancelar pedido y F1/F2/F3 | `npm test` (UT-003, UT-003b, UT-003d, UT-020) | AC-1 |
| 2 | Central y seed idénticos; template ≤ 45 líneas | `npm test` (UT-002, UT-001) | AC-1 |
| 3 | §9 del dominio describe los encabezados junto a F1/F2/F3 | `npm test` (prueba de §9) + lectura | AC-1 |
| 4 | Migración v1 escribe el título nuevo | `npm test` (UT-005…UT-012) | AC-1 |
| 5 | Sección agrupada y plana aprobadas por el gate de formato | eval TC-017, TC-018 (manual, a criterio humano) | AC-2 |
| 6 | Sección agrupada y plana sin INT-01…04 ni INT-06 | eval TC-043, TC-044 de `epic-analyze` (manual) | AC-2 |
| 7 | Feature vacía y encabezado mal identificado en línea 20 | eval TC-019, TC-020 (manual) | AC-3 |
| 8 | EPIC-032 sigue aprobando tras el cambio de título | `/epic-format-validation EPIC-032` → `APPROVED` (manual) | AC-2 (CR-001) |
| 9 | Gate determinista del repo | `npm test` y `npm run verify:repository` | todos |

## Risks / Trade-offs

- **[Riesgo] Épicas de proyectos que adopten el template nuevo con `## Historias`** → `seccion-faltante`, y la nota de
  migración apunta a `migrate --from=epic-template-v1`, que solo recorre el layout legado `docs/specs/`.
  → Mitigación: CR-003, nota de actualización en el bloque de CHANGELOG de EPIC-032 (renombrar el encabezado a mano).
- **[Riesgo] `rebuild --force` de `memory-system` sobrescribe el template central** de un proyecto → mismo efecto.
  → Mitigación: la misma nota de CR-003.
- **[Trade-off] La guía de `epic-creation` muestra el agrupamiento, pero hasta STORY-209 escribe lista plana** → la
  épica es válida; la incoherencia es temporal y dentro de la misma épica.
- **[Trade-off] Comentario guía largo en una línea** para respetar `UT-001`.

## Open Questions

Ninguna bloqueante: la compatibilidad con ADR-0005 se decide en D-9/CR-002 y queda para confirmación del PO.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 (template, guía, dominio) → D-1…D-3, D-8; AC-2 → D-4, D-6, D-7, D-9; AC-3 → D-4, D-5, D-7.
  Regla-1…5 trazadas. Sin AC sin elemento.
- **Ambigüedad:** «tres partes» = exactamente tres; «al menos una línea» = cualquier `- ` de nivel superior; orden
  de defectos fijado.
- **Nombres:** «encabezado de feature», «feature-sin-historias», «formato-feature» se usan igual en dominio, SKILL.md y
  reporte. «Features/Historias» es el título; la clave sigue siendo `historias`.
- **Estructura:** sin dependencias cíclicas; el contrato vive en §9 y lo aplican el gate (forma) y `epic-analyze`
  (consistencia) sin conocerse entre sí.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: todos los lectores localizan la sección de historias en `epic.md` por el título del template; al
  pasar a «Features/Historias», la única épica activa (`EPIC-032`, `## Historias`) dejaría de validarse y
  `story-implement` no podría marcar sus historias. La historia no lo menciona.
- **Documento afectado**: design.md (D-9)
- **Acción requerida**: renombrar en la misma entrega el título de la sección de `EPIC-032` (incluido en el plan).

### CR-002
- **Tipo**: ambigüedad
- **Descripción**: ADR-0005 (ACCEPTED, inmutable) decidió renombrar `## Features` a `## Historias` porque la sección
  lista historias L1 y no «features genéricas». El diseño considera compatible «Features/Historias»: las líneas siguen
  siendo historias L1 y las features pasan a ser encabezados con el significado del glosario (comportamiento dentro de
  una capacidad), no ítems de la lista. Además, desde STORY-103 los títulos son libres por clave (§9).
- **Documento afectado**: story.md / docs/decisions
- **Acción requerida**: el PO confirma la compatibilidad antes de implementar; si no la acepta, se redacta un ADR que
  reemplace a ADR-0005 (reiterando sus decisiones 1, 2 y 4) antes de cambiar el título.
- **Resolución (2026-12-05)**: el PO confirma que «Features/Historias» es compatible con ADR-0005; no se redacta ADR
  nuevo y ADR-0005 no cambia.

### CR-003
- **Tipo**: dependencia
- **Descripción**: los proyectos instalados que actualicen su template central (o ejecuten `rebuild --force`) verán
  `seccion-faltante` en sus épicas con `## Historias`; la nota de migración del reporte remite a una migración que no
  cubre `changes/`.
- **Documento afectado**: EPIC-032 (bloque de CHANGELOG en `/epic-ship`)
- **Acción requerida**: incluir en el CHANGELOG de EPIC-032 la instrucción de renombrar el encabezado de las épicas
  activas al adoptar el template nuevo.

### CR-004
- **Tipo**: dependencia (detectada en implementación, 2026-12-05)
- **Descripción**: `test/epic-improve.test.js` copia los fixtures de `skills/epic-improve/examples/` a un directorio
  temporal sin template central, así que `epic-improve.js` usa el seed de `epic-creation`. Con el seed titulado
  «Features/Historias», los fixtures con `## Historias` dejaron de tener sección de historias y fallaron TC-001 (plan y
  apply) y TC-002. Mismo mecanismo que CR-001, en datos de prueba.
- **Documento afectado**: design.md (Componentes afectados)
- **Acción aplicada**: los cinco `epic.md` de `skills/epic-improve/examples/*/` y sus tres
  `epic-format-validation-report.md` pasan a `## Features/Historias` (título, `tras ## …` y `línea <n> (## …)`), y la
  regex de `fuente:` de TC-001 en `test/epic-improve.test.js` acepta `Features/Historias`. El comportamiento de
  `epic-improve` no cambia (sigue fuera de alcance, STORY-210). Los fixtures de `epic-refine` y los ejemplos de
  `epic-creation` conservan `## Historias`: sus pruebas no dependen del seed y migrarlos no entra en el alcance.

### CR-005
- **Tipo**: dependencia (detectada en code review, ronda 1, 2026-12-05)
- **Descripción**: `skills/epic-track-progress/references/story-sources.md` usaba el título fijo `Historias` («título
  del seed de `epic-creation`») cuando no hay template central. Con el seed titulado «Features/Historias»,
  `/epic-track-progress` buscaba `## Historias`, la Vía A quedaba vacía y omitía las historias F1. D-9 y «No cambian»
  no lo preveían.
- **Documento afectado**: design.md (Componentes afectados, «No cambian»)
- **Acción aplicada**: el título se lee por `clave: historias` del template efectivo (central o, si no existe, el seed
  `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`), como `epic-validate/references/story-sources.md`, y la
  Vía A aclara que los encabezados `### <Dominio>-<Capacidad>-<Feature>:` no son entradas ni cierran la sección
  (misma frase que el Paso 3 de `epic-analyze`). El seed no cambia.

### CR-006
- **Tipo**: dependencia (detectada en code review, ronda 1, 2026-12-05)
- **Descripción**: los evals de los lectores de la sección simulan `## Historias` sin `template_content`, así que el
  ejecutor lee el template real, ahora «Features/Historias», y el caso deja de encontrar la sección (p. ej. INT-06 en
  `epic-analyze` TC-001 en lugar de `APPROVED`).
- **Documento afectado**: design.md (Componentes afectados)
- **Acción aplicada** (excepción a la lista blanca de `fix-directives.md`, aprobada por el PO): `## Historias` →
  `## Features/Historias` en las líneas de `epic.md`, las declaraciones del template y los `expected` de
  `epic-analyze` (1.9.1), `epic-validate` (1.7.1), `epic-track-progress` (1.0.1), `epic-generate-stories` (1.3.1) y
  `epic-generate-all-stories` (1.2.1); también el título citado en `epic-analyze` TC-027 y el mensaje esperado de
  `epic-generate-stories` TC-003. No cambian `epic-generate-stories` TC-006 y TC-007, que traen su propio
  `template_content`. Los evals LLM no se ejecutaron (a criterio humano).
- **Ampliación (code review, ronda 2, 2026-12-05)**: `skills/epic-from-project-plan/evals/evals.json` también
  depende del template real: TC-008 («mapea template v2») no declara `template_content` y su `expected.contains`
  aún exigía `## Historias`. Se cambia esa expectativa a `## Features/Historias` y la versión de parche pasa de
  `2.0.0` a `2.0.1`. El escritor sigue generando la lista plana válida; no cambia su comportamiento ni el template.
