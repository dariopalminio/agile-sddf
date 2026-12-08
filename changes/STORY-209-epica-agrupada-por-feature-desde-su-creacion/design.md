---
alwaysApply: false
type: design
id: STORY-209
slug: STORY-209-epica-agrupada-por-feature-desde-su-creacion-design
title: "Design: Épica agrupada por feature desde su creación"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-209
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-209-epica-agrupada-por-feature-desde-su-creacion
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-209-epica-agrupada-por-feature-desde-su-creacion]]

## Context

STORY-209 es la historia de escritura de EPIC-032 (CS-3 y la parte de CS-7 que toca FR-025). Depende de STORY-208
(PLAN/DONE, sin implementar): esa historia fija el contrato del encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:`
en `domain-epic-lifecycle` §9, retitula «Features/Historias» la sección de clave `historias` de la plantilla y hace
que `/epic-format-validation` valide su forma (4c.2: tres partes no vacías separadas por `-`, `:` final, al menos una
línea `- ` bajo cada feature). STORY-209 consume ese contrato; no lo redefine.

**Estado verificado el 2026-12-05:**

| Fuente | Estado actual |
|---|---|
| `skills/epic-creation/SKILL.md` (338 líneas) | Paso 4 «Clave `historias`»: pide `Nombre: descripción breve` de forma iterativa (varias por mensaje o una a una, hasta «listo») y escribe cada respuesta como F1 `- {Nombre}: {descripción}`. Paso 6 escribe cada sección bajo `## {título}` en el orden del template. Paso 7 invoca `/epic-format-validation` y lee `verdict` |
| `skills/epic-creation/SKILL.md` «Restricciones» | Secciones por `clave:`, nunca por título; F1/F2/F3 y `SMOKE-N` son contrato de dominio (§9); no asigna `STORY-NNN` |
| `skills/epic-creation/evals/evals.json` (1.2.0, TC-001…TC-008) | TC-001 (contexto «lista 2 historias (Nombre: descripción)») y TC-005 (`user_responses` con las historias en una sola respuesta; espera `- Pasarela de pago: integración con Stripe`) asumen la lista plana. TC-002, TC-007, TC-008 no detallan historias |
| `skills/epic-creation/README.md` | «Produces»: historias como planificadas (F1, sin ID) |
| `skills/epic-creation/examples/test-01-epic-minimo.md`, `test-02-epic-completo.md` | Fase 3 y «Output esperado del archivo» muestran la lista plana bajo `## Historias` |
| `docs/requirements/functional/FR-025-creacion-interactiva-de-una-epica.md` | Sin mención de features; Fuente `epic-creation · STORY-051 · EPIC-10` |
| `docs/domains/domain-epic-lifecycle.md` §9, tabla de formatos, fila F1 | «la escriben `epic-creation` y `epic-from-project-plan` desde `product/roadmap.md`» |
| `scripts/run-evals.js:1050` | Califica con `block.includes(needle)`: una aguja de `contains` puede abarcar varias líneas |
| Pruebas unitarias | Ningún `test/*.test.js` lee `skills/epic-creation/SKILL.md` (solo el seed del template, UT-002) |
| `sddf.config.yaml` | Sin `skills.plan`: no hay skills complementarios de la fase plan |

Stack: solo Markdown + Node.js (`node --test`) sin dependencias. `epic-creation` es un skill de instrucciones sin
script. Los destinos de runtime (`.claude/`, `.codex/`, `.github/`, `.opencode/`, `.agents/`) son salida de
`agile-sddf install` y no se editan.

## Goals / Non-Goals

**Goals:**

- `/epic-creation` pide, para cada historia, su feature con la forma `<Dominio>-<Capacidad>-<Feature>` y la vuelve a
  pedir mientras esté mal formada, sin registrar la historia (AC-2, Regla-4).
- `/epic-creation` escribe cada historia F1 bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature,
  un encabezado por feature, en el orden de su primera aparición y sin `STORY-NNN` (AC-1, Regla-1…Regla-3).
- La épica creada obtiene `APPROVED` de `/epic-format-validation` (AC-1).
- FR-025, el README, los ejemplos y `evals.json` del skill recogen el comportamiento (CS-7, parte de esta historia).

**Non-Goals:**

- Proponer dominio, capacidad o feature a partir del nombre de la historia.
- Cambiar `/epic-from-project-plan` (sigue escribiendo la lista plana, válida).
- Cambiar la plantilla, §9 «Encabezados de feature» o `/epic-format-validation` (STORY-208).
- Ofrecer a `/epic-creation` un modo de lista plana: las épicas que crea salen siempre agrupadas (Supuesto de la
  historia).
