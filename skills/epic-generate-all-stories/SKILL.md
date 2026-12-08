---
name: epic-generate-all-stories
description: "Genera historias de usuario (directorio STORY-NNN-nombre/story.md) para todas las épicas existentes en `changes/`, aplicando el mismo flujo de extracción y generación del skill epic-generate-stories. Procesa todos los directorios de épica en orden alfabético en una sola invocación."
triggers:
  - "epic-generate-all-stories"
  - "generar todas las historias"
  - "historias de todas las épicas"
  - "batch de historias"
  - "poblar historias"
  - "generar historias batch"
---

# Skill: `/epic-generate-all-stories`

## Objetivo

Escanea todos los **directorios** de épica en `changes/`, lee `epic.md` de cada uno, y genera automáticamente un directorio `STORY-[ID]-[Nombre-kebab]/` con un archivo `story.md` por cada feature encontrada, siguiendo exactamente la estructura de `docs/templates/story-template.md`. Es el equivalente batch de `/epic-generate-stories`.

**Qué hace este skill:**
- Descubre automáticamente todas las épicas en `changes/`
- Detecta conflictos anticipadamente y consulta al usuario antes de comenzar el procesamiento
- Revisa el desglose de las líneas F1 de cada épica antes de asignar IDs (Paso 2a de `epic-generate-stories`, ADR-0024) y propone, dentro de una misma feature, fusiones que solo se aplican con confirmación
- Genera un `story.md` por cada feature de cada épica, respetando el template canónico en tiempo de ejecución, con la línea `Archivos de cambio` de su superficie inferida y `kind: docs` si toda cae dentro del límite de `docs`
- Copia en cada historia que escribe las exclusiones de su épica que la nombran (Paso 4e de `epic-generate-stories`, por referencia)
- Produce un resumen consolidado con el estado de cada historia generada, saltada o fallida, y la revisión del desglose de cada épica

**Qué NO hace este skill:**
- Validar la calidad FINVEST de las historias generadas → usar `/story-evaluation`
- Modificar los archivos de épica fuera de la sección de historias (salvo `updated:`)
- Fusionar ni cambiar el `kind` de historias ya creadas (F2 o F3)
- Reemplazar la lógica de `/epic-generate-stories` — la replica en modo batch sin invocarlo

---

## Entrada

Ninguna — el skill opera sobre todas las épicas existentes en `changes/` sin input explícito del usuario.

---

## Parámetros

Sin parámetros — el skill no expone flags ni argumentos posicionales.

---

## Precondiciones

- `changes/` debe existir y contener al menos un subdirectorio con `epic.md`
- `docs/templates/story-template.md` debe existir (para estructurar las historias generadas)
- `REPO_ROOT` debe resolverse según el contrato de layout fijo antes de continuar.

---

## Dependencias

- Archivos: [`docs/templates/story-template.md`]

---

## Modos de ejecución

- **Manual** (`/epic-generate-all-stories`): interactivo cuando hay conflictos (pregunta al usuario cómo manejarlos) o propuestas de fusión (una pregunta por propuesta, que nombra la épica); sin ellos, procesa sin interacción adicional
- **Automático**: invocado por orquestador — reporta resultado sin interacción adicional y no aplica fusiones: las propuestas quedan en el resumen

---

## Restricciones / Reglas

