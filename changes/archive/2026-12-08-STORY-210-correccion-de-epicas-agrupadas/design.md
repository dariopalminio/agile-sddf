---
alwaysApply: false
type: design
id: STORY-210
slug: STORY-210-correccion-de-epicas-agrupadas-design
title: "Design: Corrección de épicas agrupadas"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-210
created: 2026-12-05
updated: 2026-12-06
related:
  - STORY-210-correccion-de-epicas-agrupadas
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-210-correccion-de-epicas-agrupadas]]

## Context

STORY-210 es la historia de corrección de EPIC-032 (CS-4). Consume el contrato de STORY-208 (PLAN/DONE, sin
implementar): `/epic-format-validation` reporta en la tabla `## Defectos` dos tipos nuevos, siempre en la línea del
encabezado:

| Tipo | Ubicación | Encontrado | Corrección esperada |
|---|---|---|---|
| `formato-feature` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `### <Dominio>-<Capacidad>-<Feature>:` |
| `feature-sin-historias` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `al menos una historia F1, F2 o F3 bajo la feature` |

Regla de forma (STORY-208 D-4, 4c.2): el texto tras `### ` termina en `:`; el texto previo se divide por `-` en
exactamente tres partes no vacías tras recortar espacios. Una feature es no vacía si entre su encabezado y el siguiente
`### ` o el fin de la sección hay al menos una línea de nivel superior que empiece por `- `.

**Estado verificado el 2026-12-05:**

| Fuente | Estado actual |
|---|---|
| `skills/epic-improve/SKILL.md` (186 líneas) | Orquestador puro: «toda escritura la hace el motor». Paso 3 `plan`, Paso 4 muestra plan + «Requiere decisión del PO» y pregunta `(s / n)`, Paso 5 `apply` con los mismos argumentos. No tiene modo `--auto` |
| `skills/epic-improve/scripts/epic-improve.js` (756 líneas) | `planCorrections` (línea 338) trata 4 tipos; cualquier otro cae en la rama final (línea 479) → `poDecisions` `¿Cómo se corrige el defecto «<tipo>»?`. `parseDefects` (170) extrae `id, tipo, ubicacion, encontrado, correccion`. `parseArgs` (710) acepta solo `--repo-root`, `--id`, `--path`, `--dir`, `--today`, una vez cada uno. `verifyEpic` (694) solo comprueba secciones añadidas y `status`. `resolveContract` usa el template central o el seed de `epic-creation` |
| `skills/epic-improve/references/correction-rules.md` (118 líneas) | §1 Reglas comunes … §8; §7 «Regla de fuente citada»: todo contenido nuevo se cita a una frase del propio `epic.md` |
| `skills/epic-improve/evals/evals.json` (1.1.0, TC-001…TC-008) | Fixtures en `skills/epic-improve/examples/<caso>/{epic.md, epic-format-validation-report.md}`; TC-008 revalida «en seco» con `epic-format-validation` |
| `test/epic-improve.test.js` | Pruebas del motor (`makeFixture` copia `examples/<fixture>/` a un tmp; `planCorrections`, `planImprove`, `applyImprove` exportados) |
| `skills/epic-refine/SKILL.md` (265 líneas) | Sin script: el agente aplica los catálogos. Paso 5 construye el plan y pregunta `(s / n)`; con `--auto` aplica sin preguntar |
| `skills/epic-refine/references/int-corrections.md` (87 líneas) | INT-02 «Posición»: tras la **última** línea del índice de la sección; sin líneas, tras el encabezado y su comentario guía |
| `skills/epic-refine/evals/evals.json` (1.7.0, TC-001…TC-029) | Fixtures en `skills/epic-refine/examples/<caso>/` que hacen de `changes/`; TC-001 cubre INT-02 en una épica plana |
| `docs/requirements/functional/` | Ningún FR describe `epic-improve` ni `epic-refine` (CS-7 no los nombra) |

Stack: Markdown + Node.js (`node --test`) sin dependencias. Los destinos de runtime no se editan.

## Goals / Non-Goals

**Goals:**

- `/epic-improve` propone eliminar el encabezado de una feature sin historias y lo aplica solo con confirmación,
  dejando el resto de la sección byte a byte igual (AC-1, Regla-1).
- `/epic-improve` pide al PO el dominio y la capacidad de un encabezado con una sola parte, escribe el encabezado
  completo con sus respuestas y, sin respuesta, lo deja pendiente sin cambiarlo (AC-2, Regla-2).
