---
type: domain
slug: domain-epic-lifecycle
title: "Documentación del Dominio: Ciclo de Vida de Epic (Epic Lifecycle)"
---

# Documentación del Dominio: Ciclo de Vida de Epic (Epic Lifecycle)

> **Bounded Context:** Epic Lifecycle  
> **Nivel:** L2 — Entregable / Release  
> **Dominio transversal:** [[domain-state-management]]  
> **Fuente canónica de transiciones:** [[state-machine]]  
> **Workflow narrativo:** [[specs-and-workflows]]

---

## 1. Visión General

* **Nombre del dominio:** Ciclo de Vida de Epic
* **Objetivo del sistema:** Gobernar el ciclo de vida completo de una épica —entregable o release que agrupa múltiples historias de usuario—, desde su definición hasta su cierre administrativo, garantizando que el conjunto de historias se desarrolle, valide y libere de forma coordinada.
* **Principales actores:**
  * **PM / PO** — Define el alcance, prioriza historias y acepta el valor del entregable.
  * **Equipo de desarrollo** — Desarrolla las historias que componen la épica.
  * **QA / Equipo** — Ejecuta las pruebas de integración y regresión del conjunto.
  * **DevOps / CI-CD** — Despliega o publica la épica en producción.
  * **Sistema** — Coordina el pipeline y aplica reglas de WIP.
* **Bounded Contexts relacionados:**
  * **State Management** — Modelo transversal de estados, subestados y transiciones.
  * **Story Lifecycle** — Una épica contiene múltiples historias de usuario.
  * **Foundational Docs Lifecycle** — Nivel estratégico: visión, requisitos y roadmap.
* **Alcance de este documento:** estados específicos, subestados, pipeline, máquina de estados, invariantes, gates y trazabilidad **exclusivos del nivel Epic**.

---

## 2. Lenguaje Ubicuo (Glosario)

* **Epic:** Entregable o release que agrupa múltiples historias de usuario. Identificada por `EPIC-NNN`.
* **Pipeline Epic:** Secuencia canónica de estados que recorre una épica: `DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED` (ADR-0022, [[workflows-sin-estados-buffer]]).
* **Historia:** Unidad de trabajo atómica que compone la épica (`STORY-NNN`).
* **Gate de Calidad:** Validación estructural de `epic.md` antes de generar sus historias.
* **Release:** Publicación de la épica en un artefacto (npm, Docker, APK, etc.) o despliegue a producción.
* **DoD de Épica:** Criterios que una épica debe cumplir para avanzar al estado terminal.

---

## 3. Modelo Táctico

### Entidades vs. Objetos de Valor

| Elemento | Tipo (Entidad/VO) | ¿Por qué? (Identidad/Inmutabilidad) |
| :--- | :--- | :--- |
| `Epic` | Entidad | Tiene identidad única (`EPIC-001`) que la rastrea a lo largo de su ciclo de vida. Su estado cambia con el tiempo. |
| `EpicArtifact` | Entidad | Documento asociado (`epic.md`) con identidad por ruta. |
| `EpicStatus` | Objeto de Valor | Inmutable. Conjunto cerrado de 7 estados específicos del nivel Epic. |
| `EpicSubstatus` | Objeto de Valor | Inmutable. Heredado del dominio transversal: `TODO`, `IN-PROGRESS`, `DONE`, `BLOCKED`. |
| `StoryRef` | Objeto de Valor | Inmutable. Referencia a una historia contenida (`STORY-NNN`). |
| `ReleaseArtifact` | Objeto de Valor | Inmutable. Se define por nombre, versión y destino (npm, Docker, etc.). |

### Agregado y Aggregate Root (AR)

* **Agregado Principal:** `Epic` (AR)
* **Contenido interno:**
  * `EpicStatus` (VO)
  * `EpicSubstatus` (VO)
  * `EpicArtifact` (Entidad) — `epic.md` como artefacto principal
  * `StoryRef` (VO) — colección de historias que componen la épica
  * `ReleaseArtifact` (VO) — artefacto publicado en `SHIP`
  * `WipLimit` (VO) — aplicable solo a `substatus: IN-PROGRESS` (constitución §9)

