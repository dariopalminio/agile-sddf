---
alwaysApply: false
type: design
id: STORY-211
slug: STORY-211-fusion-de-historias-dentro-de-una-misma-feature-design
title: "Design: Fusión de historias dentro de una misma feature"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-211
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-211-fusion-de-historias-dentro-de-una-misma-feature
---

<!-- Referencias -->
[[STORY-211-fusion-de-historias-dentro-de-una-misma-feature]]

## Context

STORY-211 cubre CS-5 de EPIC-032 y la parte de CS-7 que toca FR-028 y FR-029. Depende de STORY-208 (PLAN/DONE, aún
sin implementar), que define el encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:` dentro de la sección de
clave `historias`, el título «Features/Historias» y los defectos `formato-feature` y `feature-sin-historias` de
`/epic-format-validation`. Esta historia consume ese contrato; no lo redefine.

**Estado verificado el 2026-12-05:**

| Fuente | Estado actual |
|---|---|
| `skills/epic-generate-stories/SKILL.md` (441 líneas) | Paso 2 delimita la sección `## <título>` «hasta el siguiente encabezado `## `» y solo analiza líneas `- ` de nivel superior (captura ID, Nombre, Descripción, Estado). Paso 2a (ADR-0024) forma parejas F1 por C-1, C-3 («la primera hermana que cumple esa condición, en orden de aparición»), C-4; une las parejas transitivamente en propuestas; «la línea fusionada ocupa el lugar de la primera»; aplica el umbral de tamaño. Paso 2b reescribe F1 → F2 y quita las demás líneas de una fusión confirmada; «las líneas F2/F3, los sub-ítems y el resto del archivo quedan byte a byte iguales». Paso 5 fija las formas de línea del bloque `Revisión del desglose` |
| `skills/epic-generate-all-stories/SKILL.md` (346 líneas) | Paso 4a aplica **por referencia** los Pasos 1b, 2, 2a y 2b de `epic-generate-stories`; la pregunta nombra la épica (`¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)`). Paso 5 enumera las formas fijas del bloque por épica |
| `skills/epic-generate-stories/evals/evals.json` | versión **1.3.0**, TC-001…TC-012; TC-009 (C-1 confirmada) y TC-007 (`template_content` inline) son los modelos de los casos nuevos |
| `skills/epic-generate-all-stories/evals/evals.json` | versión **1.2.0**, TC-001…TC-008; TC-006 (C-1 sin confirmar en el lote) es el modelo |
| `docs/requirements/functional/FR-028-…`, `FR-029-…` | Describen la revisión del desglose sin agrupamiento por feature (`updated: 2026-11-29`) |
| `docs/domains/domain-epic-lifecycle.md` §9 | Fila F2: «F1 → F2: `epic-generate-stories`, `epic-generate-all-stories` (asignan el ID)». STORY-208 añade el párrafo «Encabezados de feature» (lectores ignoran `###`, que no cierra la sección) |
| `skills/*/README.md` de ambos skills | No describen la revisión del desglose: no cambian |
| `docs/decisions/ADR-0024-…` (ACCEPTED) | Define C-1…C-5 sobre la lista de líneas F1; no conoce los encabezados de feature |

Hoy, en una épica agrupada, dos líneas F1 de features distintas que comparten un archivo (C-1) forman una propuesta;
si el PO la confirma, la línea fusionada queda bajo el encabezado de la primera y la segunda feature puede quedar
vacía (`feature-sin-historias` desde STORY-208). Además, el texto del Paso 2b no nombra los encabezados `###` como
contenido que debe conservarse.

Stack: solo Markdown + Node.js (`node --test`) sin dependencias; los dos skills son instrucciones sin script. Los
destinos de runtime (`.claude/`, `.codex/`, `.github/`, `.opencode/`, `.agents/`) son salida de
`agile-sddf install` y no se editan.

## Goals / Non-Goals

**Goals:**

- Cada línea de la sección de historias conoce su feature (el encabezado `###` que la precede) y la revisión del
  desglose solo propone fusiones dentro de una misma feature (AC-2, Regla-2, Regla-3).
- Una pareja de features distintas que cumple un criterio queda en el resumen como
  `Fusión no propuesta · «<Nombre 1>» + «<Nombre 2>» — features distintas` (AC-2, Regla-2).