- `/epic-refine` inserta una historia huérfana de una épica agrupada bajo la feature que elige el PO o, si no elige
  ninguna, antes del primer encabezado de feature (AC-3, Regla-3).
- Evals y pruebas unitarias de las reglas nuevas, escritos antes de cambiar el código y los `SKILL.md` (CS-7,
  principio 11).

**Non-Goals:**

- Mover a otra feature una historia que ya figura en el índice; deducir la feature desde `story.md`.
- Cambiar `/epic-format-validation` (STORY-208), `/epic-creation` (STORY-209) o `/epic-generate-stories` (STORY-211).
- Cambiar INT-02 en una épica sin encabezados de feature (Supuesto de la historia: lo cubren TC-001 y afines).
- Añadir un modo `--auto` a `/epic-improve`.

## Decisions

### D-1 — `feature-sin-historias`: eliminar solo la línea del encabezado // satisface: AC-1 (Regla-1)

Nueva rama de `planCorrections` en el motor:

1. **Localizar** el encabezado en la sección de clave `historias`: el literal es `Encontrado` sin las comillas
   invertidas. Se usa la línea `<n>` de `Ubicación` si su texto recortado es ese literal; si no, la única línea de la
   sección con ese literal. Ninguna → **ya resuelto** («el encabezado ya no figura»). Dos o más y ninguna en `<n>` →
   **decisión del PO** («¿Qué encabezado «<literal>» se elimina?»). `<n>` numera el `epic.md` que leyó
   `/epic-format-validation`: la localización se hace sobre esas líneas originales y la posición encontrada se traslada
   al plan en curso con el desplazamiento del `##` de la sección (las inserciones de `campo-faltante` y
   `seccion-faltante` quedan siempre fuera de su cuerpo). Cada defecto queda ligado a su línea por posición: un
   defecto de la misma línea ve el encabezado que otro ya corrigió en el plan, y una línea ya eliminada está
   **ya resuelta** (CR-004).
2. **Revalidar**: si ahora hay una línea `- ` de nivel superior antes del siguiente `### ` o del fin de la sección →
   **ya resuelto** («la feature ya tiene historias»).
3. **Corregir**: eliminar esa única línea; no se tocan líneas en blanco ni comentarios vecinos. Corrección `C-NN` con
   `operacion: 'eliminar'`, `ubicacion: '## <título>'`, `contenido: <literal>`, `fuente: null`.

La confirmación ya existe: `plan` no escribe y `apply` solo se invoca tras `s` (Pasos 3–5 de `SKILL.md`); con `n` no
se crea `.bak` (AC-1 «Pero»).

**Alternativas rechazadas:**
- *Preguntar al PO qué historia mover bajo la feature:* mover historias del índice es Non-Goal y Regla-1 pide
  proponer la eliminación.
- *Eliminar el encabezado y sus líneas en blanco adyacentes:* rompe «el resto de su sección byte a byte igual».
- *Localizar siempre por número de línea:* el reporte puede estar desactualizado; el literal es la identidad, el número
  solo desambigua (mismo criterio que `formato-historias`).

### D-2 — `formato-feature`: corrección determinista o decisión del PO // satisface: AC-2 (Regla-2)

Nueva rama de `planCorrections`. Se localiza y revalida el encabezado como en D-1 (ya válido según la regla de forma →
**ya resuelto**). Con el texto tras `### `, recortado y sin un `:` final, dividido por `-` y con cada parte recortada:

| Caso | Tratamiento |
|---|---|
| Hay respuesta del PO para este `D-n` (D-3) | **Corrección**: reemplazar la línea por `### <respuesta canónica>:`; `fuente: respuesta del PO` |
| Tres partes no vacías y solo falta el `:` final | **Corrección** determinista: `### <D>-<C>-<F>:` (las partes recortadas) |
| Una sola parte no vacía (p. ej. `### Cancelar pedido:`) | **Decisión del PO**: `pregunta: ¿Cuál es el dominio y la capacidad de la feature «Cancelar pedido»?`, `pide: ['dominio', 'capacidad']`, `feature: 'Cancelar pedido'` |
| Cualquier otro (dos partes, parte vacía, cuatro o más) | **Decisión del PO**: `pregunta: ¿Cuál es el encabezado completo <Dominio>-<Capacidad>-<Feature> de «<literal>»?`, `pide: ['encabezado']` |