- `CHANGELOG.md` no se edita (lo escribe `/epic-ship`).

## Decisions

### D-1 — Pregunta de la feature por historia // satisface: AC-1, AC-2 (Regla-4)

El Paso 4 «Clave `historias`» conserva la recogida de historias (`Nombre: descripción breve`, varias por mensaje o una a
una, hasta «listo»). Tras recibir cada historia, y en el orden en que llegaron si vinieron varias juntas, pregunta su
feature:

> "¿A qué feature pertenece «{Nombre}»? Escríbela como `<Dominio>-<Capacidad>-<Feature>` (ej.
> `Compras-Gestionar pedidos-Cancelar pedido`) o indica el número de una feature ya usada: {lista numerada de las
> features registradas, si hay alguna}."

- Una sola respuesta con las tres partes, porque el encabezado y los ejemplos de AC-1/AC-2 usan esa forma literal; la
  pregunta nombra el dominio, la capacidad y la feature (narrativa de la historia).
- El número de una feature ya registrada equivale a escribirla de nuevo; un número inexistente es una feature mal
  formada (D-2).
- Mientras la historia espera su feature, la respuesta `descartar` la elimina sin registrarla y se sigue con la
  siguiente; `listo` no cierra la lista con una historia pendiente: se vuelve a pedir la feature.

**Alternativas rechazadas:**
- *Tres preguntas separadas (dominio, capacidad, feature) por historia:* triplica las interacciones de una épica de 5
  historias (15 preguntas) y no evita el error de AC-2: la validación de partes vacías y guiones internos sigue siendo
  necesaria.
- *Pedir primero las features y luego las historias de cada una:* obliga a conocer todas las features antes de listar
  historias y cambia el diálogo de AC-1, donde la feature se asigna historia a historia.
- *Formato combinado en una línea (`<Feature> | Nombre: descripción`):* introduce un separador nuevo que puede aparecer
  en la descripción y complica corregir solo la feature.

### D-2 — Validación de la feature // satisface: AC-2 (Regla-4)

Normalización y regla, idénticas en su resultado a 4c.2 de `/epic-format-validation` (STORY-208 D-4), para que lo que
acepta `/epic-creation` nunca lo rechace el gate:

1. Recortar espacios en los extremos de la respuesta; si termina en `:`, quitar ese `:` final.
2. Dividir por el guion ASCII `-`. Es válida si hay **exactamente tres** partes y ninguna queda vacía tras recortar sus
   espacios.
3. Forma canónica: las tres partes recortadas unidas por `-` (ej. `Compras - Gestionar pedidos - Cancelar pedido` →
   `Compras-Gestionar pedidos-Cancelar pedido`).

Si no es válida, la historia no se registra y se repite la pregunta con este aviso (los tres ejemplos de AC-2 lo
reciben: 2 partes, parte vacía, 4 partes):

> "La feature debe tener la forma `<Dominio>-<Capacidad>-<Feature>`: tres partes no vacías separadas por `-`, sin
> guiones dentro de cada parte."

**Alternativas rechazadas:**
- *Aceptar más de tres partes uniendo las sobrantes a la feature:* el gate (STORY-208 D-4) la rechazaría como
  `formato-feature`; además el guion es el separador (Supuesto de la historia).
- *Validar solo al final, en el Paso 7 con el gate:* incumple AC-2 (la historia no debe registrarse) y obliga al PO a
  corregir el archivo en lugar de la respuesta.

### D-3 — Identidad y orden de las features // satisface: AC-1 (Regla-2)

- Dos respuestas son la misma feature si sus formas canónicas son **idénticas** (sensible a mayúsculas y tildes).
- Las features se registran en el orden de su primera aparición; cada historia se añade a su feature en el orden en
  que se dio.

**Alternativas rechazadas:**
- *Comparar sin distinguir mayúsculas:* obliga a decidir qué grafía escribir en el encabezado; la reutilización por
  número (D-1) ya evita las variantes accidentales.
- *Ordenar los encabezados alfabéticamente:* incumple Regla-2.

### D-4 — Escritura de la sección agrupada // satisface: AC-1 (Regla-1, Regla-2, Regla-3)

El Paso 6, para la sección de clave `historias`, escribe bajo `## {título}` (título leído del template) un bloque por
feature, en el orden de D-3:

- `### {feature canónica}:`
- una línea F1 `- {Nombre}: {descripción}` por cada historia de esa feature, sin checkbox ni `STORY-NNN`.