- Al asignar IDs, los encabezados de feature quedan byte a byte iguales y cada historia bajo su encabezado (AC-1,
  Regla-1, Regla-3).
- `/epic-generate-all-stories` hereda las reglas por referencia y lo demuestra un eval (AC-2 fila 3, Regla-4).
- FR-028 y FR-029 describen el agrupamiento (CS-7).

**Non-Goals:**

- Proponer mover una historia a otra feature (Non-Goal de la historia).
- Cambiar C-1…C-5 ni el umbral en una sección sin encabezados de feature (Non-Goal de la historia).
- Cambiar C-5: sigue evaluándose sobre todas las líneas F1, agrupadas o no (Supuesto de la historia).
- Validar la forma de los encabezados: es de `/epic-format-validation` (STORY-208).
- Renombrar el uso heredado de «feature» (línea de historia) en los Pasos 4 y 5 de los dos skills (ver D-6).
- `CHANGELOG.md` (lo escribe `/epic-ship`), `README.md` de los skills y §9 del dominio no cambian.

## Decisions

### D-1 — Feature de una línea: el encabezado que la precede // satisface: AC-1, AC-2 (Regla-1, Regla-2, Regla-3)

El Paso 2 de `epic-generate-stories` captura, además de ID, Nombre, Descripción y Estado, la **feature** de cada
línea de nivel superior:

- Dentro de la sección (que sigue abarcando hasta el siguiente `## ` fuera de bloques de código), toda línea que
  empieza por `### ` fuera de bloques de código es un **encabezado de feature**: no es historia, no es «línea no
  reconocida» y no cierra la sección. Su forma no se valida aquí (lo hace `/epic-format-validation`).
- La feature de una línea es el **último encabezado de feature anterior** a ella dentro de la sección, identificado
  por su **número de línea**. Las líneas anteriores al primer encabezado forman el grupo **sin feature**.
- Una sección **sin** encabezados de feature es **plana**: todas sus líneas están en el grupo sin feature, así que
  ninguna pareja es «de features distintas» y el Paso 2a se comporta exactamente como hoy (Non-Goal de la historia).
- Dos líneas son **de la misma feature** si su grupo es el mismo; en cualquier otro caso (dos encabezados distintos,
  o uno con feature y otro sin ella) son **de features distintas**.

**Alternativas rechazadas:**
- *Identificar la feature por el texto del encabezado:* dos encabezados idénticos (duplicado accidental) se tratarían
  como una sola feature y una fusión podría vaciar el segundo, justo lo que la historia evita. La identidad por
  posición es más segura y la duplicación la detecta el PO al leer el índice.
- *Considerar las líneas sueltas previas al primer encabezado de la misma feature que la primera:* fusionarlas
  movería una historia a una feature que no implementa (Non-Goal «mover a otra feature»).
- *Parsear `Dominio`, `Capacidad` y `Feature` del encabezado:* el skill no necesita las partes, solo el límite del
  grupo; un encabezado mal formado sigue delimitando su grupo (ver F-4).

### D-2 — Filtro de features distintas en el Paso 2a // satisface: AC-2 (Regla-2, Regla-3)

Los criterios C-1, C-3 y C-4 se evalúan como hoy; el filtro actúa **antes** de unir parejas en propuestas:

1. **C-1 y C-4:** una pareja que cumple el criterio y es de features distintas **no se une**; se registra como
   `no propuesta (features distintas)`.
2. **C-3:** la línea `mecánica` se une con la **primera hermana de su misma feature** que comparte con ella un archivo
   que no es índice. Si no la hay pero sí una hermana de otra feature, se registra **una** pareja
   `no propuesta (features distintas)` con la primera de ellas, en orden de aparición, y no se emite la línea
   «C-3 sin hermana». Sin hermana en ninguna feature, la línea «C-3 sin hermana» sigue igual.
3. Las propuestas se forman uniendo solo las parejas que quedan. Como toda pareja unida es de la misma feature, cada
   propuesta queda dentro de un único grupo: la línea fusionada ocupa el lugar de la primera, bajo su encabezado, y
   las líneas quitadas pertenecen a ese mismo grupo, que nunca queda vacío (Regla-3).
4. El **umbral de tamaño** se evalúa sobre las propuestas resultantes (sin cambios).
5. Cada pareja no propuesta se registra una vez, aunque cumpla varios criterios. `<Nombre 1>` es la línea que aparece
   antes.