El motor nunca reparte partes entre dominio, capacidad y feature ni completa una parte vacía (Regla-2): en dos partes
no puede saber cuál falta. Sin respuesta, la línea no cambia y el defecto queda en «Requiere decisión del PO» (AC-2
«Pero»).

**Alternativas rechazadas:**
- *Dejar `formato-feature` en la rama genérica (pregunta sin campos):* el orquestador no sabría qué preguntar y AC-2 exige
  pedir dominio y capacidad por separado.
- *Tratar dos partes como `<Capacidad>-<Feature>` y pedir solo el dominio:* es deducir; `Compras-Cancelar pedido`
  también puede ser `<Dominio>-<Feature>`.
- *Que el orquestador edite el `epic.md` con las respuestas:* viola «toda escritura la hace el motor» (backup, relectura
  y restauración).

### D-3 — Respuestas del PO al motor: `--feature-heading` // satisface: AC-2 (Regla-2)

`plan` y `apply` aceptan `--feature-heading <D-n>=<Dominio>-<Capacidad>-<Feature>`, **repetible** (una por defecto).

- `parseArgs` valida la forma: `D-n` casa `^D-\d+$` y el valor tiene exactamente tres partes no vacías tras recortar,
  separadas por `-` (sin `:` final); si no → error de argumentos, exit 2. Un mismo `D-n` repetido → exit 2.
- `planImprove` lo pasa a `planCorrections` como mapa `featureHeadings`. Un `D-n` que no es un `formato-feature` del
  reporte → `ok: false`, `code: 'UNKNOWN_ANSWER'`, mensaje `La respuesta para <D-n> no corresponde a ningún defecto
  formato-feature del reporte`; sin escritura.
- La forma canónica (partes recortadas unidas por `-`) es la que se escribe.
- `apply` re-planifica con las mismas respuestas, igual que hoy re-planifica sin ellas.

**Alternativas rechazadas:**
- *Dos flags (`--domain D-1=…`, `--capability D-1=…`):* el caso «encabezado completo» necesitaría un tercero y el
  motor tendría que componer; el orquestador ya compone la respuesta con la feature que el motor le devuelve.
- *Archivo de respuestas JSON:* un archivo nuevo en `changes/` rompe «solo escribe `epic.md` y `epic.md.bak`», y en
  `.tmp/` añade limpieza para un par de valores.
- *Modo interactivo en el motor (stdin):* el motor devuelve un único JSON y el diálogo es del orquestador.

### D-4 — Diálogo de `/epic-improve` (Paso 4) // satisface: AC-1, AC-2

Tras el `plan` y antes de `¿Aplicar el plan? (s / n)`, por cada decisión del PO con `pide`:

- `pide: ['dominio', 'capacidad']` → preguntar `¿Dominio de la feature «<feature>»?` y `¿Capacidad de la feature
  «<feature>»?` (Enter = sin respuesta). Cada respuesta se recorta y debe ser no vacía y sin `-`; si contiene `-`, se
  vuelve a preguntar. Con ambas → `--feature-heading <D-n>=<dominio>-<capacidad>-<feature>`.
- `pide: ['encabezado']` → preguntar el encabezado completo; se acepta si tiene la forma de D-3; si no, se vuelve a
  preguntar; Enter = sin respuesta.
- Sin respuesta (Enter en cualquiera de las preguntas) → ese defecto queda pendiente: no se pasa flag.

Si hubo al menos una respuesta, se invoca `plan` de nuevo con todos los `--feature-heading` y se muestra el plan
resultante (la decisión respondida pasa a ser un `C-NN` con `fuente: respuesta del PO`). Después, la confirmación y el
`apply` con los mismos argumentos. Las decisiones sin `pide` se muestran como hoy.

**Alternativas rechazadas:**
- *Preguntar tras la confirmación:* el PO confirmaría un plan que aún no muestra el encabezado nuevo.
- *Exigir respuesta (sin Enter):* incumple AC-2 «sin respuesta el encabezado no cambia».

### D-5 — Relectura de `apply` para las operaciones nuevas // satisface: AC-1, AC-2

