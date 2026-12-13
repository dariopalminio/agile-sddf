---
name: story-analyze
description: >-
  Genera analyze.md auditando la coherencia entre story.md, design.md y testcases.md/tasks.md antes de implementar.
  Usar para detectar desalineaciones (requiere testcases.md o tasks.md).
  Invocar para "analizar plan de historia", "auditar historia", "story-analyze",
  "inconsistencias de diseño" o "chequear story antes de implementar".
---

# Skill: `/story-analyze`

## Objetivo

Audita la coherencia entre `story.md`, `design.md` y `testcases.md`/`tasks.md` antes de codificar.
Es de solo lectura: correlaciona y escribe `analyze.md` con un veredicto `APPROVED` o `NEEDS-CHANGES` en `## Veredicto` y en `verdict`.
Con `APPROVED` deja `story.md` en `PLAN/DONE` (ADR-0022), en modo manual y Agent; con `NEEDS-CHANGES` no cambia su estado.

## Parámetros

| Parámetro / entrada | Uso |
|---|---|
| `{story_id}` | ID de la historia (ej. `STORY-059`) |
| `{story_path}` · `--output {path}` | Opcionales: directorio de la historia y ruta del reporte |
| Modo manual | `/story-analyze {story_id}`: interactivo, muestra el resumen y pide confirmación |
| Modo Agent | Invocado por `story-plan`: guarda sin confirmación y le reporta |
| `story.md` · `design.md` | Obligatorios; sin ellos la ejecución se detiene |
| `tasks.md` | Obligatorio con `kind: docs`; si no, requerido si falta `testcases.md`, y su ausencia omite las correlaciones tarea↔diseño con `⚠️`. Habilita `/story-implement-tasks` |
| `testcases.md` | Con `kind: docs` no aplica: no se usa ni se borra (ADR-0024); si no, requerido si falta `tasks.md`, y su ausencia omite su cobertura con `⚠️`. Habilita `/story-implement` |
| `epic.md`, template de épica y del reporte | Opcionales (Pasos 5 y 7) |

## DoD aplicable

| Elemento | Valor |
|---|---|
| Etapa | `plan` |
| Archivo | `docs/guardrails/dod-story-plan.md` |
| Override | `sddf.config.yaml › guardrails.dod.story.plan` |
| Enforcement | el campo `enforcement` del frontmatter del archivo: `error` bloquea la transición; `warn` informa los criterios incumplidos sin bloquear |

Resolución (primera coincidencia):

1. `sddf.config.yaml › guardrails.dod.story.plan` → `docs/guardrails/<slug>.md`
2. Convención: `docs/guardrails/dod-story-plan.md`
3. Ninguno existe → emitir `⚠️ DoD de la etapa plan no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic` y continuar sin validación DoD PLAN.

Se carga **solo** ese archivo: sus criterios son todas sus líneas `- [ ]`. Es el quality gate de la Correlación 5 antes de escribir `PLAN/DONE`.

## Reglas

- Solo lectura: no modificar los artefactos analizados ni el código fuente, no generar diseño, tareas ni código y no corregir inconsistencias.
- Sin `testcases.md` ni `tasks.md`, o con `kind: docs` sin `tasks.md`, el análisis se rechaza (Paso 4b).
- Un hallazgo ERROR (tipo A, B, E o G) determina el veredicto `NEEDS-CHANGES` (Paso 6), que bloquea la transición a `PLAN/DONE`.
- Aplicar el contrato de `docs/policies/validation-contract-policy.md`.
- Ante incertidumbre en la evaluación DoD, usar `⚠️` en lugar de `❌` (regla de duda).
- Cada hallazgo cita archivo, sección y línea; no se admiten mensajes genéricos.
- Guardar en UTF-8 sin BOM: `Ã³` o `ðŸ“–` delatan un error de codificación que hay que corregir.

Redacción de `analyze.md`:

1. Presupuesto ≤ 100 líneas: si se supera, acortar textos a una línea y quitar la línea en blanco tras cada encabezado; nunca omitir un `INC-NNN` ni una fila `❌`/`⚠️`.
2. Detallar solo hallazgos y criterios incumplidos; lo superado va en la línea de conteo de su sección y en el Resumen.
3. Remitir por ID (AC-n, T-NN, C-n); no copiar la descripción de los AC, las tareas ni los componentes.
4. No copiar los comentarios ni los placeholders de la plantilla.
5. Conservar sus encabezados, orden y claves.

## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

Resuelve `CLI_ROOT` (instalación del paquete) por separado y solo para leer el seed del template de épica; nunca lo derives de `REPO_ROOT`.

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.

### Paso 1 — Resolver parámetros de entrada

#### 1a. Resolución del story_id

Si no se proporcionó ningún argumento, preguntar:
```
¿Qué historia quieres analizar?
Proporciona el ID (ej. STORY-059) o la ruta completa al directorio.
```

#### 1b. Resolución del directorio de la historia

1. Ruta explícita `{story_path}` si se proporcionó.
2. Glob `changes/{story_id}-*/`: directorio cuyo nombre comienza con el ID.
3. Si no se encuentra: notificar y detener (ver `### Manejo de errores`).

#### 1c. Resolución de la ruta de salida

Ruta: `--output {path}` o, si no se dio, `{directorio_historia}/analyze.md`. Si `analyze.md` ya existe en ella, preguntar al usuario:
```
El archivo analyze.md ya existe en: <ruta>
¿Qué deseas hacer?
  (r) Regenerar — reemplazar el reporte existente
  (n) No modificar — saltar el análisis
```
`n` / `no modificar`: informar que se saltó y terminar; `r` / `regenerar`: continuar.

#### 1d. Cargar criterios DoD — Fase PLAN

- **Sin archivo** (resolución de `## DoD aplicable`): emitir su aviso, registrar `$DOD_PLAN_CRITERIA = []` y continuar.
- **Con archivo:** extraer sus líneas `- [ ]` y `- [x]` como criterios; registrar `$DOD_PLAN_CRITERIA` y su `enforcement` (`error`: un criterio `❌` es ERROR TIPO E; `warn`: se informa como WARNING); emitir `✓ DoD PLAN cargado: <N> criterios encontrados`.

### Paso 2 — Leer story.md y extraer requisitos

Registrar de `story.md`:
- `story_id` (`id: STORY-NNN`), `story_slug`, `story_title` y `story_parent` (ID de la épica del frontmatter).
- `kind` → `$STORY_KIND`. Solo el literal `docs` activa la vía ligera; ausente, vacío u otro valor conserva el análisis actual, sin inferirlo por rutas.
- AC-1…AC-N, requisitos no funcionales, objetivo («Para …») y reglas `Regla-N`.

El **ámbito comparado** (Paso 5c) es exactamente la narrativa (Como/Quiero/Para), AC-1…AC-N y `Regla-N`; nunca el contexto, los criterios no funcionales, las notas ni la sección «🚫 Fuera de alcance» de la propia historia.

### Paso 3 — Leer design.md y extraer elementos de diseño

Registrar componentes (nombre, acción, ubicación), interfaces, decisiones y flujos clave, cada uno con el AC que referencia: `// satisface: AC-{n}` o `AC-{n}` junto al elemento; sin anotaciones, por matching semántico del concepto clave del AC.

### Paso 4 — Leer tasks.md y extraer tareas (condicional)

**Si `tasks.md` no existe:** emitir `⚠️ tasks.md no encontrado — las correlaciones tarea↔diseño se omitirán`, registrar `$TASKS_AVAILABLE = false` y continuar.

**Si existe:** registrar `$TASKS_AVAILABLE = true` y extraer:
- Tareas (`T001`…) con descripción, grupo `##` y menciones de `AC-{n}`.
- Con `$STORY_KIND = docs`, por tarea su ID, número de línea en `tasks.md`, línea completa y si cumple `Verificación: \x60[^\x60]+\x60 → (\d+|≥ \d+|código \d+|"[^"]+")\s*$` (`\x60` es el backtick). Debe tener exactamente un sufijo `Verificación:`. Extraer el comando y el esperado si cumple; conservar ID y línea también si no cumple.
- Alineación tarea-diseño: una tarea está justificada si menciona un componente o interfaz de `design.md` o su grupo lleva su nombre.

### Paso 4b — Leer testcases.md y extraer casos de prueba (condicional)

**Con `$STORY_KIND = docs`:** registrar solo si existe (`$TESTCASES_AVAILABLE`), sin extraer casos ni evaluar cobertura, y seguir al gate de exclusión:
- Si falta, emitir `ℹ️ kind: docs — testcases.md no aplica (ADR-0024)`.
- Si existe, emitir `⚠️ testcases.md presente en una historia kind: docs: la vía ligera no lo usa (ADR-0024)`; no modificarlo ni borrarlo.