---

## 4. Pipeline de Estados

### 4.1 Happy path

```
DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED
```

Fuente del workflow y de sus transiciones: ADR-0022, [[workflows-sin-estados-buffer]].

### 4.2 Máquina de estados completa

```mermaid
stateDiagram-v2
    [*] --> DEFINE
    DEFINE --> PLAN
    PLAN --> DEVELOP : aprobación del PO (PLAN/DONE)
    DEVELOP --> VALIDATE : all stories DELIVERED
    VALIDATE --> SHIP : DoD ✓
    VALIDATE --> DEVELOP : DoD ✗
    SHIP --> COMPLETED
    COMPLETED --> [*]
```

### 4.3 Rutas alternativas

| Ruta | Descripción |
|------|-------------|
| **Happy path** | `DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED` |
| **Rework por validación** | `VALIDATE → DEVELOP` (DoD ✗) — las historias con problemas regresan a su propio pipeline |
| **Cancelación** | `* → CANCELED` (desde cualquier estado activo) |

---

## 5. Tabla de Estados

| Status | Descripción | Actor | Substatus inicial |
|--------|-------------|-------|-------------------|
| `DEFINE` | Se define el alcance: objetivos de alto nivel, features que componen la épica, criterios de éxito y valor esperado. Se documenta en `epic.md`. | PM / PO | `IN-PROGRESS` |
| `PLAN` | Se planifica la ejecución: se desglosan las historias de usuario, se asignan a la épica, se estima esfuerzo y se identifican dependencias. Termina en `PLAN/DONE` con la aprobación del PO, escrita a mano: ningún skill la escribe. | PM / Equipo | `IN-PROGRESS` |
| `DEVELOP` | Desarrollo en curso: las historias de la épica se implementan siguiendo su propio ciclo de vida. La épica permanece aquí hasta que todas las historias estén en `DELIVER`. | Equipo | `IN-PROGRESS` |
| `VALIDATE` | Pruebas de integración y regresión del conjunto completo: end-to-end, UAT, requisitos no funcionales. | QA / Equipo | `IN-PROGRESS` |
| `SHIP` | La épica se publica o despliega a producción. Último estado activo. | Humano (pasos de liberación manuales) · registro: `epic-ship` | `IN-PROGRESS` |
| `COMPLETED` | Estado terminal pasivo. Épica cerrada administrativamente. Sin acciones pendientes. Permite medir tiempos de ciclo sin reabrir artefactos. Se archiva en `changes/archive/<YYYY-MM-DD>-EPIC-NNN-<slug>/`. | Humano (vía `epic-complete`) | `DONE` |
| `CANCELED` | La épica fue cancelada sin entregar. Estado terminal. | PM / PO | `DONE` |

---

## 6. Subestados Aplicables

| Substatus | Aplica en | Significado específico en Epic |
|-----------|-----------|--------------------------------|
| `TODO` | Cualquier estado activo | Pendiente de iniciar. |
| `IN-PROGRESS` | `DEFINE`, `PLAN`, `DEVELOP`, `VALIDATE`, `SHIP` | El rol correspondiente está trabajando activamente. |
| `DONE` | Todos los estados activos | El trabajo del estado ha terminado y la épica está lista para avanzar; `PLAN/DONE` es la aprobación del PO. |
| `BLOCKED` | Cualquier estado activo | Impedimento externo (ej. dependencia, decisión pendiente). No retrocede el status. |

---

## 7. Invariantes Específicas de Epic

Además de las invariantes transversales de [[domain-state-management]]:

1. Una `Epic` es la raíz de la jerarquía de work items (`parent: null`); su vínculo estratégico se mantiene en `product/roadmap.md`.
2. Una `Epic` contiene **una o más historias** (`StoryRef`). Una épica sin historias no puede llegar a `PLAN/DONE`.
3. El estado `DEVELOP` no puede completarse hasta que **todas las historias de la épica estén en `DELIVER`**.
4. El estado `VALIDATE` solo puede alcanzarse cuando todas las historias están entregadas; en caso de fallo, las historias problemáticas regresan a su pipeline y la épica vuelve a `DEVELOP`.
5. El estado `SHIP` es un **último estado activo**: implica publicación o despliegue real del entregable, que ejecuta el humano; `epic-ship` registra `SHIP/DONE` solo tras su confirmación explícita y nunca ejecuta commit, tag, merge, push, release ni despliegue.
6. El estado `COMPLETED` es terminal pasivo; no retrocede sin acción explícita de reapertura.
7. El gate de calidad de formato (`epic-format-validation`) debe superarse antes de generar las historias.
8. El estado `COMPLETED` no admite transiciones salientes excepto `CANCELED` o reapertura explícita.

---

## 8. Gates de Calidad Específicos

| Gate | Estado | Qué valida |
|------|--------|------------|
| **Gate de formato** | `DEFINE` → `PLAN` | `/epic-format-validation`: estructura del `epic.md` contra el template canónico. Con `NEEDS-REFINEMENT`, `/epic-improve` corrige los defectos del reporte (con `epic.md.bak`, sin cambiar el estado) y se vuelve a validar: `NEEDS-REFINEMENT → epic-improve → epic-format-validation`. |
| **Gate de integridad de historias** | `PLAN`, antes de la aprobación del PO (`PLAN/DONE`) (informativo) | `/epic-analyze`: índice de historias ↔ `parent` de los `story.md`, cobertura de criterios de salida y smoke tests por las historias, y madurez de las historias hijas (estado ≥ `SPECIFY/DONE`, `related` resolubles); veredicto sin cambio de estado. Con `NEEDS-REFINEMENT`, `/epic-refine` corrige el índice (historias huérfanas y duplicadas) y los `related` rotos del reporte y asigna la cobertura de criterios de salida y smoke tests a la historia de cierre (con `<archivo>.bak`, sin cambiar el estado) y se vuelve a analizar: `NEEDS-REFINEMENT → epic-refine → epic-analyze`. |
| **Gate de completitud de historias** | `DEVELOP` → `VALIDATE` | Todas las historias están en `DELIVER`. |
| **Gate de integración** | `VALIDATE` | E2E, regresión, requisitos no funcionales del conjunto. |
| **Gate de aceptación de épica** | `VALIDATE` → `SHIP` | Criterios de éxito y valor de negocio del entregable. |
| **Gate de publicación** | `SHIP` | `/epic-ship`: con `epic-validate-report.md` en `APPROVED`, registra `SHIP/IN-PROGRESS`, escribe el bloque de la épica en `CHANGELOG.md` si no está al día y escribe `SHIP/DONE` solo sin bloqueos de `docs/guardrails/dod-epic-ship.md` y con confirmación humana. |
---

## 9. Trazabilidad y Persistencia

* **Frontmatter de `epic.md`** con `status`, `substatus`, `parent` (ver la estructura completa abajo).
* **`TransitionHistory`** inmutable con cada cambio de estado (fecha, origen, destino, actor, motivo).
* **`StoryRef`** — trazabilidad bidireccional: cada historia apunta a su épica y la épica lista sus historias.
* **`ReleaseArtifact`** — registra el artefacto publicado (npm, Docker, APK), versión y fecha.
* **Reportes asociados:**
  * `epic-analyze-report.md` — generado en `PLAN`.
  * `epic-refine-report.md` — generado en `PLAN`.
  * `epic-validate-report.md` — generado en `VALIDATE` por `epic-validate`.
