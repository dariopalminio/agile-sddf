---
name: epic-format-validation
description: "Valida que una épica cumple el contrato del template epic-template.md: frontmatter, secciones obligatorias, formato F1/F2/F3 de las historias, sus encabezados de feature y smoke tests SMOKE-N en gherkin. Escribe epic-format-validation-report.md con verdict APPROVED o NEEDS-REFINEMENT (cada defecto con ubicación y corrección esperada); una épica inexistente es un error sin veredicto."
triggers:
  - epic-format-validation
  - /epic-format-validation
  - validar épica
  - validar formato de épica
  - verificar estructura de épica
---

# Skill: `/epic-format-validation`

## Objetivo

Valida que un archivo de especificación de épica cumple el contrato del template
`epic-template.md`: frontmatter, secciones obligatorias y la **forma** de las dos secciones que
leen otros skills (la de clave `historias` y la de clave `smoke-tests`). Declara el veredicto
canónico **`APPROVED`** o **`NEEDS-REFINEMENT`** en `epic-format-validation-report.md`, según
[validation-contract-policy](../../docs/policies/validation-contract-policy.md) §4.

**Qué hace este skill:**
- Lee el template en runtime y extrae dinámicamente las secciones obligatorias y el contrato por claves
- Valida presencia de campos de frontmatter requeridos y encabezados de sección
- Valida el formato de línea de las historias (F1/F2/F3), sus encabezados de feature (`### <Dominio>-<Capacidad>-<Feature>:`, ninguna feature sin historias) y los smoke tests (`SMOKE-N` + `gherkin`)
- Escribe el reporte con `verdict` y una tabla de defectos (ubicación, texto y corrección esperada) que `epic-improve` consume sin reanalizar

## Entrada

- Argumento posicional: ruta relativa, nombre (con o sin `.md`) o término de búsqueda del archivo de épica
- `changes/EPIC-*/epic.md` — archivos de épica donde se busca por término
- `docs/templates/epic-template.md` — fuente de verdad estructural (solo lectura)
- `assets/epic-format-validation-report-template.md` — formato del reporte (se lee en el Paso 5)

## Parámetros

- `<epica>` (argumento posicional): ruta relativa al archivo `.md`, nombre de la épica con o sin extensión, o término de búsqueda parcial

## Precondiciones

- `REPO_ROOT` debe resolverse según el contrato de layout fijo antes de continuar.
- `docs/templates/epic-template.md` debe existir
- Debe proporcionarse al menos un argumento para identificar el archivo a validar

## Dependencias

- Archivos: `docs/templates/epic-template.md`, `assets/epic-format-validation-report-template.md`
- Política: `docs/policies/validation-contract-policy.md` (G-01…G-06)

## Modos de ejecución

- **Manual** (`/epic-format-validation <epica>`): escribe el reporte y muestra el veredicto `APPROVED` / `NEEDS-REFINEMENT` al usuario.
- **Automático**: invocado por otro skill (ej. `epic-creation`, `epic-from-project-plan`) como gate previo — no pide confirmación; el invocador lee `verdict` del reporte (G-06).

## Restricciones / Reglas