- El skill **no valida** calidad FINVEST — en flujo batch la validación INVEST se delega al paso posterior `/story-evaluation` para no bloquear la generación masiva de historias; ejecutar `/story-evaluation` sobre cada historia generada como siguiente paso obligatorio
- El skill **solo modifica** los archivos de épica para asignar IDs a las historias planificadas (F1 → F2) y, con confirmación, fusionar líneas F1, con las mismas reglas que `epic-generate-stories` (Pasos 1b, 2, 2a y 2b, aplicados por referencia): solo se reescriben esas líneas de la sección de clave `historias` y `updated:` del frontmatter
- Los IDs `STORY-NNN` se asignan con un **contador global al batch**: dos épicas nunca reciben el mismo ID
- El skill procesa **todas** las historias de cada épica (F1, F2 y F3)
- Las secciones de la épica se localizan por su `clave:` en el template de épica, nunca por su título
- El template `story-template.md` es de solo lectura — nunca escribir en él ni usarlo como ruta de salida
- Si dos features en distintos épicas generan el mismo nombre de directorio (mismo ID y slug), el segundo se nombra con sufijo `-bis` (ej. `STORY-027-nombre-bis/`) e informa al usuario en el resumen
- Las secciones opcionales de cada historia se incluyen con placeholder `[Por completar]` para facilitar la edición posterior
- El orden de procesamiento es siempre alfabético por nombre de directorio de la épica, equivalente al orden numérico dado el patrón `EPIC-NNN-nombre/`
- NO modifique ningún archivo existente en el código fuente (estamos en etapa de especificación, no de implementación)
- NO genere código; estas especificando, no implementando los artefactos técnicos
- **Encoding**: All generated `.md` files MUST be saved as **UTF-8 without BOM**. 
  Do not use Latin-1, CP-1252, or any other encoding. 
  If you see characters like `Ã³` or `ðŸ“–`, that indicates an encoding error — fix it.

---

## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

Resuelve `CLI_ROOT` (instalación del paquete) por separado y solo para leer los seeds de templates; nunca lo derives de `REPO_ROOT`.

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.


### Paso 1 — Descubrir directorios de épica

Listar todas las épicas disponibles usando Glob con el patrón `changes/EPIC-*/epic.md`. La herramienta Glob solo encuentra archivos, no directorios — el patrón debe apuntar al archivo `epic.md` anidado dentro de cada directorio `EPIC-NNN-*`. Ordenar los resultados alfabéticamente por nombre de directorio padre.

**Si el directorio `changes/` no existe o no contiene ningún subdirectorio con `epic.md`**, mostrar el siguiente mensaje y terminar sin generar ningún archivo:

```
No se encontraron directorios de épica en changes/

Asegúrate de haber ejecutado el skill /epic-from-project-plan antes de usar este skill,
o verifica que el directorio contiene subdirectorios EPIC-NNN-nombre/ con archivo epic.md.
```

Mostrar al usuario la lista de épicas descubiertas antes de continuar:
```
Se encontraron [N] directorios de épica en changes/:
- EPIC-00-nombre/
- EPIC-01-nombre/
...
Procesando en orden alfabético.
```

---

### Paso 2 — Detección anticipada de conflictos

Antes de procesar ningún épica, verificar qué historias ya existen en `changes/` que serían generadas en este batch.

Para ello, resolver una vez el título de la sección con `clave: historias` del template de épica (Paso 1b de `epic-generate-stories`), leer esa sección de cada `epic.md` descubierto en el Paso 1 y calcular los nombres de directorio que se generarían (`STORY-[NNN]-[nombre-kebab]/`) **solo para las líneas que ya tienen ID** (F2/F3). Las historias planificadas (F1) no pueden colisionar con un directorio existente porque su ID será nuevo. Verificar cuáles de esos directorios ya existen en `changes/`. Además, verificar con Glob `changes/archive/*-STORY-[NNN]-*/story.md` si el ID corresponde a una historia archivada: esas se **saltan sin preguntar** (nunca se crea `changes/STORY-[NNN]-*/` para un ID archivado), se listan aparte como `- changes/archive/<dir>/ — saltada (archivada)` y no forman parte de las opciones (a)/(b)/(c).

> **IMPORTANTE:** La herramienta Glob solo encuentra **archivos**, nunca directorios.
> Para verificar si ya existe una historia, usar el patrón de archivo anidado:
> `changes/STORY-[NNN]-[nombre-kebab]/story.md`.
> Si Glob retorna ese archivo, el directorio existe. Nunca usar el patrón de directorio
> desnudo — retornará vacío aunque el directorio exista, causando detección fallida.

**Si no hay ningún conflicto**, continuar directamente al Paso 3 sin mostrar pantalla de confirmación.