Con otro `kind`, **si `testcases.md` no existe:** emitir `⚠️ testcases.md no encontrado — la cobertura de ACs en casos de prueba se omitirá`, registrar `$TESTCASES_AVAILABLE = false` y continuar.

**Si existe:** registrar `$TESTCASES_AVAILABLE = true` y, para cada AC, si algún escenario (`AC-{n}`, `Scenario`, `Given/When/Then`, `Dado/Cuando/Entonces`) lo cubre, por mención explícita o matching semántico.

**Gate de exclusión** (tras leer ambos artefactos):

Primero, con `$STORY_KIND = docs` y `$TASKS_AVAILABLE = false`, emitir y detener sin generar `analyze.md` ni modificar `story.md`:
```text
❌ Análisis rechazado: una historia kind: docs requiere tasks.md (sus tareas declaran el comando de verificación, ADR-0024)
   Ejecuta primero /story-tasking {story_id}
```

Si `$TASKS_AVAILABLE = false` Y `$TESTCASES_AVAILABLE = false`:
- Emitir:
  ```
  ❌ Análisis rechazado: no se encontró ningún artefacto de implementación.
     Se requiere al menos uno de:
       - testcases.md (para implementar con /story-implement)
       - tasks.md    (para implementar con /story-implement-tasks)
     Ejecuta primero /story-testcases {story_id} o /story-tasking {story_id}
  ```
- Detener la ejecución. No generar ningún archivo.

### Paso 5 — Verificar alineación con la épica padre

#### 5a. Localizar la épica padre

Con `parent:` de `story.md`, resolver `epic.md` en este orden (primera coincidencia), solo dentro de `changes/` y nunca en `changes/archive/`:

1. `changes/{parent}/epic.md` — `parent` con el slug completo (ej. `EPIC-12-story-sdd-workflow`)
2. `changes/{parent}-*/epic.md` — `parent` con solo el ID (ej. `EPIC-12`); el guion evita que `EPIC-1` coincida con `EPIC-12-…`

Si no existe, emitir y continuar sin verificación de épica:
```
⚠️ No se encontró epic.md para: <parent>
   La verificación de alineación con la épica se omitirá.
```

#### 5b. Leer objetivos de la épica

Si `epic.md` existe, extraer objetivos, features (la de esta historia) y restricciones.

**Exclusiones de la épica.** Solo si `epic.md` existe, aplicar el procedimiento de lectura del template de épica (`domain-epic-lifecycle` §9) para la clave `fuera-de-alcance`:

1. Template efectivo: `docs/templates/epic-template.md`; si no existe, el seed `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`. Tomar el **título** de la línea `## ` (fuera de bloques de código) cuyo marcador declara `clave: fuera-de-alcance`, sin el comentario. El título nunca se escribe en este skill: el proyecto puede renombrar o traducir la sección.
2. Buscar en `epic.md`, fuera de bloques de código, la línea `## <título>` (se ignora un comentario `<!-- … -->` al final de la línea). La sección abarca hasta el siguiente `## `.
3. Registrar `$EPIC_EXCLUSIONS` = el texto de cada línea `- ` de nivel superior de esa sección, sin el `- `, y `$EPIC_EXCLUSIONS_TITLE` = el título.
4. `$EPIC_EXCLUSIONS` queda vacío, y la comprobación de exclusiones se omite en silencio (sin hallazgo ni línea en `analyze.md`), si no hay template, el template no declara la clave, `epic.md` no tiene el encabezado o la sección no tiene líneas `- `.

#### 5c. Verificar alineación

Comparar:
- ¿El objetivo de la historia («Para …») está alineado con los objetivos de la épica?
- ¿La historia está listada como feature de la épica?
- ¿Existen restricciones de la épica que la historia no respeta?
- ¿El ámbito comparado de la historia (Paso 2) aborda algún elemento de `$EPIC_EXCLUSIONS`? Solo si `$EPIC_EXCLUSIONS` no está vacío; si lo está, el Paso 5c es el de las tres preguntas anteriores.

**Abordar** un elemento significa que la narrativa, un AC o una regla pide construir, cambiar o entregar lo que el elemento excluye. Se juzga por significado, no por coincidencia de palabras: «devolver un pedido ya entregado» aborda «Devoluciones de pedidos entregados», pero «Cancelar un pedido pendiente» no. Una mención en «🚫 Fuera de alcance» de la propia historia nunca cuenta. Marcar solo con evidencia clara; ante duda, no marcar (el hallazgo es informativo: un falso positivo erosiona el aviso).