* **Archivo:** `epic-complete` escribe `COMPLETED/DONE` desde `SHIP/DONE` solo con confirmación humana explícita y archiva la épica en `changes/archive/<YYYY-MM-DD>-EPIC-NNN-<slug>/`; también archiva, sin cambiar el status, las épicas `COMPLETED/DONE` y `CANCELED/DONE`. El status se conserva al archivar y `<YYYY-MM-DD>` sale de `updated:`, `created:` o `date:` (ADR-0019).
* **Claves de cierre:** `completed:` (fecha de cierre) y `version:` (versión, si se conoce) son claves opcionales del frontmatter de `epic.md`, fuera del template; solo las escribe `epic-complete` al completar la épica. Una épica puede no coincidir con un release: sin versión se completa igual y no se escribe `version:`.
* **Reapertura:** solo desde `COMPLETED` con acción explícita y registro del motivo.
* **Convención de guion:** ASCII U+002D `-`.

### Estructura de `epic.md`

El template `templates/epic-template.md` (seed en `epic-creation/assets/`) define la estructura de
cada `epic.md`. Los skills la leen en runtime: **la estructura es libre, el formato de línea es fijo**.

**Contrato por claves.** Cada sección `##` del template lleva en su marcador una clave estable
(`<!-- sección obligatoria · clave: <clave> -->` o `<!-- sección opcional · clave: <clave> -->`). Los skills
localizan las secciones **por clave** y leen su título del template; nunca escriben un título fijo. Una
sección opcional ausente de una épica no se exige ni la inserta la migración.

| Clave | Sección v2 (título por defecto) | Regla de máquina |
|---|---|---|
| `alcance` | Alcance | — (output-oriented; el valor de negocio vive en `product/vision.md` o `requirements/`) |
| `fuera-de-alcance` | Fuera de alcance | — (sección opcional: qué NO aborda la épica; ningún gate la exige ni la migración la inserta) |
| `historias` | Features/Historias | Formatos F1/F2/F3 y encabezados de feature (abajo) |
| `criterios-salida` | Criterios de salida | — (criterios técnicos verificables) |
| `smoke-tests` | Smoke tests | Patrón `SMOKE-N` + `gherkin` (abajo) |
| `notas` | Notas | — (encabezado obligatorio, contenido opcional) |

| El usuario puede cambiar en el template | Es contrato fijo |
|---|---|
| Títulos de las secciones, su orden, añadir o quitar secciones, comentarios guía, obligatoriedad, claves de frontmatter | La `clave:` de cada sección que conserve · el formato F1/F2/F3 de `historias` · el encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:` de `historias` · el patrón `SMOKE-N` + `gherkin` de `smoke-tests` |

**Lectura del template** (procedimiento único): resolver primero el template —
`$SPECS_BASE/templates/epic-template.md`; si no existe, el seed `epic-creation/assets/epic-template.md`;
si no existe ninguno, el skill se detiene sin escribir—. Después, para cada línea `## ` del template, fuera de bloques
de código, extraer el título (sin el comentario), la obligatoriedad (`sección obligatoria`) y la
`clave:`. Resultado: lista ordenada `{ título, clave, obligatoria }`. Una clave repetida invalida el
template; una clave desconocida se acepta sin regla; una clave con regla ausente del template
desactiva esa regla. Implementación de referencia: `readTemplateContract` en
`memory-system/scripts/epic-template.js`.

**Formatos de línea de `historias`** (líneas de nivel superior; los sub-ítems indentados no son historias):

| ID | Estado | Forma | Transición y responsable |
|---|---|---|---|
| F1 | planificada, sin ID | `- <Nombre>: <descripción>` (sin checkbox ni `STORY-NNN`; `- [Por completar]` es F1 válido) | la escriben `epic-creation` (bajo el encabezado de su feature) y `epic-from-project-plan` (lista plana) desde `product/roadmap.md` |
| F2 | creada | `- [ ] **STORY-NNN** — <Nombre>: <descripción>` | F1 → F2: `epic-generate-stories`, `epic-generate-all-stories` (asignan el ID) |
| F3 | completada | `- [x] **STORY-NNN** — <Nombre>: <descripción>` | F2 → F3: `story-implement` (11d), `story-implement-tasks` (4c) |