**Si hay al menos un conflicto**, mostrar la lista de directorios en conflicto y presentar la siguiente pregunta antes de comenzar el procesamiento:

```
Se detectaron [N] directorios de historia que ya existen y serían sobreescritos:
- changes/STORY-NNN-nombre/ (EPIC-XX)
- changes/STORY-NNN-nombre/ (EPIC-YY)
...

¿Cómo deseas manejar los conflictos?
  (a) Sobreescribir todos los existentes
  (b) Saltar todos los existentes (generar solo los nuevos)
  (c) Decidir uno por uno durante el procesamiento
```

Esperar la respuesta del usuario antes de continuar al Paso 3. Registrar la decisión para aplicarla durante el Paso 4.

---

### Paso 3 — Preparar directorio de destino

Verificar si el directorio `changes/` existe.

Si no existe, crearlo antes de continuar. Nunca se crea el layout anterior ni `changes/archive/`.

---

### Paso 4 — Procesar épicas en batch

Iterar sobre cada archivo de épica en el orden alfabético establecido en el Paso 1. Para cada épica, ejecutar los siguientes sub-pasos:

#### 4a. Extraer historias, revisar el desglose y asignar IDs (por referencia a `epic-generate-stories`)

Aplicar a la épica, **por referencia** (composición inline, sin duplicar sus reglas), los pasos de `epic-generate-stories`:

- **Paso 1b** — títulos de las secciones con `clave: historias` y, si existe, `clave: fuera-de-alcance` leídos del template (resueltos una vez para todo el batch, con los mismos casos y avisos).
- **Paso 2** — extraer las líneas de nivel superior de esa sección con los formatos F1/F2/F3 del dominio; capturar **ID**, **Nombre**, **Descripción**, **Estado** y **feature** (encabezado `### ` que precede a la línea). Registrar además las exclusiones de la épica (viñetas de su sección de clave `fuera-de-alcance`); las de una épica nunca pasan a historias de otra.
- **Paso 2a** — revisar el desglose de las líneas F1 de esa épica (superficie inferida, complejidad, C-1, C-3, C-4, umbral de tamaño y C-5 de ADR-0024) antes de su Paso 2b, solo dentro de una misma feature; las parejas de features distintas quedan como no propuestas. En modo manual, la pregunta de cada propuesta nombra la épica: `¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)` (solo `s` confirma); en modo automático no se fusiona.
- **Paso 2b** — asignar `STORY-NNN` a cada F1 de la lista que deja el Paso 2a (una línea fusionada cuenta como una) y reescribirla como F2 `- [ ] **STORY-NNN** — <Nombre>: <desc>` en esa épica (resto del archivo intacto salvo `updated:`), con una diferencia: `MAX_ID` se calcula **una sola vez** al inicio del batch y el contador es **global**: cada ID asignado se suma al contador antes de pasar a la siguiente historia o épica, de modo que ningún `STORY-NNN` se repite entre épicas. Con fusiones confirmadas, el contador asigna menos IDs.

**Si la épica no tiene la sección de clave `historias` o no contiene historias reconocibles:**
- Registrar: `[nombre-epica] — saltada (sin historias)`; si falta la sección, añadir `→ si se creó con una versión anterior del template: /memory-system migrate --from=epic-template-v1`
- Continuar con la siguiente épica **sin interrumpir el batch**

#### 4b. Generar archivo de historia por feature

Para cada feature extraída de la épica:

**1. Construir el nombre del directorio:**

Convertir el nombre de la feature a kebab-case:
1. Convertir a minúsculas
2. Normalizar acentos: á→a, é→e, í→i, ó→o, ú→u, ü→u, ñ→n
3. Reemplazar espacios y caracteres no alfanuméricos por guion `-`
4. Eliminar guiones consecutivos y al inicio/final

Nombre de directorio resultante: `STORY-[NNN]-[nombre-kebab]`

Ruta del archivo de salida: `changes/STORY-[NNN]-[nombre-kebab]/story.md`