C-5 no cambia: se evalúa sobre todas las líneas F1 con superficie, sin mirar las features.

**Alternativas rechazadas:**
- *Filtrar después de formar propuestas* (descartar una propuesta que cruce features): una cadena A–B (misma feature)
  y B–C (features distintas) perdería también la fusión válida A–B.
- *Proponer la fusión y avisar del cruce en la pregunta:* el PO podría confirmarla y vaciar una feature; Regla-2 dice
  MUST NOT proponer.
- *Elegir para C-3 la primera hermana de cualquier feature y descartarla después:* dejaría sin fusión una
  micro-historia que tiene una hermana válida más adelante en su propia feature.

### D-3 — Línea de resumen «features distintas» // satisface: AC-2 (Regla-2, Regla-4)

Nueva fila en la tabla de formas fijas del Paso 5 de `epic-generate-stories`:

| Caso | Línea |
|---|---|
| Features distintas | `- Fusión no propuesta · «<Nombre 1>» + «<Nombre 2>» — features distintas` |

- Va junto a las líneas `Fusión no propuesta` del umbral, en orden de aparición de `<Nombre 1>` y después de
  `<Nombre 2>`.
- Con una línea «features distintas», el bloque no muestra `- Sin propuestas de fusión ni avisos`.
- Se emite igual en modo manual y automático (el filtro no depende de la confirmación).
- En `/epic-generate-all-stories`, el Paso 5 añade «features distintas» a la lista de formas fijas que hereda; la
  línea va en el bloque `Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>` de su épica.

**Alternativa rechazada:** *no registrar nada:* el PO no sabría por qué dos historias que comparten un archivo no se
le propusieron, y AC-2 exige la línea.

### D-4 — Asignación de IDs conserva los encabezados // satisface: AC-1 (Regla-1, Regla-3)

En el Paso 2b de `epic-generate-stories`, la regla de conservación pasa a nombrar explícitamente los encabezados:
«Los encabezados de feature (`### `), las líneas F2/F3, los sub-ítems y el resto del archivo quedan **byte a byte
iguales**». Se añade: «Cada línea reescrita, y la línea fusionada, queda en la posición de su línea original, bajo su
mismo encabezado; una fusión nunca quita líneas de otro grupo (garantizado por el Paso 2a)». El orden de asignación
de IDs sigue siendo el de aparición en la sección, atravesando los grupos.

**Alternativa rechazada:** *reescribir la sección completa agrupando por feature:* cambiaría bytes fuera de las
líneas F1 (blancos, comentarios, líneas sueltas) e incumpliría Regla-1.

### D-5 — `/epic-generate-all-stories`: por referencia, con dos menciones // satisface: AC-2 fila 3 (Regla-4)

El skill sigue sin duplicar reglas. Cambios:

- Paso 4a, viñeta **Paso 2**: «capturar **ID**, **Nombre**, **Descripción**, **Estado** y **feature** (encabezado
  `### ` que precede a la línea)».
- Paso 4a, viñeta **Paso 2a**: añadir «solo dentro de una misma feature; las parejas de features distintas quedan
  como no propuestas».
- Paso 5: añadir `features distintas` a la enumeración de formas fijas heredadas.
- «Qué hace este skill»: la viñeta de revisión del desglose menciona «dentro de una misma feature».

**Alternativa rechazada:** *copiar las reglas de D-1…D-4 en el skill batch:* contradice su regla «la replica en modo
batch sin invocarlo… por referencia» y crea dos fuentes que divergirían.

### D-6 — Texto del SKILL.md de `epic-generate-stories` // satisface: AC-1, AC-2

- «Qué hace este skill», viñeta del Paso 2a: «… propone fusionar, **dentro de una misma feature**, las que…».
- «Qué hace este skill», viñeta de asignación: «… reescribiendo solo esas líneas de la sección, sin tocar sus
  encabezados de feature».
- Restricciones / Reglas, regla «solo modifica»: añadir «los encabezados de feature» a lo que queda byte a byte igual.
- Una nota de terminología tras «Qué hace»: «Encabezado de feature: la línea `### <Dominio>-<Capacidad>-<Feature>:`
  que agrupa historias (`domain-epic-lifecycle` §9). En los Pasos 4 y 5, “feature” sigue designando la línea de
  historia que se genera».
- Paso 2 (D-1), Paso 2a (D-2), Paso 2b (D-4), Paso 5 (D-3).