Por cada elemento abordado registrar `{elemento, ubicación}`, con ubicación = `narrativa`, `AC-N` o `Regla-N` (varias, separadas por `, `). «Restricciones respetadas» pasa a ❌ si hay al menos un elemento abordado, con el detalle `aborda «<elemento>» (<ubicación>), excluido en la sección «<$EPIC_EXCLUSIONS_TITLE>» de la épica`, uno por elemento y separados por `; `. Si además hay una restricción genérica incumplida, ambos detalles se concatenan con `; `.

Registrar ✓/❌ y descripción de: historia listada, objetivo alineado y restricciones respetadas.

### Paso 6 — Correlacionar y detectar inconsistencias

#### Correlación 1 — Cobertura de ACs en design.md

Para cada AC de `story.md`: ✓ **Cubierto** si al menos un componente, interfaz o decisión de `design.md` lo referencia o cubre semánticamente; ❌ **Sin cobertura** si ninguno. Cada AC sin cobertura es inconsistencia **TIPO A**.

#### Correlación 2 — Tareas sin diseño asociado

Si `$TASKS_AVAILABLE = false`, omitir con nota `⚠️ Omitida — tasks.md no disponible`. Si no, para cada tarea: ✓ **Con diseño** si su descripción o grupo corresponde a un componente o interfaz; ❌ **Sin diseño** si no se puede trazar a ningún elemento. Cada tarea sin diseño es inconsistencia **TIPO B**.

#### Correlación 3 — Elementos de diseño sin tarea

Si `$TASKS_AVAILABLE = false`, omitir con nota `⚠️ Omitida — tasks.md no disponible`. Si no, para cada componente e interfaz: ✓ **Con tarea** si al menos una tarea lo implementa; ⚠️ **Sin tarea** si ninguna. Cada elemento sin tarea es inconsistencia **TIPO C** (advertencia, no error).

#### Correlación 4 — Alineación con la épica

Una desalineación con la épica (Paso 5c) es inconsistencia **TIPO D**.

Cada elemento de `$EPIC_EXCLUSIONS` abordado por la historia (Paso 5c) genera una inconsistencia **TIPO D** independiente (WARNING), con:
- **Descripción:** La historia aborda «<elemento>» en <ubicación>, que la épica declara en su sección «<$EPIC_EXCLUSIONS_TITLE>»
- **Archivo afectado:** `story.md` — <ubicación>
- **Acción requerida:** Decide con el PO: quita ese alcance de la historia o retira el elemento de la sección «<$EPIC_EXCLUSIONS_TITLE>» de `epic.md`

Un hallazgo D por fuera de alcance nunca es ERROR: no cambia `$VERDICT`.

#### Correlación 5 — Cumplimiento DoD PLAN

Si `$DOD_PLAN_CRITERIA` está vacío, registrar `⚠️ No evaluada — DoD PLAN no disponible` y no añadir hallazgos de tipo E.

Si tiene criterios, evaluar cada uno contra `story.md`, `design.md` y `tasks.md` (si existe): `✓` evidencia clara de cumplimiento; `❌` evidencia clara de incumplimiento → **ERROR** (TIPO E); `⚠️` evidencia insuficiente o criterio no evaluable → **WARNING**.

Sin `tasks.md`, los criterios que lo nombren son `⚠️` (no evaluable), no `❌`. Registrar `$DOD_ERROR_COUNT` = número de criterios `❌`.

#### Correlación 6 — Cobertura de ACs en testcases.md

**Con `$STORY_KIND = docs`:** omitir siempre con nota `ℹ️ No aplica — kind: docs (ADR-0024)`, aunque exista `testcases.md`, y no emitir hallazgos F.

Si `$TESTCASES_AVAILABLE = false`, omitir con nota `⚠️ Omitida — testcases.md no disponible`. Si no, para cada AC: ✓ **Cubierto** si al menos un escenario de `testcases.md` lo referencia o cubre semánticamente; ⚠️ **Sin caso de prueba** si ninguno. Cada AC sin caso de prueba es inconsistencia **TIPO F** (WARNING, no bloquea).

#### Correlación 7 — Comando de verificación por tarea