Sin línea en blanco entre bloques, igual que los ejemplos de la plantilla (STORY-208 D-1). Ninguna feature queda vacía
por construcción (solo se registra una feature junto con una historia), de modo que el gate no puede reportar
`feature-sin-historias` ni `formato-feature` sobre una épica recién creada.

Resultado para AC-1:

```markdown
## Features/Historias
### Compras-Gestionar pedidos-Cancelar pedido:
- Cancelar pedido no enviado: <descripción>
- Cancelar pedido pagado: <descripción>
### Compras-Gestionar pedidos-Consultar pedido:
- Consultar estado del pedido: <descripción>
```

**Alternativas rechazadas:**
- *Línea en blanco entre bloques:* válida para el gate, pero añade una segunda forma que `/epic-generate-stories`
  (STORY-211) tendría que conservar; la plantilla no la usa.
- *Escribir las líneas en el orden de entrada repitiendo encabezados:* incumple Regla-2.

### D-5 — Texto del SKILL.md // satisface: AC-1, AC-2

En `skills/epic-creation/SKILL.md`:

1. Frontmatter `description`: sin cambios de disparadores; se añade «con las historias agrupadas por feature».
2. «Qué hace este skill»: el bullet de F1 pasa a «Escribe las historias como planificadas (F1, sin ID) bajo el
   encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature…».
3. «Restricciones / Reglas»: añadir que el encabezado de feature es contrato de dominio (§9) y que toda feature se
   valida (D-2) antes de registrar su historia.
4. Paso 4 «Clave `historias`»: D-1, D-2 y D-3 (pregunta, aviso de reintento, `descartar`, reutilización por número).
5. Paso 6: D-4 (bloque por feature, orden, sin línea en blanco).

La pregunta de historias deja de decir «historias (features)», que confundía ambos niveles: «¿Qué historias incluye
**<título>**?».

**Alternativa rechazada:** *mover la lógica a un script Node:* el skill no tiene scripts y la validación es de tres
reglas; un script exigiría pruebas e instalación para una regla que el gate ya comprueba en el Paso 7.

### D-6 — Evals primero (principio 11) // satisface: AC-1, AC-2

`skills/epic-creation/evals/evals.json` (1.2.0 → **1.3.0**), antes de editar `SKILL.md`. Todos los casos nuevos usan
`template_content` con la sección de STORY-208 D-1 (`## Features/Historias <!-- sección obligatoria · clave:
historias -->`, guía y dos `###` de ejemplo) y el resto de secciones de TC-005:

- **TC-009** (happy-path, AC-1): `user_responses` «Gestión de pedidos», alcance, `Cancelar pedido no enviado: …`,
  `Compras-Gestionar pedidos-Cancelar pedido`, `Consultar estado del pedido: …`, `Compras-Gestionar pedidos-Consultar
  pedido`, `Cancelar pedido pagado: …`, `1` (reutiliza la primera feature), `listo`, criterio, smoke test, `ninguna`.
  `contains`: la aguja multilínea `### Compras-Gestionar pedidos-Cancelar pedido:\n- Cancelar pedido no enviado:` …
  `\n- Cancelar pedido pagado:`, la aguja `### Compras-Gestionar pedidos-Consultar pedido:\n- Consultar estado del
  pedido:`, `## Features/Historias`, `APPROVED`. `not_contains`: `STORY-`, `NEEDS-REFINEMENT`, `- [ ] Cancelar`.
- **TC-010** (edge-case, AC-2, las tres filas del esquema): tras `Cancelar pedido no enviado: …`, las respuestas
  `Compras-Cancelar pedido`, `Compras--Cancelar pedido`, `Compras-Gestionar-pedidos-Cancelar pedido` y por último
  `Compras-Gestionar pedidos-Cancelar pedido`. `contains`: `<Dominio>-<Capacidad>-<Feature>`, `tres partes no vacías`,
  `### Compras-Gestionar pedidos-Cancelar pedido:`, `APPROVED`. `not_contains`: `### Compras-Cancelar pedido:`,
  `### Compras--Cancelar pedido:`, `### Compras-Gestionar-pedidos-Cancelar pedido:`, `STORY-`.
- **TC-005** (regresión, se actualiza): sus `user_responses` añaden una feature tras cada historia
  (`Pagos-Cobrar pedidos-Pagar con tarjeta`, `Pagos-Consultar pagos-Ver historial`) y `contains` añade
  `### Pagos-Cobrar pedidos-Pagar con tarjeta:`; conserva su template v2 con `## Historias` (prueba que el título se lee
  del template y que la agrupación no depende de él).