**Alternativa rechazada:** *renombrar «feature» → «historia» en todo el skill:* cambio amplio en pasos que esta
historia no toca (4a–4e, fallback, Salida); la nota de terminología elimina la ambigüedad con una línea (P12).

### D-7 — Evals primero (principio 11) // satisface: AC-1, AC-2 (Regla-1…Regla-4)

Antes de editar cada `SKILL.md`, añadir casos con el esquema de TC-009 / TC-006 (`id`, `name`, `type`, `description`,
`input`, `expected`, `threshold: 0.9`). Todos llevan `template_content` inline (el de TC-007 con la sección
`## Features/Historias <!-- sección obligatoria · clave: historias -->`), para no depender del orden de entrega de
STORY-208, y `epic_content` con la sección agrupada bajo `## Features/Historias`. En el contexto, `docs/templates/story-template.md`
incluye la línea de ejemplo Archivos de cambio y un criterio de salida nombra las tres historias, de modo que C-5 no
avisa.

`skills/epic-generate-stories/evals/evals.json` (1.3.0 → **1.4.0**):

- **TC-013** (happy-path, AC-1 · Regla-1): `### Compras-Gestionar pedidos-Cancelar pedido:` con «Cancelar pedido no
  enviado» (`src/cancelaciones.js`) y «Cancelar pedido pagado» (`src/reembolsos.js`), `### Compras-Gestionar
  pedidos-Consultar pedido:` con «Consultar pedido» (`src/consultas.js`); máximo en uso STORY-070. Espera
  `### Compras-Gestionar pedidos-Cancelar pedido:\n- [ ] **STORY-071** — Cancelar pedido no enviado:`,
  `- [ ] **STORY-072** — Cancelar pedido pagado:`, `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-073** — Consultar pedido:`
  e `Historias generadas`; no contiene `Fusión 1`, `features distintas` ni `no procesada`.
- **TC-014** (happy-path, AC-2 fila 1 · Regla-3): las dos líneas de «Cancelar pedido» citan `src/pedidos.js`;
  «Consultar pedido» cita `src/consultas.js`; respuesta `s`; máximo STORY-080. Espera
  `### Compras-Gestionar pedidos-Cancelar pedido:\n- [ ] **STORY-081** — Cancelar pedido no enviado + Cancelar pedido pagado:`,
  ``C-1 (`src/pedidos.js`)``, `— aplicada`, `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-082** — Consultar pedido:`;
  no contiene `STORY-083` ni `features distintas`.
- **TC-015** (edge-case, AC-2 fila 2 · Regla-2): «Cancelar pedido no enviado» (feature Cancelar pedido) y «Consultar
  pedido» (feature Consultar pedido) citan `src/pedidos.js`; «Cancelar pedido pagado» cita `src/reembolsos.js`; sin
  respuestas; máximo STORY-090. Espera
  `Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas`,
  `- [ ] **STORY-091** — Cancelar pedido no enviado:`, `- [ ] **STORY-092** — Cancelar pedido pagado:`,
  `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-093** — Consultar pedido:`; no contiene
  `¿Aplicar la fusión`, `Fusión 1 ·` ni `+ Consultar pedido`.

`skills/epic-generate-all-stories/evals/evals.json` (1.2.0 → **1.3.0**):

- **TC-009** (edge-case, AC-2 fila 3 · Regla-4): `changes/` contiene una sola épica,
  `changes/EPIC-47-gestion-de-pedidos/epic.md`, con la sección de TC-015; máximo STORY-100; sin conflictos. Espera
  `Revisión del desglose (ADR-0024) — EPIC-47-gestion-de-pedidos`,
  `Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas`,
  `- [ ] **STORY-101** — Cancelar pedido no enviado:` y
  `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-103** — Consultar pedido:`; no contiene
  `¿Aplicar la fusión 1 de` ni `+ Consultar pedido`.

Los casos de lista plana existentes (TC-009…TC-012 y TC-006…TC-008) quedan como regresión del Non-Goal «sin
encabezados, sin cambios». Los casos se ejecutan a criterio humano (`npm run test:eval -- epic-generate-stories --only TC-013`).

**Alternativas rechazadas:**
- *Fixture en disco:* los casos no necesitan reproducir un repositorio; el esquema inline es el de los casos vecinos.
- *Sin `template_content` (contexto «template de STORY-208»):* el caso fallaría si se ejecuta antes de implementar
  STORY-208.