`verifyEpic` comprueba los encabezados que tocan los `C-NN` `eliminar` de `feature-sin-historias` y `modificar` de
`formato-feature`. Para cada uno, el número de líneas iguales en la sección que nombra la `ubicacion` de la
corrección (la de clave `historias`) debe ser el de esa sección en el `.bak`, más los `modificar` que lo producen,
menos los `modificar` que lo corrigen y menos los `eliminar`. Con un solo `eliminar` queda una aparición menos; con
un `modificar`, el encabezado nuevo está presente. El balance neto también cubre dos casos: un encabezado corregido
que ya existía en el `.bak`, y un literal repetido del que una línea se corrige y otra se elimina (CR-004). El
recuento se limita a esa sección porque otra corrección del mismo plan puede cambiar un `### ` igual fuera de ella,
como el renombrado `SMOKE-N` de `formato-smoke-tests` (CR-005). Si alguna comprobación falla, se restaura desde el
`.bak` (comportamiento actual).

**Alternativa rechazada:** *no verificar las operaciones nuevas:* la restauración solo protegería las secciones
añadidas, y la relectura es el contrato del motor.

### D-6 — Catálogo y textos de `/epic-improve` // satisface: AC-1, AC-2

- `references/correction-rules.md`: añadir §9 `feature-sin-historias` (D-1) y §10 `formato-feature` (D-2, D-3) al
  índice y al cuerpo; en §7, la respuesta del PO como fuente válida (`fuente: respuesta del PO`), solo para
  `formato-feature`.
- `SKILL.md`: «Qué hace» (los dos tipos nuevos), Paso 2 (sintaxis con `[--feature-heading <D-n>=<D>-<C>-<F>]…`),
  Paso 4 (diálogo D-4), Manejo de errores (`UNKNOWN_ANSWER`), un caso de referencia por AC.
- `README.md`: «What it does» menciona los dos defectos.
- Cabecera del motor: tipos tratados y uso con `--feature-heading`.

**Alternativa rechazada:** *documentar solo en el script:* el catálogo es la fuente normativa que el `SKILL.md` remite.

### D-7 — `/epic-refine`: posición de la huérfana en una épica agrupada // satisface: AC-3 (Regla-3)

En `references/int-corrections.md`, «Posición» de INT-02 distingue:

- **Sección sin encabezados `### `** (fuera de bloques de código): regla actual, sin cambios.
- **Sección agrupada** (al menos un `### `): la posición la decide el PO en el plan:
  - Manual: antes de `¿Aplicar el plan? (s / n)`, por cada INT-02 aplicable, en orden `STORY-NNN` ascendente:
    `¿Bajo qué feature va STORY-NNN — <Nombre>? <lista numerada de los encabezados de la sección, en orden> (Enter:
    ninguna)`. Un número válido elige esa feature; Enter o cualquier otra respuesta → ninguna.
  - Feature elegida → la línea va tras la **última** línea del índice de ese grupo (entre su `###` y el siguiente
    `###` o el fin de la sección); si el grupo no tiene ninguna, justo tras su encabezado.
  - Ninguna (y siempre con `--auto`, que no pregunta) → la línea va **inmediatamente antes del primer** encabezado
    `### ` de la sección, fuera de los grupos.
  - Varias huérfanas con el mismo destino se insertan juntas, por `STORY-NNN` ascendente.
- La columna **Ubicación** del plan muestra el destino: `<título historias> · bajo ### <feature> · tras línea <n>` o
  `<título historias> · antes de ### <primer encabezado> · línea <n>`.

`SKILL.md` de `/epic-refine`, Paso 5: añadir la pregunta de feature (solo manual y solo en sección agrupada) antes del
plan consolidado, y en «Qué hace» la mención de la épica agrupada. El reporte `epic-refine-report.md` no cambia de
forma: la ubicación ya figura en la fila del cambio.

**Alternativas rechazadas:**
- *Insertar siempre fuera de los grupos y que el PO la mueva a mano:* incumple AC-3 (la elige en el plan).
- *Proponer la feature por similitud de nombres:* deducir la feature es Non-Goal.
- *Insertar tras la última línea de la sección (comportamiento actual):* la deja bajo la última feature (Regla-3).
- *Insertar al final de la sección, tras el último grupo, sin encabezado:* Markdown la asignaría visualmente al último
  grupo; antes del primero queda inequívocamente fuera.

### D-8 — Evals y pruebas primero (principio 11) // satisface: AC-1, AC-2, AC-3

Fixtures nuevos (título de la sección `## Features/Historias`, el del template tras STORY-208):