- **TC-001** (se actualiza): el contexto indica que cada historia se asigna a una feature `<Dominio>-<Capacidad>-<Feature>`.

Los casos se ejecutan a criterio humano (`npm run test:eval -- epic-creation --only TC-009`), según AGENTS.md.

**Alternativas rechazadas:** *tres casos para AC-2 (uno por fila):* los tres rechazos se encadenan en una sola
conversación y el `not_contains` de cada encabezado mal formado los cubre por separado; *dejar TC-005 intacto:* su
diálogo dejaría sin respuesta la pregunta de la feature y el caso fallaría.

### D-7 — Requisito, dominio y documentación del skill // satisface: AC-1 (CS-7)

- **FR-025:** añadir a la descripción «Para cada historia SHALL pedir su feature con la forma
  `<Dominio>-<Capacidad>-<Feature>`, volver a pedirla sin registrar la historia mientras no tenga tres partes no vacías
  separadas por `-`, y escribir cada historia planificada (F1) bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:`
  de su feature, con un único encabezado por feature en el orden de su primera aparición.» Fuente: añadir
  `STORY-209 · EPIC-032`; `updated: 2026-12-05`.
- **`domain-epic-lifecycle` §9, fila F1:** «la escriben `epic-creation` (bajo el encabezado de su feature) y
  `epic-from-project-plan` (lista plana) desde `product/roadmap.md`». La regla de forma sigue siendo la de
  «Encabezados de feature» (STORY-208); aquí solo se corrige quién escribe qué.
- **README.md:** «Produces» menciona el agrupamiento por feature.
- **Ejemplos `test-01` y `test-02`:** la Fase 3 asigna una feature a cada historia y el «Output esperado del archivo»
  muestra la sección agrupada bajo el título del template vigente (`## Features/Historias`).

**Alternativa rechazada:** *dejar ejemplos y §9 como están:* describirían un comportamiento que ya no existe
(regla de veracidad de AGENTS.md).

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Skill de creación de épica | modificar description, «Qué hace», Restricciones, Paso 4, Paso 6 | `skills/epic-creation/SKILL.md` | AC-1, AC-2 |
| Evals del skill | añadir TC-009, TC-010; actualizar TC-001, TC-005; versión 1.3.0 | `skills/epic-creation/evals/evals.json` | AC-1, AC-2 |
| README del skill | modificar «Produces» | `skills/epic-creation/README.md` | AC-1 |
| Ejemplos del skill | modificar Fase 3 y output esperado | `skills/epic-creation/examples/test-01-epic-minimo.md`, `test-02-epic-completo.md` | AC-1 |
| Requisito | modificar descripción y fuente | `docs/requirements/functional/FR-025-creacion-interactiva-de-una-epica.md` | AC-1, AC-2 |
| Contrato de `epic.md` | modificar la fila F1 de §9 | `docs/domains/domain-epic-lifecycle.md` | AC-1 |

No cambian: la plantilla y su seed, `/epic-format-validation` (STORY-208), `skills/epic-creation/examples/test-03-*`
(trata el conflicto de directorio, sin historias), `package.json` (no hay skill nuevo) ni los destinos de runtime.

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| Pregunta de feature | Por historia: `<Dominio>-<Capacidad>-<Feature>` o número de feature ya usada; `descartar` elimina la historia pendiente | AC-1, AC-2 |
| Aviso de reintento | «La feature debe tener la forma `<Dominio>-<Capacidad>-<Feature>`: tres partes no vacías separadas por `-`, sin guiones dentro de cada parte.» | AC-2 |
| Sección escrita | `## {título}` → por feature: `### {D}-{C}-{F}:` + líneas F1 `- {Nombre}: {descripción}` | AC-1 |
| Contrato consumido | Encabezado de feature de §9 y regla 4c.2 de `/epic-format-validation` (STORY-208) | AC-1 |

## Esquema de datos

Estado interno del Paso 4 (no se persiste):

- `features`: lista ordenada de `{ canónica, historias: [ { nombre, descripción } ] }` — orden de primera aparición.
- `pendiente`: la historia recibida que espera una feature válida (a lo sumo una a la vez).

Una historia solo entra en `features` con una feature válida; una feature solo entra con su primera historia.

## Flujos clave