### D-8 — FR-028 y FR-029 // satisface: AC-1, AC-2 (CS-7) · resuelve CR-001

- **FR-028**, añadir a la descripción: «En una sección de historias agrupada por feature, SHALL proponer fusionar
  solo líneas F1 bajo un mismo encabezado de feature, SHALL registrar en el resumen como fusión no propuesta cada
  pareja de features distintas que cumpla un criterio, y al asignar IDs SHALL dejar los encabezados de feature byte a
  byte iguales y cada historia bajo su encabezado.» Fuente: añadir `STORY-211 · EPIC-032`; `updated: 2026-12-05`.
- **FR-029**, añadir: «…con las mismas reglas de feature en cada épica del lote.» Fuente: añadir
  `STORY-211 · EPIC-032`; `updated: 2026-12-05`.

**Alternativa rechazada:** *ADR nuevo que reemplace a ADR-0024:* ADR-0024 decide qué parejas merecen una fusión en
una lista de líneas; el límite de feature es una restricción de la estructura de la sección (STORY-208), no un cambio
de los criterios, que siguen intactos en la lista plana. Basta con el requisito.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Generación de historias de una épica | modificar «Qué hace», Restricciones, Pasos 2, 2a, 2b y 5; nota de terminología | `skills/epic-generate-stories/SKILL.md` | AC-1, AC-2 |
| Evals de la generación individual | añadir TC-013…TC-015, versión 1.4.0 | `skills/epic-generate-stories/evals/evals.json` | AC-1, AC-2 |
| Generación en lote | modificar «Qué hace», Paso 4a (viñetas Paso 2 y 2a) y Paso 5 | `skills/epic-generate-all-stories/SKILL.md` | AC-2 |
| Evals del lote | añadir TC-009, versión 1.3.0 | `skills/epic-generate-all-stories/evals/evals.json` | AC-2 |
| Requisito de la generación individual | modificar descripción y fuente | `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md` | AC-1, AC-2 |
| Requisito del lote | modificar descripción y fuente | `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md` | AC-2 |

No cambian: `README.md` de ambos skills (no describen la revisión del desglose), `docs/domains/domain-epic-lifecycle.md`
(el párrafo «Encabezados de feature» de STORY-208 ya fija que `###` agrupa y no es historia), ADR-0024, `package.json`
ni los destinos de runtime.

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| Feature de una línea (Paso 2) | número de línea del último `### ` anterior dentro de la sección, o «sin feature»; sección sin `###` = plana | AC-1, AC-2 |
| Pareja no propuesta (Paso 2a → Paso 5) | `(<Nombre 1>, <Nombre 2>)` en orden de aparición, una vez por pareja | AC-2 |
| Línea de resumen | `- Fusión no propuesta · «<Nombre 1>» + «<Nombre 2>» — features distintas` | AC-2 |
| Pregunta de fusión (manual) | sin cambios: `¿Aplicar la fusión <n>? (s / n)` / `¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)`, solo para propuestas de una misma feature | AC-2 |
| Escritura de `epic.md` (Paso 2b) | solo cambian las líneas F1 (y las quitadas de una fusión confirmada); encabezados `###`, F2/F3, sub-ítems y resto byte a byte iguales salvo `updated:` | AC-1 |
| Referencia batch → individual | `epic-generate-all-stories` Paso 4a aplica Pasos 1b, 2, 2a y 2b de `epic-generate-stories` | AC-2 |

## Esquema de datos

Registro interno por línea de historia tras el Paso 2: `{ ID | null, Nombre, Descripción, Estado, Feature }`, con
`Feature = <número de línea del encabezado> | sin-feature`. Resultado del Paso 2a:
`{ líneas F1 tras fusiones, propuestas[], no-propuestas[{ Nombre 1, Nombre 2, motivo: umbral | features distintas }], avisos[] }`.

## Flujos clave

### F-1 — Asignar IDs en una épica agrupada sin fusiones // AC-1
Paso 2 captura feature de cada línea → Paso 2a no encuentra parejas → Paso 2b reescribe las tres F1 como F2 en su
sitio → los dos `###` quedan iguales → resumen `Sin propuestas de fusión ni avisos` → `/epic-format-validation`
sobre la épica resultante: `APPROVED` (gate de STORY-208).