- `skills/epic-improve/examples/feature-vacia/` — `EPIC-92-gestion-de-pedidos`: `### Compras-Gestionar pedidos-Cancelar
  pedido:` sin historias, seguido de `### Compras-Gestionar pedidos-Consultar pedido:` con
  `- Consultar estado del pedido: …`; reporte `NEEDS-REFINEMENT` con `D-1 | feature-sin-historias | línea <n> (##
  Features/Historias) | \`### Compras-Gestionar pedidos-Cancelar pedido:\``.
- `skills/epic-improve/examples/feature-sin-dominio/` — `EPIC-93-gestion-de-pedidos`: `### Cancelar pedido:` con
  `- Cancelar pedido no enviado: …`; reporte con `D-1 | formato-feature | …`.
- `skills/epic-refine/examples/huerfana-epica-agrupada/` — `EPIC-40-gestion-de-pedidos` con
  `### Compras-Gestionar pedidos-Cancelar pedido:` (STORY-901 F2) y `### Compras-Gestionar pedidos-Consultar pedido:`
  (STORY-902 F2); STORY-901…903 con `parent: EPIC-40-gestion-de-pedidos`, title y Como/Quiero/Para; reporte
  `epic-analyze-report.md` `NEEDS-REFINEMENT` con `H-001 INT-02 STORY-903`.

`skills/epic-improve/evals/evals.json` (1.1.0 → **1.2.0**):
- **TC-009** (AC-1): `feature-vacia`, respuesta `s` → `contains` la aguja `## Features/Historias\n### Compras-Gestionar
  pedidos-Consultar pedido:`, los bloques FILE de `epic.md.bak` y `epic.md`, y la revalidación en seco de TC-008
  `Revalidación: verdict: APPROVED`.
- **TC-010** (AC-1 «Pero»): `feature-vacia`, respuesta `n` → `Plan rechazado`; `not_contains` `=== FILE:`.
- **TC-011** (AC-2): `feature-sin-dominio`, respuestas `Compras`, `Gestionar pedidos`, `s` → `contains`
  `¿Dominio de la feature «Cancelar pedido»?`, `¿Capacidad de la feature «Cancelar pedido»?` y en el bloque de
  `epic.md` `### Compras-Gestionar pedidos-Cancelar pedido:\n- Cancelar pedido no enviado:`.
- **TC-012** (AC-2 «Pero»): `feature-sin-dominio`, Enter a ambas preguntas → `Requiere decisión del PO`,
  `No hay correcciones aplicables`; `not_contains` `=== FILE:`.

`skills/epic-refine/evals/evals.json` (1.7.0 → **1.8.0**):
- **TC-030** (AC-3): respuesta `1` (la primera feature, no la última) y `s` → la aguja `- [ ] **STORY-901** — …\n- [ ]
  **STORY-903** — …` y el resto del índice igual; `findings-applied: 1`.
- **TC-031** (AC-3 «Pero»): Enter y `s` → la aguja `- [ ] **STORY-903** — …\n### Compras-Gestionar pedidos-Cancelar
  pedido:`.

`test/epic-improve.test.js` (pruebas deterministas del motor, sin LLM):
- `feature-sin-historias`: elimina solo la línea (resto de la sección idéntico), ya resuelto si la feature tiene una
  línea `- `, desambiguación por `línea <n>`; `apply` crea `.bak` y la relectura pasa.
- `formato-feature`: una parte → decisión con `pide: ['dominio','capacidad']` y `feature`; dos partes → `pide:
  ['encabezado']`; solo falta `:` → corrección; con `featureHeadings` → `modificar` con el encabezado canónico y
  `fuente: respuesta del PO`.
- `parseArgs`: `--feature-heading` repetible; forma inválida o `D-n` repetido → error; `planImprove` con `D-n` ajeno →
  `UNKNOWN_ANSWER`. Se exporta `parseArgs`.
- Revalidación estructural del resultado de AC-1: ningún `### ` de la sección queda sin una línea `- ` antes del
  siguiente `### ` (equivalente determinista de 4c.2).

Los evals se ejecutan a criterio humano (AGENTS.md); las pruebas unitarias corren en `npm test`.