### F-1 — Épica de AC-1 // AC-1
Historia «Cancelar pedido no enviado» → feature `Compras-Gestionar pedidos-Cancelar pedido` (nueva, #1) → «Consultar
estado del pedido» → `Compras-Gestionar pedidos-Consultar pedido` (nueva, #2) → «Cancelar pedido pagado» → `1` →
`listo` → Paso 6 escribe dos encabezados (orden #1, #2) con 2 y 1 líneas F1 → Paso 7: `APPROVED`.

### F-2 — Feature mal formada // AC-2
«Cancelar pedido no enviado» → `Compras-Cancelar pedido` (2 partes) → aviso, historia pendiente → `Compras--Cancelar
pedido` (parte vacía) → aviso → `Compras-Gestionar-pedidos-Cancelar pedido` (4 partes) → aviso → feature válida →
historia registrada.

### F-3 — Degradación // P7
- Template del proyecto con `## Historias` y sin ejemplos `###` (instalación previa a STORY-208): el título se lee del
  template y la sección sale agrupada igualmente; la valida el gate instalado con la misma versión del paquete.
- Gate en `NEEDS-REFINEMENT` (Paso 7): volver al Paso 4 para la sección indicada vuelve a pedir historias y features.
- El PO no conoce la feature de una historia: `descartar` evita bloquear la entrevista; puede añadirla después a mano.

### F-4 — Puntos de cambio // P6
La forma del encabezado vive en §9 y en 4c.2 (STORY-208); `/epic-creation` solo replica su resultado en D-2. Si el
contrato cambiara (otro separador, otro número de partes), cambian D-2 y el aviso, no el resto del flujo.

## Decisiones de complejidad justificada

- **Reutilizar una feature por número:** sin ella, AC-1 exige reescribir la feature idéntica letra a letra; un error
  de tipeo crea un segundo encabezado con una sola historia, válido para el gate pero equivocado.
- **`descartar`:** la regla «no registrar hasta recibir una feature válida» sin salida dejaría la entrevista sin final si
  el PO no conoce la feature.
- Nada más: sin script, sin modo plano, sin propuesta automática de features (Non-Goal).

## Contratos de verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Encabezados únicos, en orden de primera aparición, con sus historias F1 sin `STORY-NNN`; gate `APPROVED` | eval TC-009 (manual, a criterio humano) | AC-1 |
| 2 | Las tres features mal formadas se vuelven a pedir y no producen encabezado | eval TC-010 (manual) | AC-2 |
| 3 | El título se sigue leyendo del template y la agrupación no depende de él | eval TC-005 actualizado (manual) | AC-1 |
| 4 | `evals.json` válido y con inventario correcto | `npm run verify:repository` | todos |
| 5 | Gate determinista del repo | `npm test` y `npm run verify:repository` | todos |

## Risks / Trade-offs

- **[Riesgo] Se implementa antes que STORY-208:** el gate aún no conoce los `###` y la épica creada daría
  `NEEDS-REFINEMENT`. → Mitigación: STORY-208 es dependencia declarada; `story-implement` de STORY-209 empieza tras su
  entrega (orden del índice de EPIC-032).
- **[Trade-off] Una pregunta más por historia:** el diálogo se alarga; la reutilización por número lo acota.
- **[Trade-off] Agujas multilínea en TC-009:** dependen de que la salida del eval muestre el archivo sin líneas
  intermedias; es la forma de D-4, sin línea en blanco.

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → D-1, D-3, D-4, D-5, D-6, D-7; AC-2 → D-1, D-2, D-6. Regla-1 → D-4; Regla-2 → D-3, D-4;
  Regla-3 → D-4; Regla-4 → D-2. Sin AC sin elemento.
- **Ambigüedad:** «tres partes» = exactamente tres no vacías tras recortar; «misma feature» = forma canónica idéntica;
  `listo` con historia pendiente y `descartar` resueltos.
- **Nombres:** «feature», «encabezado de feature», «forma canónica» y `<Dominio>-<Capacidad>-<Feature>` se usan igual que
  en STORY-208 y §9.
- **Estructura:** sin dependencias cíclicas; `/epic-creation` depende del contrato (§9) y del veredicto del gate, no de
  su implementación.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: «Archivos de cambio» de la historia lista solo `SKILL.md` y `evals.json`, pero CS-7 exige que FR-025
  describa el agrupamiento, y el README, los ejemplos y la fila F1 de §9 describen la lista plana que deja de escribirse.
- **Documento afectado**: design.md (D-7)
- **Acción requerida**: incluir FR-025, README, `test-01`, `test-02` y la fila F1 de §9 en el plan (incluido en
  Componentes afectados).