- **Escritura acotada:** solo escribe `epic-format-validation-report.md` junto al `epic.md` validado (lo sobrescribe en cada ejecución); nunca modifica `epic.md` ni el template.
- **Validación estructural, no semántica:** verifica presencia de secciones por encabezado `##` y la forma de línea de dos secciones, no el sentido del contenido.
- **Extracción dinámica:** las secciones obligatorias y sus claves se derivan en runtime del template (comentario `<!-- sección obligatoria · clave: <clave> -->`); si el template cambia (títulos, orden, secciones), el skill se adapta automáticamente.
- **Sin títulos de sección en este skill:** las reglas de forma se aplican a la sección cuya `clave:` corresponde y su título se lee del template. En la salida, cita las secciones solo por el título que trae el template (D-2b).
- **Contrato fijo de dominio:** los formatos F1/F2/F3, el encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:` y el patrón `SMOKE-N` se definen en `domain-epic-lifecycle` §9 ("Estructura de `epic.md`"); este skill los aplica, no los redefine.
- **Sin corrección:** la generación o corrección de contenido están fuera del scope de este skill.
- NO modifique ningún otro archivo del repositorio (estamos en etapa de especificación, no de implementación)
- NO genere código; estas validando, no implementando los artefactos técnicos
- **Encoding**: All generated `.md` files MUST be saved as **UTF-8 without BOM**. 
  Do not use Latin-1, CP-1252, or any other encoding. 
  If you see characters like `Ã³` or `ðŸ“–`, that indicates an encoding error — fix it.
  
## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

Resuelve `CLI_ROOT` (instalación del paquete) por separado y solo para leer los seeds de templates; nunca lo derives de `REPO_ROOT`.

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.

### Paso 1 — Resolver el input

El skill acepta tres formas de input. Detectar cuál aplica antes de continuar:

#### Tipo A — Ruta relativa completa
**Señal:** El input contiene `/` o `\` o termina en `.md`.
**Acción:** Usar esa ruta directamente. Si el archivo no existe → ir a **manejo de archivo no encontrado**.

#### Tipo B — Nombre con o sin extensión `.md`
**Señal:** El input es una palabra o frase corta que no contiene separadores de ruta.
**Acción:**
1. Buscar entre las rutas `changes/EPIC-*/epic.md` aquellas cuyo nombre de directorio contenga el término (sin distinguir mayúsculas/minúsculas). El directorio plano también contiene `STORY-*`: nunca se consideran como épicas ni se consulta `changes/archive/`
2. Si hay exactamente 1 coincidencia → usar ese archivo. Continuar a Paso 2.
3. Si hay más de 1 coincidencia → mostrar la lista y pedir al usuario que elija antes de continuar.
4. Si no hay coincidencias → ir a **manejo de archivo no encontrado**.

#### Manejo de archivo no encontrado

```
❌ Épica no encontrada: <input>
   Ruta buscada: <ruta exacta>                         (Tipo A)
   Ruta buscada: changes/EPIC-*<término>*/epic.md   (Tipo B)

Verifica que el nombre o ruta sea correcto e inténtalo de nuevo.
```

Es un error, no un veredicto: terminar la ejecución **sin veredicto y sin reporte**. Un invocador
automático lo trata como fallo.

---

### Paso 2 — Verificar template

El archivo de plantilla es la **única fuente de información estructural** para generar el output. Define qué secciones existen, en qué orden y con qué propósito. Nunca codifique directamente los nombres o la estructura de las secciones en esta habilidad; siempre derívelos de la plantilla en tiempo de ejecución. Si la plantilla cambia, el output generado se actualizará automáticamente.

El archivo de plantilla es de **solo lectura**. Nunca escriba en él, lo modifique ni lo use como ruta de salida.

Lee el archivo de plantilla `docs/templates/epic-template.md`.

- Si el archivo central **no existe**: usar el fallback `$CLI_ROOT/skills/epic-creation/assets/epic-template.md` y emitir:

  > ⚠️ Usando template del skill epic-creation. Ejecuta `sddf-init` para centralizarlo en `docs/templates/`.

- Si tampoco existe el fallback: informar al usuario y detener la ejecución:

  > ❌ Template `epic-template.md` no encontrado. Ejecuta `sddf-init`.

- Si alguno de los dos **existe**: continua.

Antes del Paso 3, lee íntegro el template efectivo, incluido su frontmatter. Si la herramienta
trunca la lectura, continúa con offset/limit hasta EOF. Conserva su ruta y la lista ordenada de
secciones; no lo sustituyas por otro template ni reconstruyas su contenido desde una descripción.

---

### Paso 3 — Extraer el contrato obligatorio del template

El contrato tiene tres partes y **todas se derivan del template en runtime**: las secciones
obligatorias, las claves de sección y las claves de frontmatter.

#### 3a. Secciones obligatorias y contrato por claves

Para cada línea del template que empiece con `## ` (encabezado de nivel 2), fuera de bloques de código:

- **título**: el texto del encabezado sin el comentario HTML ni espacios sobrantes;
- **obligatoria**: el comentario contiene `sección obligatoria` (con o sin espacio antes de `-->`);
- **clave**: el valor de `clave: <clave>` dentro del comentario, si lo declara.