### F-2 — Fusión dentro de una feature // AC-2 fila 1
C-1 (`src/pedidos.js`) entre dos líneas del mismo grupo → propuesta 1 → `s` → línea fusionada F2 en el lugar de la
primera, bajo `### Compras-Gestionar pedidos-Cancelar pedido:`, y la segunda se quita → resumen `— aplicada`.

### F-3 — Pareja de features distintas // AC-2 filas 2 y 3
C-1 (`src/pedidos.js`) entre líneas de grupos distintos → no se une → sin pregunta → tres IDs → resumen
`Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas`; en el lote, dentro
del bloque de su épica.

### F-4 — Degradación // P7
- Encabezado mal formado (`### Cancelar pedido:`): sigue delimitando su grupo; el skill no lo valida ni falla; el
  defecto lo reporta `/epic-format-validation` (`formato-feature`).
- Feature ya vacía antes de generar: el skill no la crea ni la arregla; la reporta el gate (`feature-sin-historias`).
- Líneas sueltas antes del primer encabezado: grupo propio, nunca se fusionan con una línea de una feature.
- `###` dentro de un bloque de código de la sección: no es encabezado (misma regla que el gate).
- Modo automático: no pregunta ni fusiona; la línea «features distintas» se emite igual.
- Épica plana: sin cambio de comportamiento.

### F-5 — Puntos de cambio // P6
La identidad de la feature (D-1) y el filtro (D-2) viven solo en `epic-generate-stories`; el lote los hereda por
referencia. Si STORY-208 cambiara la forma del encabezado, este skill no cambia: solo depende de que empiece por
`### `.

## Decisiones de complejidad justificada

- **Identidad por número de línea y no por texto:** evita el único caso (encabezados duplicados) en que una fusión
  podría vaciar una feature; no añade estructura, solo fija qué se compara.
- **Regla específica para C-3:** sin ella, la «primera hermana» podría estar en otra feature y la micro-historia
  perdería una hermana válida; es una precisión de una frase, no un mecanismo nuevo.
- **Una línea de resumen por pareja:** necesaria para AC-2; deduplicar evita repetirla por cada criterio.
- Nada más: sin script, sin cambios en C-5, umbral, README ni dominio.

## Contratos de verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | IDs asignados con los dos encabezados byte a byte iguales y cada historia bajo el suyo | eval TC-013 de `epic-generate-stories` (manual, a criterio humano) | AC-1 |
| 2 | La épica resultante aprueba el gate de formato | `/epic-format-validation` sobre la salida de TC-013 → `APPROVED` (manual; requiere STORY-208 implementada) | AC-1 |
| 3 | Fusión propuesta y aplicada dentro de una feature, bajo su encabezado | eval TC-014 (manual) | AC-2 fila 1 |
| 4 | Sin propuesta entre features distintas y con la línea de resumen | eval TC-015 (manual) | AC-2 fila 2 |
| 5 | Mismo comportamiento en el lote | eval TC-009 de `epic-generate-all-stories` (manual) | AC-2 fila 3 |
| 6 | La lista plana no cambia de comportamiento | evals existentes TC-009…TC-012 y TC-006…TC-008 (manual, regresión) | Non-Goal |
| 7 | FR-028 y FR-029 describen el agrupamiento | lectura + `npm run verify:repository` | CS-7 |
| 8 | Gate determinista del repo (JSON válido, layout fijo, wikilinks) | `npm test` y `npm run verify:repository` | todos |

## Risks / Trade-offs

- **[Riesgo] Uso heredado de «feature» = línea de historia en los Pasos 4–5** → el agente que ejecuta el skill podría
  confundirlo con el encabezado. → Mitigación: nota de terminología (D-6); el renombrado completo queda fuera de
  alcance.
- **[Riesgo] STORY-208 no implementada al entregar STORY-211** → el template central conserva `## Historias` y una
  épica agrupada no se validaría. → Mitigación: los evals llevan `template_content` propio; el contrato 2 se verifica
  tras STORY-208 (dependencia declarada en la historia).
- **[Trade-off] Dos historias que comparten archivo en features distintas no se fusionan** → pueden pagar dos veces el
  diseño del mismo archivo (lo que ADR-0024 quiere evitar). Es la decisión de la historia: el PO, que ve la línea de
  resumen, puede mover una historia de feature a mano antes de volver a generar.