**Alternativas rechazadas:** *solo evals:* el motor es determinista y ya tiene suite unitaria; *reutilizar fixtures
existentes editándolos:* romperían TC-001…TC-008.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Motor de `epic-improve` | modificar `planCorrections` (2 ramas), `parseArgs`, `planImprove`, `verifyEpic`, cabecera y exports | `skills/epic-improve/scripts/epic-improve.js` | AC-1, AC-2 |
| Catálogo de `epic-improve` | añadir §9, §10; modificar §7 e índice | `skills/epic-improve/references/correction-rules.md` | AC-1, AC-2 |
| Orquestador de `epic-improve` | modificar «Qué hace», Paso 2, Paso 4, errores, casos de referencia | `skills/epic-improve/SKILL.md` | AC-1, AC-2 |
| README de `epic-improve` | modificar «What it does» | `skills/epic-improve/README.md` | AC-1, AC-2 |
| Fixtures de `epic-improve` | crear `feature-vacia/`, `feature-sin-dominio/` | `skills/epic-improve/examples/` | AC-1, AC-2 |
| Evals de `epic-improve` | añadir TC-009…TC-012; versión 1.2.0 | `skills/epic-improve/evals/evals.json` | AC-1, AC-2 |
| Pruebas del motor | añadir casos de D-1, D-2, D-3, D-5 | `test/epic-improve.test.js` | AC-1, AC-2 |
| Catálogo INT de `epic-refine` | modificar «Posición» de INT-02 | `skills/epic-refine/references/int-corrections.md` | AC-3 |
| Orquestador de `epic-refine` | modificar «Qué hace» y Paso 5 | `skills/epic-refine/SKILL.md` | AC-3 |
| Fixture de `epic-refine` | crear `huerfana-epica-agrupada/` | `skills/epic-refine/examples/` | AC-3 |
| Evals de `epic-refine` | añadir TC-030, TC-031; versión 1.8.0 | `skills/epic-refine/evals/evals.json` | AC-3 |

No cambian: `/epic-format-validation`, la plantilla, `epic-refine-report` (template), los demás catálogos de
`epic-refine`, FRs (ninguno describe estos skills), `package.json` y los destinos de runtime.

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| CLI del motor | `node epic-improve.js <plan\|apply> --repo-root <dir> (--id\|--path\|--dir) [--today YYYY-MM-DD] [--feature-heading <D-n>=<D>-<C>-<F>]…`; forma inválida → exit 2 | AC-2 |
| `poDecisions[]` del JSON | `{ origen, pregunta }` + opcionales `pide: ['dominio','capacidad'] \| ['encabezado']` y `feature` | AC-2 |
| `corrections[]` del JSON | `operacion: 'eliminar'` (feature vacía, `contenido` = encabezado) · `operacion: 'modificar'` (`contenido` = `<antes> → <después>`, `fuente` = `respuesta del PO` o `null`) | AC-1, AC-2 |
| Código `UNKNOWN_ANSWER` | `ok: false`, exit 1, sin escritura | AC-2 |
| Pregunta de feature de `epic-refine` | `¿Bajo qué feature va STORY-NNN — <Nombre>? 1. … n. … (Enter: ninguna)` | AC-3 |
| Contrato consumido | Tabla `## Defectos` de STORY-208 (tipos, `línea <n>`, literal entre comillas invertidas) | AC-1, AC-2 |

## Esquema de datos

- `featureHeadings`: mapa `D-n → encabezado canónico` (entrada de `planCorrections`, opcional, vacío por defecto).
- Grupo de feature (lectura, igual que STORY-208): `### ` de la sección de clave `historias` fuera de fences hasta el
  siguiente `### ` o el fin de la sección; sus líneas del índice son las `- ` de nivel superior del tramo.

## Flujos clave

### F-1 — Feature vacía // AC-1
`plan` → C-01 `eliminar` `### Compras-Gestionar pedidos-Cancelar pedido:` → `s` → `apply`: `.bak`, escritura,
relectura (una aparición menos) → `Siguiente paso: /epic-format-validation EPIC-92` → `APPROVED`. Con `n`: fin sin
archivos.

### F-2 — Encabezado sin dominio ni capacidad // AC-2
`plan` → decisión con `pide: ['dominio','capacidad']`, `feature: 'Cancelar pedido'` → PO: `Compras`, `Gestionar
pedidos` → `plan --feature-heading D-1=Compras-Gestionar pedidos-Cancelar pedido` → C-01 `modificar` → `s` → `apply`.
Sin respuestas: sin flag → plan sin correcciones → `No hay correcciones aplicables`, decisión pendiente.