Resultado: una lista ordenada `{ título, clave, obligatoria }`. Las obligatorias son las que se
exigen en el Paso 4b. Si dos secciones declaran la **misma clave**, el template es inválido: muestra
exactamente

```
❌ Template inválido: clave <clave> duplicada
```

y **termina sin veredicto ni reporte**.

De la lista, toma el título de la sección con clave `historias` y el de la sección con clave
`smoke-tests`. Si el template no declara una de esas claves, la regla de forma correspondiente
(Paso 4c o 4d) **no se aplica** y no se menciona en la salida.

#### 3b. Claves de frontmatter obligatorias

Leer el bloque de frontmatter del template (el contenido entre el primer par de `---`) y extraer el nombre de cada clave YAML (el texto antes de los dos puntos, al inicio de línea y sin indentación).

De esas claves, **exigir todas menos** las de esta allowlist de opcionales:

| Clave opcional | Por qué no se exige |
|---|---|
| `alwaysApply` | Configuración de carga del documento en el harness, no parte del contrato de la épica |
| `parent` | Nullable — una épica sin proyecto padre declara `parent: null` |
| `related` | Nullable — una épica sin referencias declara `related: []` |

La allowlist es la única parte codificada en este skill, y solo enumera claves nullables o de configuración. Cualquier clave nueva que se agregue al template pasa a ser obligatoria automáticamente, sin editar este skill.

---

### Paso 4 — Validar el archivo de épica

Lee íntegro el archivo de épica resuelto en el Paso 1 antes de registrar defectos. Si la lectura
se trunca, continúa con offset/limit hasta EOF. Conserva la correspondencia entre el contenido
literal y sus números de línea físicos desde 1, incluidos frontmatter y líneas vacías; una
lectura paginada o un extracto de sección no reinicia esa numeración.

#### 4a. Validar frontmatter

Verificar que el bloque frontmatter del archivo de épica (el contenido entre el primer par de `---`) contiene una clave YAML `<clave>:` al inicio de línea por cada clave obligatoria derivada en el Paso 3b.

Buscar claves YAML (`created:`), **no** patrones Markdown (`**Fecha**:`). Una clave presente pero con valor vacío cuenta como presente. Las claves extra que el template no exige se aceptan.

Registrar cuáles están ausentes.

#### 4b. Validar secciones obligatorias

Para cada sección obligatoria extraída en el Paso 3a, verificar que el archivo de épica contiene un encabezado `##` cuyo texto (ignorando espacios y comentarios HTML) coincida con su título.

Registrar cuáles están ausentes.

#### 4c. Regla de forma de la sección con clave `historias`

Solo si el template declara la clave `historias` y la épica tiene esa sección. La sección abarca
desde su `## <título>` hasta el siguiente `## ` fuera de bloques de código; los encabezados `###` no
la cierran. Dentro de ella se aplican dos subreglas, 4c.1 y 4c.2.

**4c.1 — Líneas de historia.** Analizar **solo las líneas de nivel superior que empiezan por `- `**
(las líneas indentadas son sub-ítems y se ignoran), estén o no bajo un encabezado de feature. Cada
una debe casar con uno de los tres formatos del dominio:

| Formato | Estado | Forma |
|---|---|---|
| F1 | planificada, sin ID | `- <Nombre>: <descripción>` — sin checkbox y sin `STORY-NNN` (el placeholder `- [Por completar]` es un F1 válido) |
| F2 | creada | `- [ ] **STORY-NNN** — <Nombre>: <descripción>` |
| F3 | completada | `- [x] **STORY-NNN** — <Nombre>: <descripción>` |

`STORY-NNN` usa guion ASCII (`-`) y al menos tres dígitos; el separador tras `**STORY-NNN**` es la
raya `—`. Una línea con checkbox pero sin `**STORY-NNN**` (p. ej. `- [ ] Nombre: desc`), con el ID
fuera de la negrita o con otro separador **no** casa con ningún formato. Cada incumplimiento es un
ítem de `Formato inválido:` con su número de línea, el texto literal de la línea y la forma esperada.