- **[Trade-off] Línea suelta antes del primer encabezado nunca se fusiona con una agrupada**, aunque compartan
  archivos: coherente con «no mover historias de feature».

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → D-1, D-4, D-7 (TC-013), contrato 2; AC-2 fila 1 → D-2, D-7 (TC-014); fila 2 → D-2, D-3, D-7
  (TC-015); fila 3 → D-5, D-7 (TC-009 lote). Regla-1 → D-4; Regla-2 → D-2, D-3; Regla-3 → D-1, D-2; Regla-4 → D-5.
  CS-7 → D-7, D-8.
- **Ambigüedad:** «misma feature» = mismo encabezado por posición; «sin feature» es un grupo propio; C-3 fijado; orden
  y deduplicación de la línea de resumen fijados.
- **Nombres:** «encabezado de feature», «grupo», «features distintas» iguales a STORY-208/210; «Fusión no propuesta»
  reutiliza la forma existente del umbral.
- **Estructura:** sin dependencias cíclicas; el lote depende del individual por referencia, nunca al revés; cada paso
  conserva una responsabilidad (2 captura, 2a decide, 2b escribe, 5 informa).

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: CS-7 de EPIC-032 exige que FR-028 y FR-029 describan el agrupamiento por feature, y STORY-208 (D-10)
  asigna esa actualización a STORY-211, pero la línea `Archivos de cambio` de la historia no los incluye.
- **Documento afectado**: story.md (notas) / design.md (D-8)
- **Acción requerida**: incluir FR-028 y FR-029 en el plan (D-8); el PO puede añadirlos a `Archivos de cambio` de
  story.md.

### CR-002
- **Tipo**: ajuste de implementación
- **Descripción**: al implementar (2026-12-06), las versiones de partida de los manifiestos eran 1.3.1 y 1.2.1 (no
  1.3.0 y 1.2.0); se subieron igualmente a 1.4.0 y 1.3.0. El `template_content` de los casos nuevos parte del de
  TC-007 pero refleja el template real tras STORY-208: incluye `## Objetivo` (obligatoria) y el encabezado de feature
  de ejemplo, y el `epic_content` incluye `## Objetivo`, para que la épica que deja TC-013 apruebe el gate de formato
  también contra `docs/templates/epic-template.md` (contrato 2). FR-028 y FR-029 llevan `updated: 2026-12-06`, fecha
  real de la edición.
- **Documento afectado**: design.md (D-7, D-8)
- **Acción requerida**: ninguna.

### CR-003
- **Tipo**: corrección de contrato (rework round 1, ADR-0022)
- **Descripción**: el 2026-12-07 20:35, la re-ejecución aislada de TC-014 falló (missing `C-1 (`src/pedidos.js`)`,
  ratio 0.75 < 0.9): el skill emitió `C-1 (src/pedidos.js)` sin backticks en el prompt, el resumen y la línea
  `Origen`. Causa raíz: la fila C-1 de la tabla de criterios de `SKILL.md` (`:193`) define la etiqueta como
  meta-placeholder (`` `C-1 (<archivos compartidos entre backticks, separados por ", ">)` ``) y el bloque del prompt
  del Paso 2a (`:208-216`) usa `<criterios>` sin ejemplo renderizado; el único ejemplo con backticks está en el Paso 5
  (`:425`). El formato resultó no-determinista en el caso de un solo archivo compartido (TC-014 lo tiró; TC-009, con
  dos archivos, lo conservó). No es del runner (match literal correcto; en la misma salida los backticks de contenido
  se conservan) ni del eval (D-7/F-2 fijan la cadena con backticks). Corrección: formato fijo de la etiqueta C-1 en
  `SKILL.md:193` con doble backtick (convención de `SKILL.md:339`) y ejemplo renderizado en el Paso 2a con ruta neutra;
  TC-014 se mantiene estricto; `epic-generate-all-stories` hereda por referencia y no se toca; ADR-0024 y FR-028 solo
  fijan semántica y no se editan.
- **Documento afectado**: `skills/epic-generate-stories/SKILL.md` (`:193`, `:208-216`)
- **Acción requerida**: aplicar el fix (round 1 de `fix-directives.md`), re-ejecutar TC-014 (×2) y la regresión
  TC-009/TC-013/TC-015 + lote TC-009, y actualizar `implement-report.md` y `verify-report.md` con la evidencia.