### F-3 — Huérfana en épica agrupada // AC-3
`epic-refine` revalida INT-02 → sección con `###` → pregunta de feature → `1` → C-01 `añadir` bajo el primer grupo
tras STORY-901 → `s` → `.bak`, escritura, relectura, reporte. Enter → C-01 antes del primer `###`.

### F-4 — Degradación // P7
- Reporte anterior a STORY-208 (sin tipos nuevos): sin cambios de comportamiento.
- Respuesta inválida en el diálogo: se vuelve a preguntar; el motor rechaza igualmente una forma inválida (exit 2).
- Reporte desactualizado: la revalidación por literal clasifica «ya resuelto» y no escribe.
- `epic-refine --auto` en épica agrupada: nunca asigna feature (Regla-3) y no bloquea.

### F-5 — Puntos de cambio // P6
La regla de forma vive en §9 de `domain-epic-lifecycle` (STORY-208); el motor la replica en un único helper de
partición usado por D-2 y D-3. Un cambio de separador o número de partes toca ese helper, §10 del catálogo y la
pregunta del `SKILL.md`.

## Decisiones de complejidad justificada

- **Flag repetible `--feature-heading`:** es la única forma de que una respuesta del PO llegue al motor sin que el
  orquestador escriba `epic.md`; un solo valor por defecto basta para los dos tipos de pregunta.
- **Campos `pide` y `feature` en `poDecisions`:** sin ellos el orquestador tendría que reanalizar el literal para
  saber si pedir dos partes o el encabezado completo.
- **Corrección determinista del `:` final:** es el único caso de `formato-feature` en que la forma correcta no depende
  del PO; dejarlo como decisión obligaría a una respuesta trivial.
- Nada más: `epic-refine` sigue sin script; no se añade modo `--auto` a `epic-improve`.

## Contratos de verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Feature vacía eliminada con el resto de la sección idéntico; ya resuelto si tiene historias | `npm test` (`test/epic-improve.test.js`) | AC-1 |
| 2 | Plan + `s` → `.bak` + `epic.md` corregido + revalidación `APPROVED`; `n` → sin archivos | evals TC-009, TC-010 (manual) | AC-1 |
| 3 | Una parte → pide dominio y capacidad; con respuesta → encabezado completo; sin respuesta → pendiente | `npm test` + evals TC-011, TC-012 (manual) | AC-2 |
| 4 | `--feature-heading` inválido → exit 2; `D-n` ajeno → `UNKNOWN_ANSWER` | `npm test` | AC-2 |
| 5 | Huérfana bajo la feature elegida o antes del primer encabezado | evals TC-030, TC-031 de `epic-refine` (manual) | AC-3 |
| 6 | Épica plana: INT-02 sin cambios | eval TC-001 de `epic-refine` (regresión, manual) | AC-3 |
| 7 | Gate del repositorio | `npm test` y `npm run verify:repository` | todos |

## Risks / Trade-offs

- **[Riesgo] Implementar antes que STORY-208:** el template sigue titulando `## Historias` y los fixtures con
  `## Features/Historias` no casarían la clave `historias`. → Mitigación: precondición de `tasks.md`; STORY-208 es
  dependencia declarada.
- **[Riesgo] Un `epic.md` con CRLF:** el literal se compara recortado y el motor ya conserva los finales de línea.
- **[Trade-off] Pregunta adicional en `epic-refine` manual por cada huérfana de una épica agrupada:** necesaria por
  Regla-3; con `--auto` no se pregunta.

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → D-1, D-4, D-5, D-6, D-8; AC-2 → D-2, D-3, D-4, D-5, D-6, D-8; AC-3 → D-7, D-8. Regla-1 → D-1;
  Regla-2 → D-2, D-3, D-4; Regla-3 → D-7.
- **Ambigüedad:** «elimina el encabezado» = solo esa línea; «una sola parte» = un único texto no vacío tras dividir;
  «ninguna feature» = Enter o respuesta no numérica válida; destino exacto de la inserción fijado.
- **Nombres:** `formato-feature`, `feature-sin-historias`, «encabezado de feature», «grupo de feature» iguales a
  STORY-208; «respuesta del PO» como fuente.