**4c.2 — Encabezados de feature** (contrato de `domain-epic-lifecycle` §9). Dentro de la sección,
cada línea que empieza por `### ` fuera de bloques de código es un encabezado de feature
`### <Dominio>-<Capacidad>-<Feature>:`. A cada uno, bien o mal formado, se le aplican dos
comprobaciones independientes:

1. **Forma:** el texto tras `### ` termina en `:` (se ignoran los espacios finales) y el texto previo
   al `:` se divide por el guion ASCII `-` en **exactamente tres** partes que, sin espacios en los
   extremos, no están vacías. Si no cumple → defecto `formato-feature`.
2. **Feature no vacía:** entre el encabezado y el siguiente `### ` o el fin de la sección hay al
   menos una línea de nivel superior que empieza por `- `. Cuenta cualquiera, también una con formato
   inválido (ese defecto ya lo reporta 4c.1). Si no hay ninguna → defecto `feature-sin-historias`.

Una sección **sin** encabezados `###` se valida solo con 4c.1: la lista plana es válida. Las líneas
`- ` anteriores al primer encabezado también son válidas. `####` o más no son encabezados de feature
y no se validan. Cada incumplimiento es un ítem de `Formato inválido:` con su número de línea, el
encabezado literal y la corrección esperada.

#### 4d. Regla de forma de la sección con clave `smoke-tests`

Solo si el template declara la clave `smoke-tests` y la épica tiene esa sección. Dentro de ella,
tomar los encabezados `###` (fuera de bloques de código):

1. Debe haber **al menos uno**.
2. Si hay **dos o más**, todos deben casar `### SMOKE-<N> — <nombre>` (N entero; no se exige que
   sean contiguos: los IDs son estables y no se renumeran). Si hay **uno solo**, se acepta con o sin
   `SMOKE-<N> — `.
3. Un mismo `SMOKE-<N>` repetido es inválido.
4. Cada `###` debe ir seguido de un bloque de código `gherkin` que contenga `Escenario:`, `Dado`,
   `Cuando` y `Entonces`. Los pasos en negrita (`**DADO**`…) fuera de un bloque `gherkin` no cuentan.