`STORY-NNN` usa guion ASCII; el separador tras `**STORY-NNN**` es la raya `—` (U+2014).

**Encabezados de feature** (STORY-208): las historias de `historias` se agrupan bajo la feature que implementan con un
encabezado `### <Dominio>-<Capacidad>-<Feature>:`, con los términos de [[glossary]]: el **dominio** es un área
funcional del producto (p. ej. Compras), la **capacidad** es una capacidad reconocible dentro de ese dominio (p. ej.
Gestionar pedidos), la **feature** es un comportamiento concreto dentro de esa capacidad (p. ej. Cancelar pedido) y la
**historia** es la unidad de trabajo que implementa la feature; una feature agrupa una o varias historias.

* **Forma:** el texto tras `### ` termina en `:` y el texto previo se divide por el guion ASCII `-` en exactamente tres
  partes no vacías (sin espacios en los extremos); los nombres no llevan guiones internos. Defecto si no:
  `formato-feature`.
* **Feature no vacía:** entre el encabezado y el siguiente `### ` o el fin de la sección hay al menos una línea de nivel
  superior `- `. Defecto si no: `feature-sin-historias`.
* Las líneas bajo una feature conservan F1/F2/F3. Una sección sin encabezados de feature (lista plana) sigue siendo
  válida, y también las líneas `- ` anteriores al primer encabezado.
* Los lectores del índice delimitan la sección desde su `## ` hasta el siguiente `## ` y solo leen las líneas `- ` de
  nivel superior: un `###` no es una historia ni cierra la sección. `####` o más no son encabezados de feature.

**Smoke tests:** cada escenario es un encabezado `### SMOKE-N — <nombre>` seguido de un bloque
`gherkin` con `Escenario:`, `Dado`, `Cuando` y `Entonces`. Los IDs `SMOKE-N` son estables: no se
renumeran al insertar o eliminar escenarios. Con un único escenario la numeración es opcional.

`epic-format-validation` verifica este contrato (Gate de formato, §8). `epic-format-validation` valida la **forma**
de `epic.md`; `epic-analyze` valida su **consistencia**: que el índice de historias coincida con los `story.md` que
declaran la épica como `parent`, y que esas historias cubran sus criterios de salida y smoke tests (Gate de
integridad de historias, §8). Las épicas creadas con el
template anterior (v1) se migran con `/memory-system migrate --from=epic-template-v1`.

---

## 10. Fuentes de Verdad

* **Esquema canónico de frontmatter:** `header-aggregation/SKILL.md`
* **Máquina de estados completa:** [[state-machine]]
* **Workflow narrativo:** [[specs-and-workflows]]
* **Dominio transversal:** [[domain-state-management]]
* **Principios aplicables:** [[constitution]] (patrones 8, 14; reglas 9 y 15)
* **Decisión de arquitectura:** [[workflows-sin-estados-buffer]] (ADR-0022) — fuente del workflow y las transiciones de epic; [[workflow-canonico-story-y-epic]] (ADR-0003) — rationale de los nombres de `status` en infinitivo

---

## 11. Referencias Cruzadas

* [[domain-state-management]] — Modelo transversal de estados y transiciones
* [[domain-story-lifecycle]] — Ciclo de vida de Story (contenido de la Epic)
* [[domain-foundational-docs-lifecycle]] — Ciclo de vida de la documentación fundacional
* [[constitution]] — Constitución del proyecto
* [[workflow-canonico-story-y-epic]] — Workflow canónico de story y epic (nombres en infinitivo)
* [[workflows-sin-estados-buffer]] — ADR-0022: workflows de story y epic, rework en `IMPLEMENT/TODO` y cola de listos como consulta