- **Estructura:** el motor no conoce al orquestador (solo recibe flags); `epic-refine` y `epic-improve` no se conocen
  entre sí; ambos consumen el contrato de §9 sin redefinirlo.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: «Archivos de cambio» de la historia no lista el motor `skills/epic-improve/scripts/epic-improve.js`
  ni `test/epic-improve.test.js`, pero `/epic-improve` delega toda la corrección en ese motor («toda escritura la hace
  el motor»): sin cambiarlo, los dos tipos nuevos caen en la rama genérica de decisión del PO y AC-1 no se cumple.
  Tampoco lista el README ni los fixtures de `examples/` que usan los evals.
- **Documento afectado**: design.md (Componentes afectados)
- **Acción requerida**: incluir motor, pruebas, README y fixtures en el plan (incluido).

### CR-002
- **Tipo**: dependencia
- **Descripción**: AC-2 exige que el plan pida respuestas y las aplique, pero el motor no acepta entradas del PO. Se
  añade la interfaz `--feature-heading` (D-3), una ampliación del contrato CLI del motor no prevista en la historia.
- **Documento afectado**: design.md (D-3, Interfaces)
- **Acción requerida**: ninguna en `story.md`; se documenta en el `SKILL.md` y en la cabecera del motor.

### CR-003
- **Tipo**: decisión de implementación
- **Descripción**: hasta ahora `apply` sin correcciones pero con contenido cambiado (solo `updated:`) escribía
  `epic.md.bak` y `epic.md`. Con AC-2 «Pero» (sin respuesta del PO, plan sin correcciones) eso habría creado un
  `.bak` y cambiado `updated:` sin corregir nada, contra «sin respuesta el encabezado no cambia» y TC-012
  (ningún bloque FILE). `apply` devuelve `NO_OP` sin escribir siempre que `corrections` está vacío. Además, las
  eliminaciones de `feature-sin-historias` se marcan y se aplican al final de `planCorrections`, para que una
  inserción de `seccion-faltante` del mismo plan no desplace la línea; y un `formato-feature` corregido en el
  mismo plan sigue localizable por un `feature-sin-historias` de la misma línea (mapa de renombrados).
- **Documento afectado**: design.md (D-1, D-5); `skills/epic-improve/scripts/epic-improve.js`
- **Acción requerida**: ninguna; cubierto por `test/epic-improve.test.js` («AC-2 «Pero»: sin respuesta, apply no
  escribe nada (NO_OP)»).

### CR-004
- **Tipo**: decisión de implementación
- **Descripción**: rework de `fix-directives.md` (ronda 2, `/story-code-review`). (1) El mapa de renombrados de
  CR-003 seguía comparando la `línea <n>` del reporte con un plan ya desplazado por `campo-faltante` o
  `seccion-faltante`. Un literal repetido podía resolverse en la línea de otro defecto, y la respuesta del PO caía en
  otra feature. Se sustituye por localizar sobre las líneas originales y trasladar la posición con el desplazamiento
  de la sección (D-1). (2) La relectura de D-5 esperaba «uno menos que en el `.bak`» y hacía fallar siempre a
  `apply` en dos casos válidos: un encabezado corregido que ya existía, y un literal repetido con un `modificar` y
  un `eliminar`. Pasa a usar el balance neto de las correcciones (D-5).
- **Documento afectado**: design.md (D-1, D-5); `skills/epic-improve/scripts/epic-improve.js`
- **Acción requerida**: ninguna; cubierto por las pruebas «ronda 2» de `test/epic-improve.test.js`.

### CR-005
- **Tipo**: decisión de implementación
- **Descripción**: rework de `fix-directives.md` (ronda 3, `/story-code-review`). El balance neto de CR-004 contaba
  los encabezados en todo `epic.md`. Un `formato-smoke-tests` del mismo plan renombra los `### ` de `## Smoke tests`
  a `SMOKE-N`. Si uno tenía el texto del literal de origen o del encabezado corregido, el recuento quedaba por debajo
  del esperado y `apply` revertía un plan válido. La relectura cuenta ahora solo en la sección que nombra la
  `ubicacion` de cada corrección (D-5). El mensaje de fallo nombra esa sección y las apariciones esperadas y
  encontradas, y distingue un literal que no se corrigió o no se eliminó, una aparición que debía conservarse y un
  encabezado corregido que falta.
- **Documento afectado**: design.md (D-5); `skills/epic-improve/scripts/epic-improve.js`
- **Acción requerida**: ninguna; cubierto por las pruebas «ronda 3» de `test/epic-improve.test.js`.