Cada incumplimiento es un ítem de `Formato inválido:` con su número de línea, el texto literal del
encabezado y la corrección esperada (`### SMOKE-N — <nombre>` o "bloque `gherkin` con
Escenario/Dado/Cuando/Entonces").

---

### Paso 5 — Producir veredicto y reporte

**Regla de veredicto:** sin defectos en los Pasos 4a–4d → `APPROVED`; al menos un defecto →
`NEEDS-REFINEMENT`. No hay otros valores.

**Defectos:** cada ausencia o incumplimiento de los Pasos 4a–4d es un defecto, en orden de detección
(4a → 4b → 4c → 4d), con `ID` `D-<n>` y uno de estos tipos. Dentro de 4c, los defectos de 4c.1 y
4c.2 se intercalan por número de línea ascendente; en una misma línea, `formato-feature` va antes
de `feature-sin-historias`.

Cuenta las líneas desde el inicio del `epic.md`, incluidos frontmatter y líneas vacías.
Para una sección ausente, usa el título previo en el orden del template.

| Tipo | Ubicación | Encontrado | Corrección esperada |
|---|---|---|---|
| `campo-faltante` | `frontmatter` | — | `añadir <clave>:` |
| `seccion-faltante` | `tras ## <título previo según el template>` (o `al inicio del cuerpo`) | — | `añadir ## <título> según docs/templates/epic-template.md` |
| `formato-historias` | `línea <n> (## <título>)` | `` `<texto literal>` `` | F1 `- <Nombre>: <descripción>`, F2 `- [ ] **STORY-NNN** — <Nombre>: <descripción>` o F3 `- [x] **STORY-NNN** — <Nombre>: <descripción>` |
| `formato-feature` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `### <Dominio>-<Capacidad>-<Feature>:` |
| `feature-sin-historias` | `línea <n> (## <título>)` | `` `<encabezado literal>` `` | `al menos una historia F1, F2 o F3 bajo la feature` |
| `formato-smoke-tests` | `línea <n> (## <título>)` | `` `<encabezado>` `` | `### SMOKE-N — <nombre>` o bloque `gherkin` con Escenario/Dado/Cuando/Entonces |

**Reporte:** resuelve [el template del reporte](assets/epic-format-validation-report-template.md)
desde el directorio de este `SKILL.md` y léelo completo ahora. Aplica sus comentarios como
instrucciones y elimínalos del reporte, también los inline (`clave`, `escritor`, etc.);
el artefacto contiene el diagnóstico sin alternativas ni placeholders de la plantilla.
Completa la estructura, incluido el frontmatter YAML: `verdict` y `## Veredicto` con el mismo valor, `defects` con el número de defectos,
`## Defectos` con la tabla (o `Sin defectos.`) y `## Migración` solo si hay algún `seccion-faltante`.
Escríbelo en `<EPIC_DIR>/epic-format-validation-report.md` (el directorio del `epic.md` validado),
sobrescribiendo el anterior. No detectes la versión de la épica por sus títulos: la lista de
secciones faltantes más `## Migración` da la misma información y funciona con templates personalizados.

**Consola:** además de escribir el reporte, muestra la línea `**Veredicto:**` del reporte, `Archivo validado: <ruta>` y, con
`NEEDS-REFINEMENT`, un resumen derivado de la misma tabla (solo los bloques con ítems):

```
Secciones/campos faltantes:
- <nombre exacto del campo o título de la sección faltante>

Formato inválido:
- Línea <n> (<título de la sección>): `<texto literal>` → se esperaba <corrección esperada>
```

Los defectos `formato-historias`, `formato-feature`, `feature-sin-historias` y `formato-smoke-tests` van en
el bloque `Formato inválido:`, con el texto literal de la línea o del encabezado.

Si falta alguna sección, añade la nota `Si la épica se creó con una versión anterior del template → /memory-system migrate --from=epic-template-v1`.
Termina con `📄 Reporte: <EPIC_DIR>/epic-format-validation-report.md`.

Antes de terminar, contrasta la tabla con las fuentes completas leídas en los Pasos 2 y 4:

- Cada `campo-faltante` debe estar realmente ausente del frontmatter completo de la épica.
- Cada ubicación de formato (también `formato-feature` y `feature-sin-historias`) debe señalar la
  línea física cuyo texto literal figura en `Encontrado`.
- Cada `seccion-faltante` debe citar la sección inmediatamente anterior en el orden del template
  efectivo, no otra sección cercana del input.
- El número de filas de defectos debe coincidir con `defects`, el resumen y el motivo del veredicto;
  `verdict` y `## Veredicto` deben tener el mismo valor.
- El reporte debe conservar el frontmatter y las secciones de su template, sin comentarios ni
  placeholders. La consola debe incluir `Archivo validado: <ruta>`, el mismo veredicto y cada
  bloque con defectos derivado de la tabla, también `Formato inválido:` aunque esté en ella.

Si alguna comprobación falla, corrige el diagnóstico y sus salidas antes de terminar, sin modificar
las fuentes. La tabla permite actuar a `epic-improve`; el resumen muestra el diagnóstico al usuario
sin abrir el reporte, por lo que su enlace no sustituye ese resumen.

**Fallo de escritura:** si el reporte no se puede escribir, muestra igualmente el veredicto en consola
y `⚠️ No se pudo escribir <ruta>: <causa>`; si ya existía un reporte, añade `⚠️ El reporte existente
está obsoleto`. Un invocador automático no encuentra un `verdict` actualizado y aplica G-06 (no aprobado).

---

## Salida

- **`epic-format-validation-report.md`** junto a `epic.md`, con `verdict`:
  - **`APPROVED`**: el archivo cumple la estructura completa del template.
  - **`NEEDS-REFINEMENT`**: faltan secciones o campos de frontmatter, o alguna línea de historias, encabezado de feature o smoke test no tiene la forma del contrato; `## Defectos` lista cada uno con ubicación y corrección esperada, y `## Migración` aparece si faltan secciones.
- **Error sin veredicto ni reporte:** épica no encontrada (con la ruta buscada), template ausente o inválido.