Solo con `$STORY_KIND = docs`, evaluar cada tarea registrada en el Paso 4 contra su patrón y la regla de un único sufijo `Verificación:`.
Cada tarea que incumpla es un hallazgo independiente **TIPO G**, **ERROR**, con su ID y línea:
`` La tarea <ID> (tasks.md:<línea>) no termina con Verificación: `<comando>` → <resultado esperado> (ADR-0024) ``.
La acción requerida indica añadir o corregir el sufijo en esa línea con un comando de solo lectura y uno de los cuatro esperados válidos.
Una tarea válida cuenta en la línea de conteo de la sección del reporte. No ejecutar los comandos: este análisis declara su contrato.

Con otro `kind`, omitir la Correlación 7 con `ℹ️ No aplica — kind: <kind>` (o `kind: ausente` si no existe) y nunca emitir G.

#### Clasificación de severidad

| Tipo | Descripción | Severidad |
|---|---|---|
| A | AC sin cobertura en design.md | ERROR |
| B | Tarea sin diseño asociado | ERROR |
| C | Elemento de diseño sin tarea | WARNING |
| D | Desalineación con la épica | WARNING |
| E | Criterio DoD PLAN no cumplido | ERROR |
| F | AC sin caso de prueba en testcases.md | WARNING |
| G | Tarea sin comando de verificación (kind: docs) | ERROR |

#### Veredicto

Evaluar las siguientes reglas en orden y registrar el resultado una sola vez en `$VERDICT`. Los Pasos 8, 9 y 10 leen ese valor sin recalcularlo.

| Orden | Condición | `$VERDICT` |
|---|---|---|
| 1 | Existe al menos un hallazgo ERROR de tipo A, B, E (este último con `enforcement: error`) o G | `NEEDS-CHANGES` |
| 2 | No hay hallazgos ERROR: ningún hallazgo o solo WARNING | `APPROVED` |

Una correlación omitida por falta de `tasks.md` o `testcases.md`, la épica no encontrada y el DoD no disponible son avisos de cobertura, no hallazgos. No alteran `$VERDICT`.

El motivo de `## Veredicto` usa una de estas formas: `sin inconsistencias` si no hay hallazgos; `sin ERROR; WARNING de tipo <tipos>` si solo hay WARNING; `ERROR de tipo <tipos ERROR>` y, cuando corresponda, `; WARNING de tipo <tipos WARNING>` si hay ERROR. Cada `<tipos>` es el conjunto de tipos de esa severidad, ordenado A-G y separado por `, `. Un criterio DoD `❌` o `⚠️` aporta el tipo E a su severidad.

### Paso 7 — Leer el template en tiempo de ejecución

Localizar el template del reporte en este orden:
1. `assets/analyze-report-template.md` (relativo al directorio del skill)
2. Template de fallback interno (`## Salida`)

Informar qué template se está usando:
```
✓ Template: <ruta-del-template>  [externo | assets | fallback interno]
```

### Paso 8 — Generar el reporte

Completar el frontmatter del reporte:
```yaml
type: analyze
id: <STORY-NNN>
slug: {story_id}-analyze-report
title: "Analyze: <título>"
story: <STORY-NNN>
design: <STORY-NNN>
testcases: <STORY-NNN>  # omitir este campo si $TESTCASES_AVAILABLE = false
tasks: <STORY-NNN>      # omitir este campo si $TASKS_AVAILABLE = false
verdict: <$VERDICT>    # APPROVED | NEEDS-CHANGES (Paso 6, Veredicto)
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
related:
  - <slug-historia>
```

`## Veredicto` es el primer `##` tras el título: la línea de la regla de Veredicto del Paso 6 con `$VERDICT` y su motivo.

El resto sigue el orden y la forma del template del Paso 7 y las reglas de redacción (≤ 100 líneas); de las variantes de cada sección, escribir solo la que corresponde.