**2. Gestionar idempotencia según la decisión del Paso 2:**
- **(a) Sobreescribir todos:** sobreescribir sin preguntar
- **(b) Saltar todos los existentes:** si el archivo ya existe, registrar como saltado y continuar con la siguiente feature
- **(c) Decidir uno por uno:** si el archivo ya existe, preguntar al usuario antes de continuar

**3. Verificar que el template existe:**

El archivo de plantilla es la **única fuente de información estructural** para generar el output. Define qué secciones existen, en qué orden y con qué propósito. Nunca hardcodear los nombres o la estructura de las secciones — siempre derivarlos del template en tiempo de ejecución. El template es de **solo lectura**.

Leer el archivo `docs/templates/story-template.md`.

- Si el archivo central **no existe**: usar el fallback `$CLI_ROOT/skills/story-creation/assets/story-template.md` y emitir:
  > ⚠️ Usando template del skill story-creation. Ejecuta `sddf-init` para centralizarlo en `docs/templates/`.
- Si tampoco existe el fallback: detener la ejecución (ver Manejo de errores).
- Si alguno de los dos **existe**: continuar.

**4. Inferir el contenido de la historia:**

Usar el archivo de plantilla leído para inferir la estructura de la historia, extrayendo el contenido específico de cada sección a partir del nombre y la descripción de la feature.

Usando el nombre y la descripción de la feature, inferir:
- **Como**: rol específico que se beneficia dentro del sistema SDDF (desarrollador, PM, practitioner — ser específico, no "usuario")
- **Quiero**: acción concreta orientada al usuario, no a la implementación técnica
- **Para**: beneficio real y medible, no restatement de la acción

Generar al menos un escenario Gherkin principal (happy path) y uno alternativo/error, con pasos `Dado/Cuando/Entonces` específicos y verificables.

**5. Escribir el archivo:**

Crear el directorio `changes/STORY-[NNN]-[nombre-kebab]/` si no existe, luego crear `story.md` dentro de ese directorio con la estructura del template `docs/templates/story-template.md` infiriendo la información. Completar dinámicamente la estructura de la plantilla en tiempo de ejecución para asegurar flexibilidad ante cambios futuros.

Al completar el frontmatter del archivo generado, usar:
- `status: SPECIFY` — estado inicial de toda historia generada desde una épica planificada (pendiente de refinamiento). No usar un estado posterior (`PLAN` o siguientes): saltaría los gates SPECIFY y PLAN que la máquina de estados declara secuenciales
- `kind` — el que deriva el Paso 4e de `epic-generate-stories` de la superficie inferida: `docs` si toda cae dentro del límite de `docs`; si no, `feat` por defecto, o `fix`, `chore` u `hotfix` según la naturaleza del trabajo (determina el prefijo de rama)
- `parent: <EPIC-NN>-<slug>` — el **nombre del directorio** de la épica de origen (ej. `EPIC-01-features-spec-builder`), no el ID desnudo

Las notas adicionales llevan la línea `Archivos de cambio` (solo con superficie inferida) y, en una historia fusionada, la nota `Origen`, con las reglas del Paso 4e de `epic-generate-stories`; nunca la línea `Tamaño (ADR-0024)`.

La sección «🚫 Fuera de alcance» recibe las exclusiones de su épica que nombran la historia, con la regla «Fuera de alcance heredado» del Paso 4e de `epic-generate-stories`.

Si no se puede leer el template, generar el archivo con la siguiente estructura de fallback (`kind`, notas y exclusiones heredadas con las mismas reglas; el bloque `🚫 Fuera de alcance` solo se incluye si la historia hereda al menos una exclusión):

```markdown
---
type: story
id: <STORY-NNN>
kind: <kind derivado>
slug: <nombre-del-directorio-de-historia>
title: "<Nombre de la feature>"
status: SPECIFY
substatus: IN-PROGRESS
parent: <EPIC-NN>-<slug>
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
---

# 📖 Historia: [Nombre de la feature]

## Narrativa
**Como** [rol específico inferido]
**Quiero** [acción concreta orientada al usuario]
**Para** [beneficio real y medible]

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – [título descriptivo]
```gherkin
Dado [contexto inicial específico]
  Y [condición adicional si aplica]