| Sección | Qué escribir |
|---|---|
| Resumen Ejecutivo | 7 filas; único lugar que cuenta lo superado. DoD: estado de la Correlación 5 y `<n>/<total>` criterios ✓, o `⚠️` y `—` sin DoD. Comandos: `<n>/<total>` tareas con comando, o `ℹ️` y `No aplica — kind: <kind>` fuera de `docs` |
| Inconsistencias Detectadas | Un `### INC-NNN [ERROR\|WARNING]` por hallazgo con sus cuatro viñetas, o `Sin inconsistencias detectadas.` |
| Recomendaciones | Cada ítem cita su `INC-NNN` y añade solo preferencia u orden entre alternativas, o `Sin recomendaciones adicionales: aplicar la Acción requerida de cada INC.` |
| Cumplimiento DoD — Fase PLAN | Conteo y filas ⚠️ / ❌; sin DoD, el aviso de omisión |
| Coberturas de ACs, tareas y diseño | Conteo (en ACs, el mapa `AC-n → IDs`) y filas que fallan; sin `tasks.md`, `⚠️ tasks.md no presente — análisis de tareas omitido` en las dos de tareas |
| Comando de Verificación por Tarea | En `docs`, conteo y filas ❌ de la Correlación 7 (`—` si no se pudo extraer comando o esperado); fuera, `ℹ️ No aplica — kind: <kind>` (o `kind: ausente`) |
| Cobertura de ACs en Testcases | Conteo y filas ⚠️, o `⚠️ testcases.md no presente — cobertura de pruebas no evaluada`; en `docs`, aquí y en el Resumen, `ℹ️ No aplica — kind: docs (ADR-0024)` |
| Alineación con la Épica | Línea ✓ si los tres criterios pasan; con algún ❌, la tabla de tres filas con el detalle del Paso 5c; sin épica, el aviso del Paso 5a |
| Vía de Implementación Disponible | Una línea por artefacto: presente, con su skill; ausente, `<artefacto> no presente`. En `docs`, además `kind: docs — la evidencia son los comandos de tasks.md (ADR-0024)` |

### Paso 9 — Guardar el reporte y actualizar estado de la historia

Guardar el reporte en la ruta del Paso 1, creando el directorio si falta.

#### 9a. Actualizar frontmatter de story.md

Con el `$VERDICT` del Paso 6, en modo manual y Agent:
- `APPROVED`: actualizar el frontmatter de `story.md` a `status: PLAN` / `substatus: DONE`.
- `NEEDS-CHANGES`: NO actualizar `story.md`; registrar su estado real (`PLAN/IN-PROGRESS` u otro).

#### 9b. Confirmar guardado en ambos modos

Después de guardar el reporte y aplicar 9a, emitir `✓ Análisis guardado: <ruta>/analyze.md (verdict: <VALOR>)`.

### Paso 10 — Confirmación interactiva (solo modo manual)

Mostrar al usuario:

```
📊 Resumen de coherencia:
   Historia: <STORY-NNN> — <título>
   Veredicto: <VALOR> — <motivo>

   Cobertura de ACs:     <N>/<Total> criterios cubiertos en design.md
   Alineación tareas:    <N>/<Total> tareas con diseño asociado  |  ⚠️ no evaluada — tasks.md no presente
   Cobertura de diseño:  <N>/<Total> elementos de diseño con tarea  |  ⚠️ no evaluada — tasks.md no presente
   Cobertura testcases:  <N>/<Total> ACs con caso de prueba  |  ⚠️ no evaluada — testcases.md no presente
   Verificación tareas: <N>/<Total> tareas con comando (kind: docs) | ℹ️ no aplica — kind: <kind>

   Épica (<EPIC-NN>):   <alineado ✓ / desalineado ❌ / no verificado ⚠️>
   DoD PLAN:             <N>/<Total> criterios ✓  |  ⚠️ no evaluado (sección no encontrada)

   Vía de implementación:
   · testcases.md <✓ presente | ❌ ausente> → /story-implement <disponible | no disponible>
   · tasks.md     <✓ presente | ❌ ausente> → /story-implement-tasks <disponible | no disponible>

   Inconsistencias:
   · <N> ERROR(ES) — requieren corrección antes de implementar
   · <N> WARNING(S) — revisar pero no bloquean

   Estado story.md: <estado real tras el Paso 9a>
```

| Condición | Valor mostrado |
|---|---|
| Sin `tasks.md` / sin `testcases.md` | Sus líneas muestran `⚠️ no evaluada — <artefacto> no presente` en lugar del conteo |
| `$STORY_KIND = docs` | `Cobertura testcases`: `ℹ️ No aplica — kind: docs (ADR-0024)`, aunque exista; `Verificación tareas:` con los conteos de la Correlación 7; nota de evidencia de tasks.md en «Vía de implementación» |
| Otro `kind` | `Verificación tareas:` `ℹ️ no aplica — kind: <kind>` |