Cuando [acción del usuario]
Entonces [resultado esperado concreto]
  Y [resultado adicional si aplica]
```

### AC-2 - Escenario alternativo / error – [título]
```gherkin
Dado [contexto de fallo]
Cuando [acción inválida o condición de error]
Entonces [mensaje de error o comportamiento alternativo]
  Pero [excepción si aplica]
```

## ⚙️ Criterios no funcionales específicos *(si aplica)*

[Por completar]

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- <exclusión heredada de la épica, copiada literal>

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*

Generado automáticamente desde la épica: [nombre del archivo de épica]
Feature origen: [ID] — [Nombre de la feature]

- **Archivos de cambio:** `<ruta>`, `<ruta>`
```

---

### Paso 5 — Resumen consolidado

Al finalizar el procesamiento de todas las épicas, mostrar el resumen:

```
## Historias generadas — Resumen batch

**Épicas procesados:** [N total]
**Historias generadas:** [N creadas]
**Historias saltadas:** [N saltadas por conflicto]
**Épicas sin historias:** [N épicas que no tenían historias]

### Directorios creados
- changes/STORY-NNN-nombre/story.md  (EPIC-XX)
- changes/STORY-NNN-nombre/story.md  (EPIC-YY)
...

### Directorios saltados (ya existían)
- changes/STORY-NNN-nombre/  (EPIC-XX)
...

### Historias saltadas (archivadas)
- changes/archive/<YYYY-MM-DD>-STORY-NNN-nombre/ — saltada (archivada)  (EPIC-XX)
...

### Épicas sin historias (no procesadas)
- changes/EPIC-NNN-nombre/

### Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>
- Fusión 1 · C-1 (`skills/<skill>/SKILL.md`) · «<Nombre 1>» + «<Nombre 2>» — no confirmada
...

**Siguiente paso:** Ejecuta `/story-evaluation` para verificar la calidad de las historias generadas, o `/story-specify` para especificarlas de forma interactiva.
```

Hay un bloque `Revisión del desglose` por cada épica con líneas F1 o con algún `story.md` generado sin superficie, con las formas fijas del Paso 5 de `epic-generate-stories` (propuesta con su estado, umbral, features distintas, C-3 sin hermana, C-5, superficie vacía, template sin notas o `- Sin propuestas de fusión ni avisos`).

Las exclusiones heredadas siguen las formas fijas del Paso 5 de `epic-generate-stories`: la línea de una historia con exclusiones heredadas en «Directorios creados» termina en ` — exclusiones heredadas de la épica: <n>` (p. ej. `- changes/STORY-101-exportar-pedidos/story.md — exclusiones heredadas de la épica: 1  (EPIC-47)`), y los avisos de template de historia sin sección «Fuera de alcance» y de clave `fuera-de-alcance` duplicada se muestran una sola vez para el lote.

---

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Entorno inválido (preflight) | `✗ Entorno inválido` | Detener inmediatamente |
| `changes/` vacío o sin `epic.md` | `No se encontraron directorios de épica en changes/` | Mostrar mensaje de orientación y detener |
| Template `story-template.md` no encontrado | `❌ No se encontró el template requerido en docs/templates/story-template.md` | Detener la ejecución del batch |
| Template sin `clave: historias` | `❌ El template no declara una sección con clave historias` | Detener el batch sin escribir |
| Épica sin la sección de clave `historias` | — | Registrar como `[nombre-epica] — saltada (sin historias)` con la nota de migración y continuar con la siguiente épica |

---

## Salida

- Directorios `changes/STORY-[NNN]-[nombre-kebab]/story.md` creados — una historia por feature de cada épica procesada (una por línea fusionada), con la línea `Archivos de cambio` cuando hay superficie inferida
- Resumen consolidado con: épicas procesadas, historias generadas, historias saltadas, épicas sin historias y un bloque `Revisión del desglose` por épica