Si `$VERDICT = NEEDS-CHANGES`:
```
⛔ Se encontraron <N> inconsistencias bloqueantes.
   Veredicto NEEDS-CHANGES — corrige el plan con /story-fix-plan <STORY-NNN> y vuelve a ejecutar /story-analyze <STORY-NNN>.
   Sugerencias en: <ruta>/analyze.md → sección "Recomendaciones"

   Estado story.md: PLAN/IN-PROGRESS (no se actualizó a PLAN/DONE — veredicto NEEDS-CHANGES)
```

Si `$VERDICT = APPROVED`:
```
✅ Sin inconsistencias bloqueantes. Puedes proceder con la implementación.
   Estado story.md: PLAN/DONE ✓
```

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Historia no encontrada | `❌ No se encontró la historia {story_id} en changes/` | Detener. Sugerir `/epic-generate-stories` |
| `story.md` ausente | `❌ No se encontró story.md en: <ruta>` | Detener. Sugerir `/epic-generate-stories` |
| `design.md` ausente | `❌ No se encontró design.md en: <ruta>` | Detener. Sugerir `/story-design {story_id}` |
| `kind: docs` sin `tasks.md` | `❌ Análisis rechazado: una historia kind: docs requiere tasks.md` | Detener sin reporte ni cambio de estado; sugerir `/story-tasking {story_id}` |
| `kind: docs` sin `testcases.md` (tasks.md presente) | `ℹ️ kind: docs — testcases.md no aplica (ADR-0024)` | Continuar sin cobertura de testcases |
| `kind: docs` con `testcases.md` (tasks.md presente) | `⚠️ testcases.md presente en una historia kind: docs: la vía ligera no lo usa (ADR-0024)` | Continuar sin usarlo ni borrarlo |
| `testcases.md` y `tasks.md` ambos ausentes | `❌ Análisis rechazado: sin artefacto de implementación` | Detener. Sugerir `/story-testcases {story_id}` o `/story-tasking {story_id}` |
| `testcases.md` ausente (tasks.md presente) | `⚠️ testcases.md no encontrado — cobertura de pruebas omitida` | Advertir y continuar |
| `tasks.md` ausente (testcases.md presente) | `⚠️ No se encontró tasks.md en: <ruta> — análisis de tareas omitido` | Advertir y continuar. Informar que `/story-tasking {story_id}` habilita el análisis completo |
| DoD de la etapa plan ausente | `⚠️ DoD de la etapa plan no encontrado …` | Advertir y continuar sin validación DoD |
| Épica padre no encontrada | `⚠️ No se encontró epic.md para: <parent>` | Advertir y continuar sin verificación de épica |
| Template de épica ausente o sin la clave `fuera-de-alcance`, o épica sin esa sección | — | Omitir la comprobación de exclusiones y continuar |
| Template no encontrado | — | Usar template de fallback interno. Informar al usuario |

## Salida

`{directorio_historia}/analyze.md` y `story.md` en `PLAN/DONE` con `verdict: APPROVED` (sin cambio con `NEEDS-CHANGES`).

### Template de Fallback

Solo sin el template del Paso 7: frontmatter y formas del Paso 8.

```markdown
[[{slug_historia}]]

# Reporte de Coherencia: {story_title}
<!-- Presupuesto: ≤ 100 líneas. Detallar solo lo que falla; remitir por ID (AC-n, T-NN, C-n); no copiar story.md, design.md ni tasks.md. -->

## Veredicto

**Veredicto:** `{verdict}` — {motivo}

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | | |
| Cobertura de ACs en testcases.md | | |
| Alineación tareas → diseño | | |
| Cobertura diseño → tareas | | |
| Comando de verificación por tarea | | |
| Alineación con la épica {parent} | | |
| Cumplimiento DoD — Fase PLAN | | |

## Inconsistencias Detectadas

### INC-001 [{ERROR | WARNING}]

- **Tipo:** {tipo}: {descripción del tipo}
- **Descripción:** {una línea}
- **Archivo afectado:** {archivo} — sección "{sección}" ({línea})
- **Acción requerida:** {una línea}

## Recomendaciones

## Cumplimiento DoD — Fase PLAN

## Cobertura de Criterios de Aceptación

## Alineación Tareas ↔ Diseño

## Cobertura Diseño → Tareas

## Comando de Verificación por Tarea

## Cobertura de ACs en Testcases

## Alineación con la Épica

## Vía de Implementación Disponible
```
