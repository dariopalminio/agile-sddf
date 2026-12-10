---
name: story-code-review
description: >-
  Genera code-review-report.md con revisión multi-agente: 4 subagentes en paralelo, o uno tras
  otro con --sequential (Inspector de Código, Guardián de Requisitos, Inspector de Integración,
  Auditor de Seguridad).
  Usar después de story-implement como quality gate antes de Done.
  Invocar para "code review", "revisar código", "story-code-review",
  "quality gate post-implement" o "validar implementación".
triggers:
  - "revisar código"
  - "code review"
  - "story-code-review"
  - "revisión multi-agente"
  - "quality gate post-implement"
  - "validar implementación"
---

# Skill: /story-code-review

## Objetivo

Quality gate formal entre la implementación y la marca final de Done. Compatible con `/story-implement` (TDD completo) y `/story-implement-tasks` (tarea a tarea). Lanza cuatro subagentes revisores en paralelo (o uno tras otro con `--sequential`), consolida sus hallazgos y genera `code-review-report.md` con el veredicto.

**Qué hace este skill:**
- Verifica precondiciones antes de revisar (fail-fast ante artefactos faltantes)
- Limpia `.tmp/story-code-review/{story_id}/` para garantizar idempotencia
- Lanza cuatro subagentes revisores con responsabilidades exclusivas: en paralelo por defecto, o uno tras otro con `--sequential` para runtimes con contexto limitado
- Consolida los informes parciales y calcula la severidad máxima
- Clasifica como **PREEXISTENTE** (🟣, ADR-0021) los defectos en líneas que la historia no tocó: se informan en su dimensión, pero no cuentan para `max-severity`, el veredicto ni `fix-directives.md`. Sin evidencia de git (Paso 4a.2), ningún hallazgo es PREEXISTENTE
- Controla el ruido de los `LOW` (Paso 4a.5): muestra como máximo el «Tope de Minor» de `REVIEW.md` (5 por defecto) por revisor y, si la revisión anterior guardó `code-review-lows.json`, omite los `LOW` que se repiten sobre líneas cuyo contenido no cambió. Los `HIGH`/`MEDIUM` se muestran siempre
- **Si `APPROVED`**: genera `code-review-report.md`, elimina `fix-directives.md` (si existe) y marca `story.md` como `CODE-REVIEW/DONE`
- **Si `NEEDS-CHANGES`**: genera `fix-directives.md` desde la plantilla común con `round: N` (ronda previa de la historia + 1), devuelve `story.md` a `IMPLEMENT/TODO` y nombra al ejecutor de correcciones (`/story-implement`; `/story-implement-tasks` como alternativa si existe `tasks.md`)
- **Si `BLOCKED`**: genera el reporte, identifica a los revisores sin informe válido y deja `story.md` en `IMPLEMENT/DONE` para repetir la revisión; no genera `fix-directives.md`

**Qué NO hace este skill:**
- Ejecutar ni compilar código (opera sobre Markdown y texto plano únicamente)
- Aplicar automáticamente las correcciones de `fix-directives.md`
- Corregir el código implementado
- Escribir en `tasks.md` (ni añadir tareas de corrección ni marcarlas)
- Invocar automáticamente al ejecutor de correcciones

### Posicionamiento

```
[story.md: IMPLEMENT/DONE]              ← inicio (viene de /story-implement o /story-implement-tasks)
[story.md: CODE-REVIEW/IN-PROGRESS]     ← reanudación tras una interrupción
     ↓
story-code-review  → Quality gate: revisión multi-agente del código  ← aquí
     │   Al iniciar: story.md → CODE-REVIEW/IN-PROGRESS
     │   Al finalizar (APPROVED): story.md → CODE-REVIEW/DONE
     │   Al finalizar (NEEDS-CHANGES): story.md → IMPLEMENT/TODO
     │   Al finalizar (BLOCKED): story.md → IMPLEMENT/DONE
     │       fix-directives.md (round N) = señal de rework → ejecutor: /story-implement
     │       (alternativa si existe tasks.md: /story-implement-tasks)
     ↓
[story.md: CODE-REVIEW/DONE]
──────────────────────────────────────────────────────────────────────────────────────
story.md              → What: requisitos, criterios de aceptación, escenarios Gherkin  [Requerido]
design.md             → How: arquitectura, componentes, interfaces, decisiones técnicas [Requerido]
testcases.md          → Spec: tabla canónica de casos de prueba por tipo               [Opcional]
implement-report.md   → Done: código generado, archivos, estado por tarea              [Opcional]
code-review-report.md → Review: veredicto y hallazgos por dimensión  ← aquí
fix-directives.md     → Rework: instrucciones de corrección + ronda (señal de rework)  ← aquí (solo NEEDS-CHANGES)
code-review-lows.json → Registro de huellas de los LOW de la última ronda (motor low-ledger.js)  ← aquí
```

---

## Entrada

Los siguientes artefactos se usan en `$STORY_DIR`. Solo `story.md` y `design.md` son requeridos para iniciar la ejecución. Los artefactos opcionales enriquecen el análisis cuando existen.

| Artefacto | Categoría | Justificación |
|---|---|---|
| `story.md` | **Requerido** | Fuente de criterios de aceptación — sin él, el Product-Owner-Reviewer no puede operar |
| `design.md` | **Requerido** | Fuente de arquitectura esperada — sin él, el Integration-Reviewer no puede operar |
| `implement-report.md` | Opcional | Evidencia de implementación producida por `/story-implement` o `/story-implement-tasks`; si no existe, los agentes verifican conformidad sin cruzar con tareas del reporte. Su encabezado de ronda es una de las dos fuentes de la ronda previa (Paso 4f.1) |
| `fix-directives-template.md` | Opcional | Solo se usa con `NEEDS-CHANGES`. Plantilla común `docs/templates/fix-directives-template.md`; si no existe, la semilla `assets/fix-directives-template.md` (Paso 4f.2) |
| `testcases.md` | Opcional | Especificación canónica de casos de prueba producida por `/story-testcases`; si existe, se incorpora al análisis de cobertura de ACs y trazabilidad de diseño |
| `tasks.md` | Opcional | El Tech-Lead-Reviewer puede revisar calidad sin lista de tareas; su presencia solo decide si se ofrece `/story-implement-tasks` como ejecutor alternativo (Paso 4g). Este skill nunca escribe en él |
| `constitution.md` | Opcional | Mejora la revisión pero no la bloquea si no existe |
| DoD de la etapa `code-review` (`dod-story-code-review.md`) | Opcional | Mismo caso que `constitution.md` |
| `REVIEW.md` | Opcional | Guía de revisión del proyecto en la raíz: calibra qué se reporta y con qué severidad (ADR-0021). Si no existe, el skill advierte y revisa como antes |
| `code-review-lows.json` | Opcional | Registro de huellas de los `LOW` que escribió la revisión anterior (Paso 5c). Si existe, el Paso 4a.5 omite los `LOW` arrastrados sobre líneas sin cambios; si no existe, ningún `LOW` se omite por arrastre |
| `code-review-report.md` anterior | Opcional | Solo distingue una primera revisión de un informe legado sin registro (Paso 4a.5): con informe anterior y sin `code-review-lows.json`, el arrastre queda «no comprobado». No se extraen huellas ni código de él |

> Para actualizar esta lista en el futuro, editar únicamente esta sección sin modificar el cuerpo del Paso 1.

---

## Parámetros

- `{story_id}` — identificador de la historia (ej. `STORY-064`)
- `{story_path}` — ruta explícita al directorio de la historia (opcional)
- `--single-agent` — modo agente único para historias ≤3 archivos modificados (lanza solo el Tech-Lead-Reviewer)
- `--sequential` — lanza los cuatro revisores uno tras otro: cada uno cuando el anterior devolvió el control (Paso 3c). Para runtimes con contexto limitado o un LLM local cuya caché de contexto se reparte entre las peticiones concurrentes (p. ej. llama-server con `--ctx-size 131072`), donde cuatro subagentes a la vez agotan la ventana. No cambia el bloque de contexto, los informes parciales, el árbitro ni el veredicto. Con `--single-agent` no tiene efecto: solo hay un revisor

---

## Precondiciones

- `story.md` debe estar en `IMPLEMENT/DONE` (inicio) o `CODE-REVIEW/IN-PROGRESS` (reanudación)
- `story.md` y `design.md` deben existir en `$STORY_DIR`
- `implement-report.md` y `testcases.md` son opcionales: si no existen, el skill continúa sin bloquear

---

## Dependencias

- Agentes locales: [`agents/tech-lead-reviewer.agent.md`, `agents/product-owner-reviewer.agent.md`, `agents/integration-reviewer.agent.md`, `agents/security-reviewer.agent.md`]
- Motor de líneas tocadas: `scripts/touched-lines.js` (Node ≥ 18, sin dependencias). git es opcional: sin git, fuera de un repositorio o en la rama principal, la clasificación PREEXISTENTE no se aplica y la revisión continúa (Paso 4a.2)
- Motor de huellas de LOW: `scripts/low-ledger.js` (Node ≥ 18, sin dependencias, sin git). Compara el registro `code-review-lows.json` de la ronda anterior con el working tree (Paso 4a.5) y escribe el de esta ronda (Paso 5c). Sin el motor o sin `node`, el tope sigue aplicándose y el arrastre queda «no comprobado»

---

## DoD aplicable

| Elemento | Valor |
|---|---|
| Etapa | `code-review` |
| Archivo | `docs/guardrails/dod-story-code-review.md` |
| Override | `sddf.config.yaml › guardrails.dod.story.code-review` |
| Enforcement | el campo `enforcement` del frontmatter del archivo: `error` bloquea la transición; `warn` informa los criterios incumplidos sin bloquear |

Resolución (primera coincidencia):

1. `sddf.config.yaml › guardrails.dod.story.code-review` → `docs/guardrails/<slug>.md`
2. Convención: `docs/guardrails/dod-story-code-review.md`
3. Ninguno existe → emitir `⚠️ DoD de la etapa code-review no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic` y continuar sin validación DoD CODE-REVIEW.

Se carga **solo** ese archivo: sus criterios son todas sus líneas `- [ ]`. Es el quality gate de la revisión antes de escribir `CODE-REVIEW/DONE`; su ruta resuelta es `$DOD_PATH` para los agentes revisores.

## Modos de ejecución

- **Modo manual** (`/story-code-review {story_id}`): interactivo, muestra progreso de cada agente en tiempo real
- **Modo Agent** (invocado por orquestador): automático, reporta resultado consolidado al finalizar

El flujo por defecto es siempre el equipo de cuatro agentes, lanzados en paralelo. El flag `--sequential` conserva el equipo y solo cambia el lanzamiento: uno tras otro. El flag `--single-agent` es la excepción para historias muy pequeñas.

---

## Restricciones / Reglas

| Evento | status | substatus |
|--------|--------|-----------|
| Precondición de inicio | `IMPLEMENT` | `DONE` |
| Precondición de reanudación | `CODE-REVIEW` | `IN-PROGRESS` |
| Al iniciar la revisión (Paso 1) | `CODE-REVIEW` | `IN-PROGRESS` |
| Finalización aprobada (Paso 6) | `CODE-REVIEW` | `DONE` |
| Finalización con bloqueantes (Paso 4g) | `IMPLEMENT` | `TODO` |

- La ejecución es idempotente: `.tmp/story-code-review/{story_id}/` se limpia al inicio de cada ejecución
- `story-code-review` solo puede ejecutarse si `story.md` está en `IMPLEMENT/DONE` o `CODE-REVIEW/IN-PROGRESS`. Cualquier otro estado detiene la ejecución sin escrituras.
- NO modifique ningún archivo existente en el código fuente (estamos revisando el código de la implementación, no implementando los artefactos técnicos)
- NO genere código; estamos revisando la implementación, no implementando los artefactos técnicos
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

Resuelve `CLI_ROOT` (instalación del paquete) por separado y solo para localizar los motores (`touched-lines.js`, `low-ledger.js`); nunca lo derives de `REPO_ROOT`.

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.


### Paso 1 — Resolver input y verificar precondiciones

#### 1a. Argumentos aceptados

Si no se proporcionó ningún argumento, preguntar:
```
¿Qué historia deseas revisar?
Proporciona el ID (ej. STORY-064) o la ruta completa al directorio.
```

Los flags `--single-agent` y `--sequential` se aceptan en cualquier orden después del ID o de la ruta. Registrar `$LAUNCH_MODE = sequential` si se recibió `--sequential`; si no, `$LAUNCH_MODE = parallel`.

#### 1b. Resolución del directorio de la historia

1. Ruta explícita `{story_path}` si se proporcionó: se acepta solo si, normalizada y relativa a `REPO_ROOT`, tiene la forma `changes/STORY-NNN-<slug>/` (no `changes/archive/…`) y contiene `story.md`. Si no:
   ```
   ❌ La ruta {story_path} no es una historia de changes/ (se esperaba changes/STORY-NNN-<slug>/)
   ```
   Detener la ejecución sin escribir ningún archivo.
2. Glob `changes/{story_id}-*/` — primera coincidencia cuyo nombre comienza con el ID seguido de guion (nunca se consulta el layout legado ni `changes/archive/`)
3. Si no se encuentra:
   ```
   ❌ No se encontró la historia {story_id} en changes/
   Verifica el ID o ejecuta /epic-generate-stories para generarla.
   ```
   Detener la ejecución.

#### 1c. Validar artefactos requeridos y detectar opcionales

**Artefactos requeridos** — comprobar simultáneamente la existencia de:
- `story.md`
- `design.md`

Acumular faltantes en una lista. Si la lista no está vacía, emitir **un único** mensaje de error y detener la ejecución **sin modificar ningún archivo**:

```
❌ Artefactos requeridos no encontrados en: <$STORY_DIR>/

   Faltantes:
   · <archivo-1>
   · <archivo-2>

Completa los artefactos faltantes y vuelve a ejecutar /story-code-review <story_id>.
```

**Artefactos opcionales** — detectar presencia y registrar internamente:
- Si existe `implement-report.md` → `$IMPL_REPORT_AVAILABLE = true`; si no → `$IMPL_REPORT_AVAILABLE = false`
- Si existe `testcases.md` → `$TESTCASES_AVAILABLE = true`; si no → `$TESTCASES_AVAILABLE = false`

Si los artefactos requeridos están presentes, continuar al paso 1d.

#### 1d. Verificar precondición de estado

Leer el frontmatter de `story.md` y admitir exactamente estas dos combinaciones:

- `IMPLEMENT/DONE`: inicio de una revisión.
- `CODE-REVIEW/IN-PROGRESS`: reanudación de una revisión interrumpida. Registrar `$REVIEW_ENTRY = resume` y repetir la revisión completa desde el Paso 2. Los informes parciales existentes no prueban que el código y el contexto sigan siendo los mismos.

Para `IMPLEMENT/DONE`, registrar `$REVIEW_ENTRY = start`.

**Si la precondición NO se cumple:**
```
❌ La historia <story_id> no está en un estado válido para revisar.

   Estado actual: status: <valor_actual> / substatus: <valor_actual>
   Estados admitidos: IMPLEMENT/DONE o CODE-REVIEW/IN-PROGRESS.

   Si la implementación está pendiente, ejecuta /story-implement {story_id}
   o /story-implement-tasks {story_id} si existe tasks.md.
```
Detener la ejecución **sin modificar ningún archivo**.

#### 1e. Actualizar frontmatter a CODE-REVIEW/IN-PROGRESS

Solo después de que los pasos 1c y 1d han pasado sin error:
- Si `$REVIEW_ENTRY = start`, actualizar el frontmatter de `story.md` a `status: CODE-REVIEW` y `substatus: IN-PROGRESS`.
- Si `$REVIEW_ENTRY = resume`, conservar `CODE-REVIEW/IN-PROGRESS` sin reescribir el frontmatter. Continuar con el Paso 2.

Mostrar confirmación de inicio:
```
🔍 <Iniciando | Reanudando> revisión de código para: <story_id>
   Directorio: <ruta_directorio>
   Artefactos requeridos: story.md ✓ | design.md ✓
   Artefactos opcionales: implement-report.md ✓/⏭️ | testcases.md ✓/⏭️
   Estado: <IMPLEMENT/DONE | CODE-REVIEW/IN-PROGRESS> ✓
```

---

### Paso 2 — Cargar contexto

#### 2a. Leer story.md

Extraer y registrar internamente:
- `story_id` del frontmatter
- `story_title`
- Criterios de aceptación numerados como AC-1, AC-2 … AC-N
- Todos los escenarios Gherkin (Dado/Cuando/Entonces o Given/When/Then)

#### 2b. Leer design.md

Extraer y registrar internamente:
- Componentes afectados y sus rutas de archivos
- Interfaces definidas y sus contratos

#### 2c. Leer implement-report.md (si disponible)

**Si `$IMPL_REPORT_AVAILABLE = true`:** leer `implement-report.md` y extraer:
- Lista de archivos generados por tarea (tests y código de producción) → registrar como `$IMPL_FILES`
- Tareas completadas y bloqueadas → registrar como `$IMPL_TASKS`

**Si `$IMPL_REPORT_AVAILABLE = false`:** registrar `$IMPL_FILES = []` y `$IMPL_TASKS = []`. No emitir error.

#### 2d. Localizar políticas del proyecto y extraer criterios DoD CODE-REVIEW

Buscar los siguientes archivos en el repositorio:
- `docs/constitution.md` (o ruta alternativa detectada). Si no existe, buscar la ruta heredada `docs/policies/constitution.md`; si existe, usarla y emitir `⚠️ policies/constitution.md está deprecado — muévelo a la raíz de docs/ (constitution.md)`
- El DoD de la etapa `code-review`, resuelto según `## DoD aplicable` (config → convención; por defecto `docs/guardrails/dod-story-code-review.md`)

Registrar las rutas resueltas como `$CONSTITUTION_PATH` y `$DOD_PATH`.

**Extracción de criterios DoD CODE-REVIEW:**

**Si `$DOD_PATH` está vacío o el archivo no existe:**
```
⚠️ DoD de la etapa code-review no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic
   Se omitirá la validación DoD CODE-REVIEW
```
Registrar internamente `$DOD_CODE_REVIEW_CRITERIA = []` y continuar.

**Si el archivo existe:** extraer todas sus líneas `- [ ] <texto>` y `- [x] <texto>`, con su número de línea en el archivo, como lista de criterios planos; registrar internamente como `$DOD_CODE_REVIEW_CRITERIA` y registrar su `enforcement` (`error` bloquea la aprobación; `warn` solo informa). Un criterio `Se cumple [[dod-story-implement]]` se evalúa contra el DoD de la etapa `implement`, resuelto con la misma precedencia.

#### 2d.1. Localizar la guía de revisión (REVIEW.md)

Comprobar si `<REPO_ROOT>/REVIEW.md` existe como archivo en el working tree, en el estado en que está al ejecutarse la revisión (ADR-0021, «Fuente de lectura»). Solo se busca en la raíz; no se consultan subdirectorios ni la rama base, y no se usa git.

Registrar `$REVIEW_PATH`:
- `REVIEW.md` (ruta relativa a `$REPO_ROOT`) si el archivo existe. Un `REVIEW.md` vacío o sin ninguna de sus secciones cuenta como presente: los revisores y el árbitro no aplican nada que no encuentren.
- Cadena vacía si no existe. Emitir la advertencia y continuar con los criterios genéricos de los revisores; la falta de `REVIEW.md` nunca produce `BLOCKED` ni `NEEDS-CHANGES`:
  ```
  ⚠️ REVIEW.md no encontrado en la raíz del repositorio — revisión sin guía de revisión, con los criterios genéricos de los revisores. Para calibrarla, crea REVIEW.md desde docs/templates/REVIEW-template.md.
  ```

Precedencia (ADR-0021): `$CONSTITUTION_PATH` > `$DOD_PATH` > `REVIEW.md` > criterios genéricos de los revisores. `REVIEW.md` cambia qué se reporta y con qué severidad, nunca el formato de `code-review-report.md`.

#### 2d.2. Detectar si la historia modifica las reglas de revisión

Reutilizar `$IMPL_FILES` (Paso 2c), sin invocar git:

- `$RULES_CHANGE_CHECK = unverifiable` si `$IMPL_FILES` está vacío; `checked` en otro caso.
- `$RULES_CHANGED` = subconjunto, en este orden, de [`REVIEW.md`, `$DOD_PATH`] cuyas rutas figuran en `$IMPL_FILES`. Antes de comparar, normalizar todas las rutas relativas a `$REPO_ROOT`, con separador `/` y sin `./` inicial. Si `$DOD_PATH` está vacío, solo se compara `REVIEW.md`. Se compara aunque `REVIEW.md` no exista: una historia que lo borra también modifica las reglas.

Si `$RULES_CHANGED` no está vacío, emitir:
```
⚠️ La historia modifica las reglas con las que se la revisa: <lista de $RULES_CHANGED>. Rige la versión del working tree, que incluye el cambio; revísalo antes de confirmar la entrega en /story-delivery.
```

Si `$RULES_CHANGE_CHECK = unverifiable`, emitir:
```
⚠️ No se pudo comprobar si la historia modifica REVIEW.md o el DoD CODE-REVIEW (implement-report.md sin archivos).
```

Ninguna de las dos advertencias cambia `$VERDICT` ni `$MAX_SEVERITY`: si la historia rebaja su propio listón, lo decide el humano en la confirmación final de `/story-delivery` (ADR-0025). Ambas se reflejan en `{{REVIEW_STATUS}}` (Paso 5b).

#### 2e. Leer testcases.md (si disponible)

**Si `$TESTCASES_AVAILABLE = true`:** leer `testcases.md` y extraer:
- Tabla de casos de prueba (ID, Tipo, Escenario, Dado, Cuando, Entonces, Ref) → registrar como `$TESTCASES_DATA`
- Resumen de cobertura por tipo (UT/CT/IT/API/E2E/EV) → registrar como `$TESTCASES_SUMMARY`
- Checklist "Test Cases Progress" con estado de cada entrada (`[ ]`, `[x]`, `[!]`) → registrar como `$TESTCASES_PROGRESS`

**Si `$TESTCASES_AVAILABLE = false`:** registrar `$TESTCASES_DATA = []`. No emitir error.

Mostrar resumen de carga:
```
📋 Contexto cargado:
   ACs encontrados:          <N>
   Escenarios Gherkin:       <N>
   implement-report.md:      ✓ (<N> archivos implementados) | ⏭️ no disponible
   testcases.md:             ✓ (<N> casos de prueba) | ⏭️ no disponible
   constitution.md:          <ruta>
   DoD code-review:          <ruta>
   DoD CODE-REVIEW: <N criterios cargados | ⚠️ no encontrado>
   REVIEW.md:                REVIEW.md ✓ | ⚠️ no encontrado — revisión sin guía de revisión
```

---

### Paso 3 — Preparar la ejecución de los revisores

#### 3a. Limpiar directorio temporal (idempotencia)

Eliminar el directorio `.tmp/story-code-review/{story_id}/` si existe y recrearlo vacío, tanto al iniciar como al reanudar. Lanzar de nuevo los cuatro revisores; no reutilizar informes parciales de la ejecución interrumpida.

Esto impide que un informe anterior, aunque parezca válido, se consolide con evidencia de una ejecución nueva (NF-2).

#### 3b. Lanzar los cuatro agentes

> **Mecanismo de invocación:** cada agente local se lanza leyendo su archivo `agents/<nombre>.agent.md` y creando un subagente `general-purpose` cuyo prompt es el contenido del archivo más el bloque de contexto con las variables resueltas. El subagente escribe en el `output:` declarado en su frontmatter y devuelve el control. Ver contrato completo en `docs/guides/best-practices-for-skills.md` (ADR-0002).

Lanzar los siguientes subagentes según `$LAUNCH_MODE` (Paso 3c), pasando a cada agente:
- `$STORY_ID`: id de la historia según el campo `id` del frontmatter de `story.md` (ej. `STORY-177`); es el valor de `{story_id}` en la ruta de salida de cada revisor
- `$STORY_DIR`: ruta del directorio de la historia
- `$REPO_PATH`: ruta raíz del repositorio (`$REPO_ROOT`)
- `$CONSTITUTION_PATH`: ruta a constitution.md
- `$DOD_PATH`: ruta al DoD de la etapa code-review (`dod-story-code-review.md` o el override de `sddf.config.yaml`)
- `$IMPL_REPORT_AVAILABLE`: flag booleano de disponibilidad de implement-report.md
- `$TESTCASES_AVAILABLE`: flag booleano de disponibilidad de testcases.md
- `$IMPL_FILES`: lista de archivos implementados (extraída en el Paso 2c; puede estar vacía)
- `$REVIEW_PATH`: ruta a `REVIEW.md` (Paso 2d.1) o cadena vacía si el proyecto no tiene guía de revisión

En `--single-agent`, el Tech-Lead-Reviewer recibe el mismo bloque, `$REVIEW_PATH` incluido.

> **Principio compartido — Estándar de aprobación:** los cuatro agentes aplican el mismo criterio: aprobar cuando el cambio mejora claramente la salud del código, sin bloquear por preferencia personal ni por buscar la solución perfecta. El texto completo está duplicado en la sección "Estándar de aprobación" de cada `agents/*.agent.md` (los subagentes no heredan el contexto de este SKILL.md).

> **Principio compartido — Guía de revisión:** si `$REVIEW_PATH` no está vacío, cada revisor aplica `REVIEW.md` solo en su dimensión («Qué es «Importante» aquí», «Tope de Minor», «No reportar», «Verificar siempre»), por debajo de `$CONSTITUTION_PATH` y `$DOD_PATH` y por encima de sus criterios genéricos, sin cambiar el formato de su informe. Si está vacío, revisa con sus criterios de siempre. El texto completo está duplicado en la sección "Guía de revisión (REVIEW.md)" de cada `agents/*.agent.md`.

> **Principio compartido — Evidencia de hallazgos bloqueantes:** todo `HIGH`/`MEDIUM` lleva `Archivo:Línea` válido (ruta y línea o rango; en las tablas sin esa columna, entre paréntesis en la primera celda) y termina su `Descripción` con `Fallo: <entrada o estado de partida> → <resultado erróneo observable>`. El árbitro lo comprueba en el Paso 4a.3: sin los dos, el hallazgo queda `no verificado` y no bloquea. El texto completo está duplicado en la sección "## Evidencia de hallazgos bloqueantes" de cada `agents/*.agent.md`.

**Agente 1 — Tech-Lead-Reviewer** (`agents/tech-lead-reviewer.agent.md`):
- Revisa calidad, legibilidad, duplicación y seguridad del código fuente
- Output: `.tmp/story-code-review/{story_id}/tech-lead-report.md`

**Agente 2 — Product-Owner-Reviewer** (`agents/product-owner-reviewer.agent.md`):
- Verifica que cada escenario Gherkin tiene correspondencia en el código
- Output: `.tmp/story-code-review/{story_id}/product-owner-report.md`

**Agente 3 — Integration-Reviewer** (`agents/integration-reviewer.agent.md`):
- Valida que los componentes respetan la arquitectura de design.md
- Output: `.tmp/story-code-review/{story_id}/integration-report.md`

**Agente 4 — Security-Reviewer** (`agents/security-reviewer.agent.md`):
- Audita los archivos de la historia contra las fuentes de reglas, en este orden: primero los checklists de seguridad del proyecto — el glob `docs/guardrails/gr-*security*.md` bajo la raíz, unido a los checklists de seguridad enlazados desde la constitución o el DoD que existan, deduplicados por ruta —; después el checklist de un skill de seguridad instalado, que **lee** como fuente de reglas sin invocarlo; y, por último, su baseline embebido
- Output: `.tmp/story-code-review/{story_id}/security-report.md`

#### 3c. Modo de lanzamiento

El modo solo decide cuándo se lanza cada revisor. El bloque de contexto, los informes parciales, el árbitro (Paso 4) y el veredicto son los mismos en los dos modos, y los revisores no saben en cuál se los lanzó.

**`$LAUNCH_MODE = parallel` (por defecto):** lanzar simultáneamente los cuatro subagentes. Mostrar progreso:
```
⚙️  Agentes lanzados en paralelo...
   🔍 Tech-Lead-Reviewer     → analizando calidad de código
   📋 Product-Owner-Reviewer → verificando cobertura de requisitos
   🏗️  Integration-Reviewer   → validando integración con design.md
    🔒 Security-Reviewer      → auditando seguridad de los archivos de la historia
    📁 Informes parciales     → .tmp/story-code-review/{story_id}/
```

Esperar a que los cuatro finalicen antes de continuar.

**`$LAUNCH_MODE = sequential` (`--sequential`):** lanzar los cuatro subagentes uno tras otro, en el orden fijo Tech-Lead-Reviewer → Product-Owner-Reviewer → Integration-Reviewer → Security-Reviewer (el mismo del desempate del Paso 4a.4):

1. **Una sola delegación por mensaje:** lanzar el revisor N, esperar a que devuelva el control y solo entonces lanzar el N+1. Nunca dos delegaciones en el mismo mensaje.
2. **Cada revisor se lanza una sola vez por ejecución**, haya escrito o no su informe.
3. **Si un revisor falla o devuelve el control sin escribir su informe** (p. ej. el servidor del modelo responde `Context size has been exceeded`): no reintentar; continuar con el siguiente. El Paso 4a lo registra como revisor sin informe válido (`$REVIEWERS_BLOCKED`).
4. **Entre lanzamientos, solo comprobar si existe el archivo de salida** del revisor que terminó, para el progreso. No leer los informes parciales: los lee el árbitro en el Paso 4a, y así la sesión principal no acumula su contenido.

Mostrar la cabecera al lanzar el primero y una línea por revisor al terminar, con `✓` si su archivo de salida existe y `⚠️ sin informe` si no:
```
⚙️  Agentes lanzados en secuencia (--sequential)...
   [1/4] 🔍 Tech-Lead-Reviewer     → analizando calidad de código ✓
   [2/4] 📋 Product-Owner-Reviewer → verificando cobertura de requisitos ✓
   [3/4] 🏗️  Integration-Reviewer   → validando integración con design.md ⚠️ sin informe
   [4/4] 🔒 Security-Reviewer      → auditando seguridad de los archivos de la historia ✓
   📁 Informes parciales     → .tmp/story-code-review/{story_id}/
```

Continuar al Paso 4 cuando el cuarto revisor haya devuelto el control.

---

### Paso 4 — Consolidar resultados (árbitro)

#### 4a. Leer los cuatro informes

Leer los archivos de `.tmp/story-code-review/{story_id}/`:
- `tech-lead-report.md`
- `product-owner-report.md`
- `integration-report.md`
- `security-report.md`

**Si algún informe de agente falta o tiene frontmatter inválido:** registrar el nombre del revisor en `$REVIEWERS_BLOCKED`. Ese informe no aporta severidad ni hallazgos. Un informe válido conserva sus hallazgos aunque otro revisor esté bloqueado. El frontmatter válido tiene delimitadores `---`, YAML legible, `status` conforme al contrato local del revisor y `max-severity` en `HIGH`, `MEDIUM`, `LOW`, `ninguna`. El informe de seguridad requiere además `checklist-sources` y `rules-evaluated` según su contrato. No inferir severidad de un informe inválido.

Del `security-report.md` válido, registrar además los campos `checklist-sources` y `rules-evaluated` de su frontmatter para el reporte final. Si está bloqueado, mostrar `no disponible` y `0` respectivamente, sin inventar evidencia de seguridad.

#### 4a.1. Aplicar «No reportar» de REVIEW.md

**Si `$REVIEW_PATH` está vacío:** este paso no hace nada; registrar `$REVIEW_EXCLUDED = []`.

**Si `$REVIEW_PATH` no está vacío:** leer la sección «No reportar» de `REVIEW.md` y excluir de la tabla consolidada los hallazgos de informes válidos cuya `Archivo:Línea` o descripción coincida **claramente** con una de sus líneas (por la ruta o por el tipo de hallazgo). **Regla de duda:** ante una coincidencia dudosa, conservar el hallazgo.

Registrar cada exclusión en `$REVIEW_EXCLUDED` como `(revisor, Archivo:Línea, severidad original, línea de «No reportar» aplicada)`.

Límites:
- No se excluyen hallazgos `DoD-CODE-REVIEW`: el DoD está por encima de `REVIEW.md` (ADR-0021, «Precedencia»).
- No se convierte en válido un informe inválido ni se saca a un revisor de `$REVIEWERS_BLOCKED`.
- El árbitro solo aplica «No reportar» en este paso; las demás secciones de `REVIEW.md` las aplican los revisores.

#### 4a.2. Clasificar hallazgos PREEXISTENTE

Un hallazgo es **PREEXISTENTE** (🟣 Pre-existing de Claude Code Review, ADR-0021) si está en líneas que la historia no tocó. Es una categoría, no un valor de severidad: el hallazgo se informa con su severidad original, pero no cuenta para `max-severity`, el veredicto, el DoD ni `fix-directives.md`. La asignación es conservadora: sin evidencia de git, ningún hallazgo es PREEXISTENTE.

Registrar `$PREEXISTING_CHECK` (`applied` | `unavailable`), `$PREEXISTING_REASON` (cadena vacía o el motivo de no aplicar), `$PREEXISTING_BASE` (cadena vacía o `<baseRef>@<sha de 7 caracteres>`) y `$PREEXISTING` (lista de `(revisor, Archivo:Línea, severidad original, descripción)`, inicialmente vacía).

1. **Reunir ubicaciones:** el `Archivo:Línea` de cada hallazgo `HIGH`, `MEDIUM` o `LOW` de los informes válidos que el Paso 4a.1 no excluyó. Los hallazgos `DoD-CODE-REVIEW` nunca se clasifican: citan el DoD, no el código.
2. **Invocar el motor:** escribir esas ubicaciones como arreglo JSON de cadenas en `.tmp/story-code-review/{story_id}/locations.json` y ejecutar:
   ```
   node <CLI_ROOT>/skills/story-code-review/scripts/touched-lines.js classify --repo-root <REPO_ROOT> --locations .tmp/story-code-review/{story_id}/locations.json
   ```
   El motor compara cada línea entre la base de la rama (`merge-base` con la rama principal: `origin/HEAD`, `main` o `master`) y el working tree, y devuelve un único objeto JSON con `applied`, `reason`, `message`, `baseRef`, `base` y, por ubicación, `status` ∈ {`untouched`, `touched`, `unknown`}. Nunca devuelve `untouched` sin evidencia de git.
3. **Sin evidencia:**
   - Si el motor o `node` no se encuentran, el exit no es `0` o la salida no es ese JSON: `$PREEXISTING_CHECK = unavailable` y `$PREEXISTING_REASON = no se encontró el motor touched-lines.js o node` (`engine-unavailable`).
   - Si `applied: false`: `$PREEXISTING_CHECK = unavailable` y `$PREEXISTING_REASON` = el `message` del motor (p. ej. `la revisión corre en la rama principal: no hay base que separe los cambios de la historia`).
   - En ambos casos, ningún hallazgo es PREEXISTENTE, todos conservan su severidad y la revisión continúa: nunca `BLOCKED` ni `NEEDS-CHANGES` por ello.
4. **Con evidencia** (`applied: true`): `$PREEXISTING_CHECK = applied` y `$PREEXISTING_BASE = <baseRef>@<sha7>`. Un hallazgo es PREEXISTENTE solo si su ubicación es `untouched` **y** su descripción no atribuye el defecto a un cambio de la historia (p. ej. «la llamada de la línea 10 usa la firma que la historia cambió en la línea 42» **no** es PREEXISTENTE). Las ubicaciones `touched` y `unknown` conservan su severidad. **Regla de duda:** ante duda, el hallazgo no es PREEXISTENTE (la misma regla de 4c.1). Registrar cada PREEXISTENTE en `$PREEXISTING` con su severidad original.

#### 4a.3. Verificar la evidencia de los hallazgos bloqueantes

Construir `$FINDINGS`, la tabla consolidada: una fila por hallazgo de las tablas de hallazgos de los informes válidos (las de `## Hallazgos` y, si existen, las de cobertura y trazabilidad en `testcases.md`), sin los excluidos en el Paso 4a.1. Cada fila registra `revisor`, `dimensión`, `tabla de origen`, `severidad`, `Archivo:Línea`, `descripción`, `recomendación` y `estado`. Los PREEXISTENTE del Paso 4a.2 siguen en `$FINDINGS` con su marca, pero no se verifican ni se fusionan: ya no cuentan. Las filas `DoD-CODE-REVIEW` no pasan por este paso ni por el 4a.4 (se crean en el Paso 4c.1).

**Ubicación:** la columna `Archivo:Línea`; en las tablas sin esa columna (`AC / Escenario`, `Test Case ID`), el `Archivo:Línea` entre paréntesis de la primera celda (`AC-1 (changes/STORY-NNN-<slug>/story.md:30)`). Una celda sin paréntesis no tiene ubicación.

Asignar `estado` a cada `HIGH`/`MEDIUM`:

- **`Archivo:Línea` válido:** ruta relativa a `$REPO_ROOT`, sin espacios, seguida de `:<n>` o `:<n>-<m>`, con `n ≥ 1` y `m ≥ n` (`src/auth.js:42`, `src/auth.js:40-45`). No son válidos una ruta sin línea, la línea `0`, «varios archivos» ni `—`.
- **Escenario de fallo concreto:** el texto que sigue a `Fallo:` en `Descripción` nombra (a) una entrada o un estado de partida y (b) el resultado erróneo observable que produce (p. ej., «con un `story.md` sin `parent:`, el Paso 1b aborta con `undefined`»). Sin `Fallo:`, o con un texto sin (a) o sin (b) («podría fallar», «puede ser inseguro», «riesgo de»), no hay escenario.
- `bloqueante`: tiene los dos.
- `no verificado`: le falta alguno, con el motivo `falta Archivo:Línea`, `falta escenario de fallo` o `falta Archivo:Línea y escenario de fallo`.
- **Regla de duda:** ante la duda sobre si un escenario es concreto, `no verificado` (la duda no bloquea, como en el Paso 4c.1); el hallazgo sigue visible en el informe.
- Los `LOW` no se verifican y no llevan estado.

Un `no verificado` conserva su severidad original en la columna `Severidad` y figura en el informe con su prefijo (Paso 5b), pero no cuenta para la severidad efectiva (4b), el veredicto (4c), el DoD (4c.1) ni `fix-directives.md` (4e-4f). Registrar `$UNVERIFIED_COUNT` (número de hallazgos `no verificado`).

#### 4a.4. Fusionar hallazgos repetidos entre revisores

Dos hallazgos de `$FINDINGS` son el mismo defecto si citan el mismo archivo, líneas que se solapan y la misma corrección los resuelve. No se compara `Dimensión`: cada revisor escribe la suya.

1. **Candidatos (determinista):** pares de hallazgos de revisores **distintos**, ambos con `Archivo:Línea` válido, con la misma ruta normalizada (separador `/`, sin `./` inicial, relativa a `$REPO_ROOT`) y rangos de línea solapados (una línea `n` es el rango `n-n`).
2. **Misma corrección (juicio del árbitro):** de cada par candidato, comparar `Recomendación` y `Descripción`; se fusionan solo si una misma corrección resuelve los dos. **Regla de duda:** ante la duda, no fusionar: un duplicado visible cuesta menos que perder un defecto.
3. **Grupos:** la relación es transitiva dentro de un archivo; cada grupo produce un solo hallazgo fusionado.

No se fusionan hallazgos del mismo revisor, filas `DoD-CODE-REVIEW` ni hallazgos PREEXISTENTE. Un hallazgo sin `Archivo:Línea` válido nunca es candidato.

Hallazgo fusionado:

- **Severidad:** la mayor de los miembros que cuentan (`bloqueante` y `LOW`); si ninguno cuenta, la mayor de todos. Un miembro `no verificado` no eleva la severidad de un grupo con miembros que cuentan.
- **Representante:** el miembro `bloqueante` de mayor severidad (si no hay ninguno, el de mayor severidad); empate → orden Tech-Lead, Product-Owner, Integration, Security. El fusionado toma su `Archivo:Línea`, su descripción y su recomendación, y vive en la tabla de su dimensión; los demás miembros salen de las tablas de las suyas.
- **Cita:** al final de `Descripción`, `Reportado por: <Revisor> (<dimensión>, <severidad>), …`, representante primero (p. ej. `Reportado por: Security-Reviewer (security, HIGH), Tech-Lead-Reviewer (code-quality, MEDIUM).`). Un hallazgo no fusionado no lleva cita: su revisor es el de la sección.
- **Estado:** `bloqueante` si algún miembro lo es; si no, `no verificado` si algún miembro es `HIGH`/`MEDIUM`; si todos son `LOW`, sin estado.

Registrar `$MERGED_COUNT` (número de grupos fusionados).

Ejemplos: `src/auth.js:42` y `src/auth.js:40-45`, ambos «falta validar el token» → se fusionan. `src/auth.js:42` y `src/auth.js:90` → no son candidatos. `src/auth.js:42` «falta validar el token» y `src/auth.js:42` «nombre de variable engañoso» → candidatos con correcciones distintas → no se fusionan.

#### 4a.5. Control de ruido de LOW

Último sub-paso de 4a: actúa después de «No reportar», PREEXISTENTE, la verificación y la fusión, para que una fila fusionada cuente una vez. **Alcance:** solo las filas `LOW` de `$FINDINGS` de informes válidos, incluidas las `🟣 PREEXISTENTE (LOW)`. Nunca toca `HIGH`, `MEDIUM` (tampoco los `no verificado`) ni filas `DoD-CODE-REVIEW`: esos se muestran siempre, también en una ronda posterior aunque sus líneas no hayan cambiado.

Cada fila `LOW` recibe una marca interna: `visible`, `omitido-por-tope` u `omitido-por-arrastre`. Las filas omitidas siguen en `$FINDINGS`: cuentan para la severidad efectiva (4b) y para el DoD (4c.1) y solo desaparecen de las tablas del informe (Paso 5b).

**Fase 1 — Tope.** Resolver `$LOW_CAP` y `$LOW_CAP_SOURCE`:
- Si `$REVIEW_PATH` no está vacío y la sección de `REVIEW.md` cuyo encabezado `##` empieza por «Tope de Minor» tiene una línea con «Máximo» seguida de un entero `N ≥ 0` (admite `**`, `[` y `]` alrededor, p. ej. `Máximo **[3]**`): `$LOW_CAP = N` y `$LOW_CAP_SOURCE = REVIEW.md`.
- Si `REVIEW.md` existe pero no tiene esa sección, ni esa línea, o el número es ilegible (p. ej. `Máximo **cinco**`): `$LOW_CAP = 5` y `$LOW_CAP_SOURCE = por defecto (REVIEW.md sin tope declarado)`.
- Si `$REVIEW_PATH` está vacío: `$LOW_CAP = 5` y `$LOW_CAP_SOURCE = por defecto (sin REVIEW.md)`.

**Fase 2 — Arrastre.** Antes de sobrescribir el informe (Paso 5), comprobar si existen `$STORY_DIR/code-review-report.md` (informe anterior) y `$STORY_DIR/code-review-lows.json` (registro de la revisión anterior). Registrar `$CARRYOVER_CHECK` (`applied` | `none` | `unavailable`) y `$CARRYOVER_REASON` (cadena vacía o el motivo):
- **Sin registro ni informe anterior** (primera revisión): `$CARRYOVER_CHECK = none`. Ningún `LOW` se omite por arrastre.
- **Con informe anterior pero sin `code-review-lows.json`** (informe legado sin registro): `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON = no existe code-review-lows.json de la revisión anterior` (`no-ledger`): el arrastre queda **no comprobado**. Ningún `LOW` se omite por arrastre; todos pasan al tope. No extraer código ni huellas del informe anterior ni inferirlas del working tree: el informe solo identifica el caso legado. El Paso 5c crea el registro de esta ronda para la próxima.
- **Con registro:** escribir como arreglo JSON de cadenas el `Archivo:Línea` de cada fila `LOW` del alcance en `.tmp/story-code-review/{story_id}/low-locations.json` y ejecutar:
  ```
  node <CLI_ROOT>/skills/story-code-review/scripts/low-ledger.js compare --repo-root <REPO_ROOT> --ledger <$STORY_DIR>/code-review-lows.json --locations .tmp/story-code-review/{story_id}/low-locations.json
  ```
  El motor no usa git ni escribe archivos. Devuelve un único objeto JSON `{ ok, applied, reason, message, entries: [ { id, reviewer, location, description, status, current } ], locations: [ { location, overlaps: [ <id> ] } ] }`, con `status` ∈ {`unchanged`, `moved`, `changed`, `unknown`}; nunca da `unchanged` ni `moved` sin una única coincidencia exacta de la huella de contenido.
  - **Validar la salida completa** antes de usarla: `ok: true`, `applied` booleano, `reason`/`message` presentes, cada `entries[]` con `id`, `status` y `current`, y cada `locations[]` con `overlaps` (arreglo). Si el motor o `node` no se encuentran, el exit no es `0` o la salida no cumple ese contrato: `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON = no se encontró el motor low-ledger.js o node` (`engine-unavailable`). Nunca inferir solapamientos de una salida incompleta.
  - Si `applied: false` (`no-ledger` o `invalid-ledger`): `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON` = el `message` del motor.
  - En los dos casos anteriores, ningún `LOW` se omite por arrastre.
  - Si `applied: true`: `$CARRYOVER_CHECK = applied`. Una fila `LOW` es `omitido-por-arrastre` solo si su ubicación tiene en `overlaps` una entrada con `status` `unchanged` o `moved` **y** la `description` de esa entrada designa el mismo defecto que la fila. Registrar en la fila el `current` de esa entrada (el Paso 5c lo usa). Un `LOW` sin `Archivo:Línea` válido nunca se omite por arrastre. **Regla de duda:** ante la duda de si es el mismo defecto, la fila se muestra (la misma regla de 4c.1): el error posible es repetir un Minor, nunca ocultar uno de una línea que cambió.

**Fase 3 — Corte.** Para cada revisor, recorrer sus filas `LOW` en el orden de su informe (primero la tabla de `## Hallazgos` y después las de `testcases.md`), sin contar las `omitido-por-arrastre`: las primeras `$LOW_CAP` quedan `visible` y el resto `omitido-por-tope`. Una fila fusionada (Paso 4a.4) cuenta para el revisor que la representa. Un `LOW` sin ubicación comparable se muestra si cabe en el tope. Los arrastrados no consumen cupo ni cuentan como omitidos por tope.

El arrastre va antes del corte para que el cupo se reparta entre `LOW` nuevos: en una segunda ronda con los mismos 12 Minor, se ven los que no se vieron en la primera.

Registrar `$LOW_OMITTED`: por revisor, `(revisor, omitidos por tope, omitidos por arrastre)`.

#### 4b. Calcular severidad máxima

Para cada informe válido de agente, calcular su severidad efectiva:
- Si los Pasos 4a.1 a 4a.4 no apartaron ni cambiaron ninguno de sus hallazgos (ni excluido por «No reportar», ni PREEXISTENTE, ni `no verificado`, ni fusionado): el campo `max-severity` de su frontmatter.
- Si apartaron o cambiaron alguno: la máxima severidad de los hallazgos que cuentan (`bloqueante` y `LOW`; un fusionado cuenta solo en el informe de su representante, con la severidad del grupo), o `ninguna` si no queda ninguno.

Las filas `omitido-por-tope` y `omitido-por-arrastre` del Paso 4a.5 no apartan ni cambian ningún hallazgo: siguen contando aquí como `LOW`, así que `$MAX_SEVERITY` conserva su significado (máxima severidad detectada) y no cambia por ellas.

Con `$PREEXISTING_CHECK = unavailable`, sin exclusiones de 4a.1, sin `no verificado` y sin fusiones, el cálculo es el de siempre. PREEXISTENTE no es un valor de `max-severity`, que sigue siendo `HIGH`, `MEDIUM`, `LOW` o `ninguna`.

Orden de severidad: `HIGH > MEDIUM > LOW > ninguna`

```
max_severity = máxima severidad efectiva entre los informes válidos (o `ninguna` si no hay ninguno)
```

#### 4c. Derivar el veredicto

Hallazgo bloqueante = hallazgo de `$FINDINGS` con estado `bloqueante` (Paso 4a.3; nunca un PREEXISTENTE ni un `no verificado`; un fusionado cuenta una vez) o fila `DoD-CODE-REVIEW` `HIGH`/`MEDIUM` (Paso 4c.1), según la misma regla de 4e y `{{TOTAL_BLOCKING}}`. Aplicar la precedencia G-05 de `docs/policies/validation-contract-policy.md`:

| Condición | `$VERDICT` |
|---|---|
| Algún hallazgo bloqueante en `$FINDINGS` (tras las exclusiones del Paso 4a.1, sin los PREEXISTENTE del Paso 4a.2 ni los `no verificado` del Paso 4a.3) | `NEEDS-CHANGES` |
| Sin hallazgos bloqueantes y `$REVIEWERS_BLOCKED` no vacío | `BLOCKED` |
| Sin hallazgos bloqueantes y cuatro informes válidos | `APPROVED` |

Registrar internamente:
- `$VERDICT`: `APPROVED`, `NEEDS-CHANGES` o `BLOCKED`
- `$MAX_SEVERITY`: valor calculado solo de informes válidos
- `$REVIEWERS_BLOCKED`: revisores sin informe válido
- Hallazgos consolidados por dimensión: `$FINDINGS` (Pasos 4a.3 y 4a.4), con columnas #, Archivo:Línea, Dimensión, Severidad, Hallazgo, Recomendación

#### 4c.1. Evaluar criterios DoD CODE-REVIEW

**Si `$DOD_CODE_REVIEW_CRITERIA` está vacío** (no se cargó en el Paso 2d):
- Registrar `$DOD_CODE_REVIEW_RESULT = []`
- No modificar `$MAX_SEVERITY` ni `$VERDICT`
- Continuar al paso 4d

**Si `$DOD_CODE_REVIEW_CRITERIA` tiene criterios:**

**Criterios conocidos.** Comparar cada criterio de `$DOD_CODE_REVIEW_CRITERIA` con esta tabla por su **texto normalizado**: el texto tras `- [ ] ` o `- [x] `, sin espacios al inicio ni al final y con los espacios internos colapsados a uno; las comillas invertidas se conservan. Dos criterios son el mismo si su texto normalizado es igual. Un criterio que no está en la tabla es **no conocido** (p. ej. el DoD de un proyecto consumidor editado o instalado con una versión anterior).

| Criterio (texto normalizado) | Cobertura | Revisor / evidencia propia | Severidad del `❌` propio |
|---|---|---|---|
| Se cumplen los estándares del proyecto (`constitution.md`) | revisor | Tech-Lead-Reviewer | — |
| Cada escenario Gherkin tiene correspondencia en el código | revisor | Product-Owner-Reviewer | — |
| Los componentes respetan la arquitectura de `design.md` | revisor | Integration-Reviewer | — |
| Sin tareas pendientes en `tasks.md` (si existe el archivo) | propia | líneas `- [ ]` de `$STORY_DIR/tasks.md` | `MEDIUM` |
| Metadatos frontmatter de `story.md` están completos y correctos | propia | campos y coherencia del frontmatter de `story.md` | `MEDIUM` |

La tabla y el DoD del repositorio y de la plantilla de `sddf-constitution` los mantiene alineados `test/dod-story-code-review.test.js`: al cambiar un criterio, cambiar su fila.

Los `LOW` omitidos por tope o por arrastre (Paso 4a.5) siguen en `$FINDINGS` y se evalúan como cualquier `LOW`: la omisión solo cambia qué se muestra, nunca `$MAX_SEVERITY` ni `$VERDICT`.

**Hallazgos que cuentan de un revisor:** los hallazgos de `$FINDINGS` de su informe válido con estado `bloqueante` (Paso 4a.3): nunca los excluidos por «No reportar» (Paso 4a.1), los PREEXISTENTE (Paso 4a.2) ni los `no verificado` (Paso 4a.3). Un hallazgo fusionado (Paso 4a.4) cuenta para cada revisor que cita en `Reportado por:`.

**Criterio cubierto** (cobertura `revisor`): su resultado sale del revisor que lo cubre, no de una evaluación propia del árbitro:
- `✓` si el revisor tiene informe válido y ningún hallazgo que cuente.
- `❌` si tiene alguno: `Severidad` = la mayor de esos hallazgos; `Evidencia` = `Cubierto por <Revisor>: <Archivo:Línea>[, …]`.
- `⚠️` si el revisor está en `$REVIEWERS_BLOCKED` o no se lanzó (`--single-agent`): `Evidencia` = `Revisor sin informe válido`.

Un criterio cubierto **nunca crea fila `DoD-CODE-REVIEW`** ni cambia `$MAX_SEVERITY` o `$VERDICT`: sus hallazgos ya cuentan en 4b-4c y entran en `fix-directives.md` una sola vez, como hallazgos del revisor.

**Criterio propio** (cobertura `propia`): evidencia y severidad fijas; no se aplica la clasificación genérica:
- **Sin tareas pendientes en `tasks.md` (si existe el archivo):** si `$STORY_DIR/tasks.md` no existe → `✓` con `Evidencia` = `tasks.md no existe`. Si tiene alguna línea `- [ ]` → `❌ MEDIUM` con `Evidencia` = `tasks.md:<línea>[, …]`. Si no → `✓`. Si no se puede leer → `⚠️` con el error (regla de duda).
- **Metadatos frontmatter de `story.md` están completos y correctos:** campos requeridos `type`, `id`, `slug`, `title`, `status`, `substatus`, `parent` (admite `null`), `created` y `updated`. «Correctos»: `id` es el prefijo `STORY-NNN` del nombre del directorio de la historia y `slug` es ese nombre. Falta un campo → `❌ MEDIUM` con `Evidencia` = `story.md: falta <campo>`; un campo incoherente → `❌ MEDIUM` con `Evidencia` = `story.md: <campo> no coincide con el directorio`. El valor de `status`/`substatus` no se juzga: lo escribe el Paso 1e.

**Criterio no conocido:** evaluar semánticamente contra:
- El código revisado (inferido del implement-report y los informes de agentes)
- Los informes de los cuatro agentes (tech-lead-report, product-owner-report, integration-report, security-report), tomando sus hallazgos de `$FINDINGS` (tabla consolidada tras los Pasos 4a.1 a 4a.4), no de las tablas crudas de los informes: un hallazgo excluido por «No reportar» no cuenta como incumplimiento, un hallazgo PREEXISTENTE o `no verificado` nunca es evidencia de `❌` (p. ej. para un «Sin hallazgo bloqueante de severidad HIGH o MEDIUM» de un DoD instalado) ni se reintroduce como hallazgo DoD, y un fusionado cuenta una vez
- El contenido de `story.md` (criterios de aceptación, escenarios Gherkin)

Clasificar cada criterio no conocido como:
- `✓` — evidencia clara de cumplimiento en los artefactos revisados
- `❌ + severidad` — criterio claramente no cumplido; asignar severidad:
  - `HIGH`: criterios funcionales y de regresión (ej. "Gherkin pasan", "no hay regresiones")
  - `MEDIUM`: criterios de calidad de código (ej. "pasa el linter", "sin código comentado")
  - `LOW`: criterios de documentación opcionales
- `⚠️` — evidencia insuficiente o criterio no evaluable desde los artefactos disponibles (no bloquea)

**Regla de duda obligatoria:** ante incertidumbre, usar `⚠️` en lugar de `❌`.

**Criterios que requieren acceso a CI/CD o ejecución de tests:** clasificar siempre como `⚠️` con evidencia: `"Requiere acceso a CI/CD — no evaluable desde artefactos disponibles"`.

**Regla de entrada única:** un `❌` de un criterio propio o no conocido cuya evidencia de incumplimiento ya es un hallazgo que cuenta de un revisor queda `❌` con `Evidencia` = `Ya reportado por <Revisor>: <Archivo:Línea>` y **no crea fila**: el defecto entra en `fix-directives.md` una sola vez, como hallazgo del revisor. Así, las filas `DoD-CODE-REVIEW` solo nacen de criterios propios o no conocidos con evidencia nueva.

**Para cada `❌` de un criterio propio o no conocido con evidencia nueva**, añadir a la tabla consolidada interna con:
- `Dimensión`: `DoD-CODE-REVIEW`
- `Archivo:Línea`: `<$DOD_PATH>:<número_de_línea>` (p. ej. `docs/guardrails/dod-story-code-review.md:14`)
- `Severidad`: valor asignado (HIGH/MEDIUM/LOW)
- `Hallazgo`: texto del criterio DoD
- `Acción requerida`: acción concreta derivada semánticamente del criterio

Registrar internamente `$DOD_CODE_REVIEW_RESULT` (tabla de criterio | resultado | severidad | evidencia).

**Recalcular `$MAX_SEVERITY` y `$VERDICT`** considerando todos los hallazgos (agentes válidos + DoD), sin los PREEXISTENTE ni los `no verificado`:
```
max_severity = máxima severidad entre hallazgos de agentes (severidad efectiva de 4b) y hallazgos DoD
verdict = NEEDS-CHANGES si max_severity ∈ {HIGH, MEDIUM}
verdict = BLOCKED       si max_severity ∈ {LOW, ninguna} y $REVIEWERS_BLOCKED no está vacío
verdict = APPROVED      si max_severity ∈ {LOW, ninguna} y $REVIEWERS_BLOCKED está vacío
```

Registrar los valores actualizados como `$MAX_SEVERITY` y `$VERDICT`. Un hallazgo bloqueante tiene precedencia sobre revisores incompletos.

#### 4c.2. Verificación informativa de tamaño de cambio (no bloqueante)

Esta verificación es puramente informativa: **no participa en el cálculo de `$MAX_SEVERITY` ni `$VERDICT`** (ya cerrados en 4b/4c/4c.1).

1. Contar el número de archivos distintos en `$IMPL_FILES` (extraído en el Paso 2c desde `implement-report.md`). Registrar como `$CHANGED_FILES_COUNT`.
2. Si `$IMPL_FILES` está vacío (porque `implement-report.md` no estaba disponible), omitir esta verificación y registrar `$CHANGE_SIZE_NOTE = ""`.
3. Clasificar según umbrales:
   - `$CHANGED_FILES_COUNT ≤ 5` → sin nota (`$CHANGE_SIZE_NOTE = ""`)
   - `6 ≤ $CHANGED_FILES_COUNT ≤ 12` → `$CHANGE_SIZE_NOTE = "ℹ️ Nota informativa: tamaño de cambio aceptable (<N> archivos modificados) — sin acción requerida."`
   - `$CHANGED_FILES_COUNT > 12` → `$CHANGE_SIZE_NOTE = "⚠️ Nota informativa: tamaño de cambio elevado (<N> archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review."`

El conteo no ejecuta comandos: reutiliza `$IMPL_FILES`, ya disponible desde el Paso 2c y ya pasado al Security-Reviewer en el Paso 3b. El único uso de git del skill es el motor `touched-lines.js` del Paso 4a.2; la lectura de `REVIEW.md` (Paso 2d.1) y la detección de reglas modificadas (Paso 2d.2) siguen sin git.

#### 4d. Bifurcación post-árbitro

**Si `$VERDICT = NEEDS-CHANGES`:** ejecutar los pasos 4e–4g y después el Paso 5, luego saltar al Paso 7.

**Si `$VERDICT = APPROVED`:** ejecutar el Paso 4h, después los Pasos 5–6, luego el Paso 7.

**Si `$VERDICT = BLOCKED`:** no ejecutar 4e–4h ni modificar `fix-directives.md`; generar el reporte en el Paso 5, restaurar `story.md` a `IMPLEMENT/DONE` en el Paso 6 y mostrar el resumen del Paso 7. La revisión se repite cuando estén disponibles los cuatro informes válidos.

#### 4e. [NEEDS-CHANGES] Construir lista blanca de archivos

Iterar los hallazgos consolidados filtrando solo los bloqueantes de 4c (estado `bloqueante` o fila `DoD-CODE-REVIEW` `HIGH`/`MEDIUM`); un PREEXISTENTE o un `no verificado` nunca entra en la lista blanca ni en `fix-directives.md`, y un fusionado entra una vez:

1. Para cada hallazgo bloqueante, extraer la parte de archivo de la columna `Archivo:Línea` (texto antes del primer `:`).
2. Un hallazgo de revisor sin `Archivo:Línea` válido no puede ser bloqueante (Paso 4a.3). Solo como degradación, si una fila bloqueante llega sin ruta, anotar `[archivo no especificado]` para ese hallazgo y excluirlo de la lista blanca sin fallar.
3. Deduplicar las rutas de archivo resultantes.
4. Para cada archivo único, registrar qué número(s) de hallazgo lo referencian: `hallazgo #N, #M`.

Registrar internamente como `$WHITELIST`: lista de `(archivo, [hallazgos])`.

#### 4f. [NEEDS-CHANGES] Calcular ronda y generar `fix-directives.md`

**4f.1 — Calcular la ronda de corrección (antes de instanciar el template):**

Regla de ronda (ADR-0025; el mismo texto en `story-code-review` y `story-verify`):

1. `$PREV_ROUND` = el **máximo** entero ≥ 1 entre dos fuentes versionadas de `$STORY_DIR`:
   - (a) el campo `round` del frontmatter de `fix-directives.md`, si el archivo existe;
   - (b) los `N` de los encabezados de nivel 2 de `implement-report.md` con la forma `## Ciclo de corrección — ronda N` (`story-implement`) o `## Correcciones de fix-directives.md (ronda N)` (`story-implement-tasks`), si el archivo existe.
2. Sin ningún valor válido (archivos inexistentes, campo ausente, valor no entero como `abc`, `null` o `0`, encabezados sin número) → `$PREV_ROUND = 0`, sin error ni advertencia: es una degradación controlada (archivos legados).
3. `$ROUND = $PREV_ROUND + 1`.

> `round` cuenta todas las rondas de rework de la historia; lo escriben los dos gates, `story-code-review` y `story-verify`, con la misma regla (ADR-0025), y los ejecutores solo lo leen. Por eso no vuelve a 1 cuando este skill aprueba y borra `fix-directives.md`: `implement-report.md` conserva el encabezado de la última ronda.

**4f.2 — Instanciar el template:**

Resolver la plantilla de `fix-directives.md` (primera coincidencia):

1. `docs/templates/fix-directives-template.md` (plantilla común del proyecto).
2. Si no existe, la semilla `assets/fix-directives-template.md` de este skill, con el aviso:
   ```
   ⚠️ Usando template seed del skill. Copia assets/fix-directives-template.md a docs/templates/ para personalizarlo.
   ```
3. Si no existe ninguna: `❌ Template fix-directives-template.md no encontrado`. El gate escribe su reporte y el estado de `story.md`, pero no `fix-directives.md`.

La plantilla resuelta es la fuente de verdad de la estructura. Las anotaciones `escritor:` de la plantilla (las líneas `# escritor:` y los demás comentarios `#` del frontmatter, y los comentarios `<!-- escritor: … -->` del cuerpo) no se copian a `fix-directives.md`: se omiten esas líneas (principio 13 de `docs/constitution.md`).

Completar el template con:
- Frontmatter: `story_id`, fecha actual, `$MAX_SEVERITY`, `round: $ROUND`, `based-on: code-review-report.md` (`{{BASED_ON}}`)
- Sección "Resumen de bloqueantes": título de la historia, severidad máxima, total de hallazgos bloqueantes HIGH/MEDIUM de 4c (incluyendo hallazgos DoD si los hay; sin los PREEXISTENTE), `Ronda: $ROUND`
- Tabla "Instrucciones de corrección": una fila por hallazgo bloqueante de 4c (estado `bloqueante` o DoD) numeradas correlativamente, con columnas `#`, `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo`, `Acción requerida`
  - Hallazgos de agentes: `Dimensión` = dimensión del agente (code-quality, requirements-coverage, integration-architecture, security)
  - Hallazgo fusionado (Paso 4a.4): una sola fila, con `Dimensión` = las dimensiones de sus miembros separadas por `, ` (representante primero), la severidad del grupo y `Hallazgo` = descripción consolidada, incluido `Reportado por:`
  - Hallazgos DoD: `Dimensión` = `DoD-CODE-REVIEW`, `Archivo:Línea` = `<$DOD_PATH>:<número_de_línea>` (p. ej. `docs/guardrails/dod-story-code-review.md:14`)
  - Todos los hallazgos se numeran correlativamente sin IDs duplicados (agentes → DoD)
- Sección "Lista blanca de archivos permitidos": una línea por archivo de `$WHITELIST` con sus referencias de hallazgo

Guardar en `$STORY_DIR/fix-directives.md`, sobreescribiendo si ya existe (la versión previa se reemplaza completa; solo `round` conserva continuidad).

Mostrar:
```
📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)
```

#### 4g. [NEEDS-CHANGES] Retroceder story.md y determinar ejecutor

Actualizar el frontmatter de `story.md`:
- `status: IMPLEMENT`
- `substatus: TODO`

Calcular `$TASKS_EXISTS = true` si existe `$STORY_DIR/tasks.md`, `false` si no. Este skill **no escribe** en ese archivo bajo ninguna condición: la señal de rework es la presencia de `fix-directives.md`, no una tarea.

Mostrar:
```
⚠️  Veredicto: NEEDS-CHANGES — story.md → IMPLEMENT/TODO
🔁 Ronda de corrección: <N>
→ Ejecuta /story-implement <story_id>
   Alternativa (tasks.md presente): /story-implement-tasks <story_id>      (solo si $TASKS_EXISTS = true)
```

Ningún ejecutor se invoca automáticamente: la historia queda en `IMPLEMENT/TODO` hasta que el ejecutor la retome.

#### 4h. [APPROVED] Limpiar fix-directives.md residual

Si existe `$STORY_DIR/fix-directives.md` (de una revisión anterior con bloqueantes), eliminarlo antes de continuar.

Mostrar (solo si se eliminó):
```
🗑️  fix-directives.md eliminado (revisión anterior superada)
```

---

### Paso 5 — Generar `code-review-report.md`

#### 5a. Leer template

Leer `assets/code-review-report-template.md` como fuente de verdad de la estructura del output.

#### 5b. Completar y guardar

Completar el template con:
- Frontmatter: `story_id`, `$VERDICT`, fecha actual, `$MAX_SEVERITY`
- Sección `## Veredicto`: primera sección tras el título. La línea `` **Veredicto:** `{{VERDICT}}` — {{VERDICT_REASON}} `` usa estos motivos:
  - `APPROVED`: `Sin hallazgos bloqueantes (severidad máxima: <LOW | ninguna>).`
  - `NEEDS-CHANGES`: `<N> hallazgo(s) bloqueante(s) (severidad máxima: <HIGH | MEDIUM>).` `<N>` cuenta los hallazgos bloqueantes de 4c: los de `$FINDINGS` con estado `bloqueante` (un fusionado, una vez; nunca PREEXISTENTE ni `no verificado`) y los DoD.
  - `BLOCKED`: `Revisión incompleta: <nombres de los revisores sin informe válido>.`
  - `{{DECISION_RATIONALE}}` explica el resultado en una o dos frases, incluido el revisor bloqueado y la precedencia de `NEEDS-CHANGES` cuando corresponda. Si `$PREEXISTING` no está vacío, añade: `<N> hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto.` Si `$UNVERIFIED_COUNT > 0`, añade: `<N> hallazgo(s) HIGH/MEDIUM no verificado(s): no cuentan para el veredicto (falta Archivo:Línea o escenario de fallo).` Si `$MERGED_COUNT > 0`, añade: `<M> hallazgo(s) reportado(s) por más de un revisor se fusionaron.`
- Sección Resumen: título de la historia, revisores (los cuatro), severidad máxima
  - `{{TESTCASES_STATUS}}`: `✓ analizado (<N> casos — UT:<N>/CT:<N>/IT:<N>/API:<N>/E2E:<N>/EV:<N>)` si `$TESTCASES_AVAILABLE = true`; o `⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica` si `$TESTCASES_AVAILABLE = false`
  - `{{REVIEW_STATUS}}`: una base más los sufijos que apliquen, separados por ` · `:
    - Base: `✓ REVIEW.md` si `$REVIEW_PATH` no está vacío; `⏭️ no encontrado — revisión sin guía de revisión (criterios genéricos de los revisores)` si está vacío
    - Si `$REVIEW_EXCLUDED` no está vacío: `<N> hallazgo(s) excluido(s) por «No reportar»: <Archivo:Línea (revisor)>, …`
    - Si `$RULES_CHANGED` no está vacío: `⚠️ la historia modifica las reglas con las que se la revisa: <archivos de $RULES_CHANGED>`
    - Si `$RULES_CHANGE_CHECK = unverifiable`: `⚠️ no se pudo comprobar si la historia modifica REVIEW.md o el DoD`
  - `{{PREEXISTING_STATUS}}` (fila `Hallazgos preexistentes`), según el Paso 4a.2:
    - `applied` y `$PREEXISTING` vacío: `✓ clasificación aplicada (base: <$PREEXISTING_BASE>) — sin hallazgos PREEXISTENTE`
    - `applied` y `$PREEXISTING` con N: `🟣 <N> hallazgo(s) PREEXISTENTE (base: <$PREEXISTING_BASE>): <Archivo:Línea (revisor, severidad)>, … — no cuentan para max-severity ni para fix-directives.md`
    - `unavailable`: `⚠️ clasificación PREEXISTENTE no aplicada: <$PREEXISTING_REASON> — los hallazgos conservan su severidad`
  - `{{LOW_NOISE_STATUS}}` (fila `Control de LOW`), según el Paso 4a.5: la parte del tope y la del arrastre separadas por ` · `:
    - Tope (siempre): `tope <$LOW_CAP> LOW por revisor (<$LOW_CAP_SOURCE>)`, seguido de `: <K> omitidos (<Revisor> <k>, …)` si se omitió alguno por tope
    - Arrastre `none`: `sin ronda anterior registrada`
    - Arrastre `applied`: `<M> LOW arrastrados de la ronda anterior omitidos (líneas sin cambios)`
    - Arrastre `unavailable`: `⚠️ arrastre no comprobado: <$CARRYOVER_REASON> — no se omiten LOW por arrastre; se aplica el tope`
- Sección Hallazgos por dimensión: insertar en `{{TECH_LEAD_FINDINGS}}`, `{{PRODUCT_OWNER_FINDINGS}}`, `{{INTEGRATION_FINDINGS}}` y `{{SECURITY_FINDINGS}}` **solo** las filas consolidadas de `$FINDINGS` de su dimensión (Pasos 4a.3 y 4a.4), con las columnas de la tabla de `## Hallazgos` del informe parcial, sin las filas excluidas en el Paso 4a.1 (quedan listadas en `{{REVIEW_STATUS}}`); nunca copiar su frontmatter ni `## Veredicto`.
  - **Prefijo de estado** al inicio de `Descripción`: `**[bloqueante]** ` para un bloqueante; `**[no verificado — falta Archivo:Línea]** `, `**[no verificado — falta escenario de fallo]** ` o `**[no verificado — falta Archivo:Línea y escenario de fallo]** ` para un `no verificado`, que conserva su severidad en `Severidad`. Los `LOW` y los PREEXISTENTE no llevan prefijo de estado.
  - **Fusionado:** una sola fila, en la dimensión de su representante, con `Reportado por: …` al final de `Descripción`; su fila se quita de las tablas de los demás miembros. Si una tabla queda sin filas, lleva la fila de vacío del agente con el texto `Sin hallazgos propios: <N> fusionado(s) en <dimensión del representante>`. En la fila de cada hallazgo de `$PREEXISTING`, reescribir la celda `Severidad` como `🟣 PREEXISTENTE (<severidad original>)` (p. ej. `🟣 PREEXISTENTE (MEDIUM)`): el hallazgo sigue en la dimensión que lo reportó. Para un revisor bloqueado, indicar `⚠️ Informe no disponible o frontmatter inválido: <revisor>` en su dimensión.
  - **LOW omitidos (Paso 4a.5):** la tabla de cada revisor se inserta **sin** sus filas `omitido-por-tope` ni `omitido-por-arrastre`. Si omitió alguna, añadir tras la tabla la línea `ℹ️ <K> LOW omitidos por el tope (tope <$LOW_CAP>, <$LOW_CAP_SOURCE>) · <M> LOW arrastrados de la ronda anterior (líneas sin cambios), omitidos.`, sin la parte cuyo recuento es 0. Si todas las filas de una tabla quedan omitidas, la tabla conserva la fila `| — | — | Sin hallazgos visibles (ver nota) | — |`. Los `LOW` omitidos no se listan en ninguna otra parte del informe.
- Sección `### Seguridad (Security-Reviewer)` — `{{SECURITY_FINDINGS}}`: las filas consolidadas de `$FINDINGS` de la dimensión `security` (Pasos 4a.3 y 4a.4), con las mismas reglas que los demás placeholders de la sección Hallazgos por dimensión (prefijo de estado, fusionados, filas excluidas en el Paso 4a.1 y PREEXISTENTE), precedidas por una línea `**Fuentes de checklist:** <checklist-sources> (<rules-evaluated> reglas evaluadas)` con los valores leídos en el Paso 4a
- Sección `### Cobertura de Casos de Prueba (testcases.md)` — `{{TESTCASES_COVERAGE_SECTION}}`:
  - **Si `$TESTCASES_AVAILABLE = false`:** `⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.`
  - **Si `$TESTCASES_AVAILABLE = true`:** mostrar las filas consolidadas de `$FINDINGS` que provienen de la sección "Hallazgos — Cobertura en testcases.md" del `product-owner-report.md` y de la sección "Hallazgos — Trazabilidad de diseño en testcases.md" del `integration-report.md`, con sus columnas y el mismo prefijo de estado
  - Si alguno de esos informes está en `$REVIEWERS_BLOCKED`, indicar que su cobertura no pudo evaluarse; no atribuirle cobertura completa.
- Sección `### Nota de Tamaño de Cambio` — `{{CHANGE_SIZE_NOTE}}`: contenido de `$CHANGE_SIZE_NOTE` calculado en el Paso 4c.2; si está vacío, dejar la sección sin contenido visible (no mostrar el placeholder literal)
- Sección "Cumplimiento DoD — Fase CODE-REVIEW":
  - **Si `$DOD_CODE_REVIEW_CRITERIA` estaba vacío:** mostrar `⚠️ DoD CODE-REVIEW no encontrado — se omitió la validación. Verifica que existe el DoD de la etapa code-review (ver `## DoD aplicable`).`
  - **Si hay criterios evaluados:** completar tabla `| # | Criterio | Estado | Severidad | Evidencia |` con los resultados de `$DOD_CODE_REVIEW_RESULT` y línea de resumen `**Resumen:** N/Total criterios ✓`. Un criterio cubierto lleva en `Evidencia` `Cubierto por <Revisor>: <Archivo:Línea>[, …]` o `Revisor sin informe válido`, y uno propio o no conocido sin fila por la regla de entrada única, `Ya reportado por <Revisor>: <Archivo:Línea>` (Paso 4c.1): la tabla DoD cita esos defectos, no los repite como hallazgos

Guardar en `$STORY_DIR/code-review-report.md`.

Mostrar:
```
📄 Reporte generado: <ruta>/code-review-report.md (verdict: <VERDICT>)
```

#### 5c. Registrar los LOW de esta ronda

Tras guardar `code-review-report.md`, con cualquier veredicto (`APPROVED`, `NEEDS-CHANGES` o `BLOCKED`), escribir en `.tmp/story-code-review/{story_id}/low-lows.json` un arreglo JSON de `{ reviewer, location, description }` con las filas `LOW` `visible` y las `omitido-por-arrastre` de esta ronda; estas últimas con la ubicación `current` que dio `compare` en el Paso 4a.5. Las `omitido-por-tope` **no** se registran: el informe no las mostró, así que no cuentan como ya vistas y pueden aparecer en la ronda siguiente. Ejecutar:

```
node <CLI_ROOT>/skills/story-code-review/scripts/low-ledger.js record --repo-root <REPO_ROOT> --lows .tmp/story-code-review/{story_id}/low-lows.json --out <$STORY_DIR>/code-review-lows.json
```

El motor calcula la huella de cada ubicación y reemplaza `code-review-lows.json` completo; las ubicaciones sin `Archivo:Línea` válido, de archivos inexistentes o fuera del archivo las devuelve en `skipped` y no se registran (no se omitirán por arrastre en la próxima ronda). Solo el motor escribe el registro: nunca copiar huellas a mano. El registro se conserva con la historia (no se borra al aprobar).

En el caso legado (informe anterior sin registro), esta ronda crea el primer registro: sus huellas son las del código actual y solo sirven para comparar en la próxima revisión, nunca como prueba retroactiva de que una línea anterior siguió igual.

Si el motor o `node` no se encuentran, o el exit no es `0`, emitir `⚠️ No se pudo escribir code-review-lows.json — la próxima ronda mostrará de nuevo estos LOW` y continuar: el informe y el veredicto ya están escritos y no cambian.

---

### Paso 6 — Actualizar frontmatter de `story.md`

**Solo si `$VERDICT = APPROVED`:**

Actualizar el frontmatter de `story.md`:
- `status: CODE-REVIEW`
- `substatus: DONE`

Mostrar:
```
📋 Estado story.md: CODE-REVIEW/DONE ✓
```

**Si `$VERDICT = NEEDS-CHANGES`:** el frontmatter ya fue actualizado a `IMPLEMENT/TODO` en el Paso 4g. No ejecutar este paso.

**Si `$VERDICT = BLOCKED`:** actualizar el frontmatter a `IMPLEMENT/DONE` (volver al estado desde el que se inicia una revisión, también si esta ejecución era una reanudación). No crear `fix-directives.md` ni eliminar uno preexistente. Mostrar `📋 Estado story.md: IMPLEMENT/DONE — revisión bloqueada; vuelve a ejecutar /story-code-review <story_id> cuando se despeje el bloqueo`.

---

### Paso 7 — Mostrar resumen final

```
─────────────────────────────────────────────────────────────────────
 Code Review: <story_id> — <story_title>
─────────────────────────────────────────────────────────────────────
 Dimensión                  │ Severidad │ Hallazgos
─────────────────────────────────────────────────────────────────────
 Calidad de Código          │ <sev>     │ <N> hallazgos
 Cobertura de Requisitos    │ <sev>     │ <N> escenarios verificados
 Integración y Arquitectura │ <sev>     │ <N> hallazgos
 🔒 Seguridad               │ <sev>     │ <N> hallazgos (<N> reglas evaluadas)
 Cobertura testcases.md     │ <sev>/—   │ <N> casos analizados / ⏭️ omitido
 📦 Tamaño de cambio        │ <N> archivos │ <nota>                     (solo si $CHANGE_SIZE_NOTE no está vacío)
─────────────────────────────────────────────────────────────────────
 Severidad máxima: <max_severity>
 LOW omitidos:     <K> por tope · <M> arrastrados | <K> por tope · ⚠️ arrastre no comprobado — <$CARRYOVER_REASON>
 Preexistentes:    <N> (no cuentan) | ⚠️ no aplicado — <$PREEXISTING_REASON>
 Veredicto:       APPROVED
─────────────────────────────────────────────────────────────────────

📄 Reporte: <ruta>/code-review-report.md
📋 Estado:  <story_id> → <nuevo_estado>
📋 DoD CODE-REVIEW: {N}/{Total} criterios ✓          (si DoD fue evaluado)
📋 DoD CODE-REVIEW: ⚠️ no evaluado (sección no encontrada)  (si DoD no disponible)

✅ Revisión aprobada — historia lista para verificación final
```

O si hay hallazgos criticos:

```
─────────────────────────────────────────────────────────────────────
 Code Review: <story_id> — <story_title>
─────────────────────────────────────────────────────────────────────
 Dimensión                  │ Severidad │ Hallazgos
─────────────────────────────────────────────────────────────────────
 Calidad de Código          │ <sev>     │ <N> hallazgos
 Cobertura de Requisitos    │ <sev>     │ <N> hallazgos
 Integración y Arquitectura │ <sev>     │ <N> hallazgos
 🔒 Seguridad               │ <sev>     │ <N> hallazgos (<N> reglas evaluadas)
 Cobertura testcases.md     │ <sev>/—   │ <N> casos analizados / ⏭️ omitido
 DoD CODE-REVIEW            │ <sev>     │ <N> criterios no cumplidos
 📦 Tamaño de cambio        │ <N> archivos │ <nota>                     (solo si $CHANGE_SIZE_NOTE no está vacío)
─────────────────────────────────────────────────────────────────────
 Severidad máxima: <max_severity>
 LOW omitidos:     <K> por tope · <M> arrastrados | <K> por tope · ⚠️ arrastre no comprobado — <$CARRYOVER_REASON>
 Preexistentes:    <N> (no cuentan) | ⚠️ no aplicado — <$PREEXISTING_REASON>
 Veredicto:       NEEDS-CHANGES
─────────────────────────────────────────────────────────────────────

📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)
📄 Reporte:        <ruta>/code-review-report.md
📋 Estado:         <story_id> → IMPLEMENT/TODO
📋 DoD CODE-REVIEW: {N}/{Total} criterios ✓ | {N_error} criterios ❌

⚠️  Revisión completada con hallazgos críticos

<N> hallazgo(s) de severidad HIGH o MEDIUM requieren corrección.
Consulta fix-directives.md para las instrucciones de corrección.
🔁 Ronda de corrección: <N>
→ Ejecuta /story-implement {story_id}
   Alternativa (tasks.md presente): /story-implement-tasks {story_id}      (solo si $TASKS_EXISTS = true)
```

La línea de alternativa se omite por completo cuando `$TASKS_EXISTS = false`: no se menciona `/story-implement-tasks` para historias sin `tasks.md`. Al aprobar tras las correcciones, `/story-code-review` elimina `fix-directives.md` (Paso 4h).

Si `$VERDICT = BLOCKED`, mostrar `Veredicto: BLOCKED`, nombrar los revisores de `$REVIEWERS_BLOCKED`, indicar `story.md → IMPLEMENT/DONE` y sugerir `/story-code-review <story_id>` una vez despejado el bloqueo. No mostrar instrucciones de corrección.

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Entorno inválido (preflight) | `✗ Entorno inválido` | Detener inmediatamente. No generar archivos |
| Historia no encontrada | `❌ No se encontró la historia {story_id} en changes/` | Detener. Sugerir `/epic-generate-stories` |
| Ruta explícita fuera de changes/ | `❌ La ruta {story_path} no es una historia de changes/ (se esperaba changes/STORY-NNN-<slug>/)` | Detener sin escribir ningún archivo |
| `story.md` y/o `design.md` ausentes | `❌ Artefactos requeridos no encontrados en: <$STORY_DIR>/` (un único mensaje con la lista de faltantes) | Detener sin modificar ningún archivo |
| `story.md` no está en `IMPLEMENT/DONE` ni `CODE-REVIEW/IN-PROGRESS` (incluida una historia ya devuelta a `IMPLEMENT/TODO` con `fix-directives.md`) | `❌ La historia <story_id> no está en un estado válido para revisar.` | Detener sin modificar ningún archivo; no recalcular `round` ni eliminar `fix-directives.md` |
| `implement-report.md` o `testcases.md` ausentes | — (se registran como `⏭️` en el informe) | Continuar sin ese contexto |
| DoD de la etapa code-review ausente | `⚠️ DoD de la etapa code-review no encontrado …` | Advertir y continuar sin validación DoD |
| `REVIEW.md` ausente en la raíz (Paso 2d.1) | `⚠️ REVIEW.md no encontrado en la raíz del repositorio — revisión sin guía de revisión …` | Advertir y continuar con los criterios genéricos de los revisores; nunca `BLOCKED` ni `NEEDS-CHANGES` por ello |
| La historia modifica `REVIEW.md` o el DoD CODE-REVIEW (Paso 2d.2) | `⚠️ La historia modifica las reglas con las que se la revisa: …` | Advertir en consola y en `{{REVIEW_STATUS}}`; rige el working tree; no cambia `$VERDICT` ni `$MAX_SEVERITY` |
| `$IMPL_FILES` vacío al detectar cambios en las reglas (Paso 2d.2) | `⚠️ No se pudo comprobar si la historia modifica REVIEW.md o el DoD CODE-REVIEW …` | Anotar en consola y en `{{REVIEW_STATUS}}` y continuar |
| Líneas tocadas no determinables: git ausente, no es repositorio, HEAD separado, sin rama principal, en la rama principal o sin ancestro común (Paso 4a.2) | `⚠️ clasificación PREEXISTENTE no aplicada: <motivo>` | Continuar sin clasificar; los hallazgos conservan su severidad. Anotar el motivo en `{{PREEXISTING_STATUS}}` |
| Motor `touched-lines.js` o `node` no encontrados, o salida ilegible (Paso 4a.2) | `⚠️ clasificación PREEXISTENTE no aplicada: no se encontró el motor touched-lines.js o node` | Continuar sin clasificar; los hallazgos conservan su severidad. Reinstalar el paquete corrige una copia instalada sin el motor |
| Informe anterior sin `code-review-lows.json` (informe legado, Paso 4a.5) | `⚠️ arrastre no comprobado: no existe code-review-lows.json de la revisión anterior — no se omiten LOW por arrastre; se aplica el tope` | Mostrar los `LOW` sujetos al tope, sin comparación retroactiva; el Paso 5c crea el registro para la próxima ronda |
| `code-review-lows.json` ilegible o de una versión desconocida (Paso 4a.5) | `⚠️ arrastre no comprobado: code-review-lows.json ilegible o de una versión desconocida — …` | Ningún `LOW` se omite por arrastre; el Paso 5c lo reemplaza por uno válido |
| Motor `low-ledger.js` o `node` no encontrados, exit distinto de `0` o salida incompleta (Paso 4a.5) | `⚠️ arrastre no comprobado: no se encontró el motor low-ledger.js o node — …` | Ningún `LOW` se omite por arrastre; el tope se sigue aplicando. Reinstalar el paquete corrige una copia instalada sin el motor |
| `record` falla o el motor no está (Paso 5c) | `⚠️ No se pudo escribir code-review-lows.json — la próxima ronda mostrará de nuevo estos LOW` | Continuar: el informe y el veredicto no cambian |
| «Tope de Minor» de `REVIEW.md` ausente o ilegible (Paso 4a.5) | — (`tope 5 LOW por revisor (por defecto (REVIEW.md sin tope declarado))` en `Control de LOW`) | Usar el tope por defecto de 5 y continuar |
| Revisor que falla o devuelve el control sin informe con `--sequential` (p. ej. contexto del modelo excedido, Paso 3c) | — (`⚠️ sin informe` en su línea de progreso) | Continuar con el siguiente revisor sin reintentar; el Paso 4a lo trata como revisor sin informe válido |
| Informe de revisor ausente o con frontmatter inválido, sin otros hallazgos bloqueantes | `Veredicto: BLOCKED` con el nombre del revisor | Generar reporte y restaurar `IMPLEMENT/DONE`; no generar `fix-directives.md` |
| Hallazgo `HIGH`/`MEDIUM` sin `Archivo:Línea` válido o sin escenario de fallo (Paso 4a.3) | — (prefijo `**[no verificado — <motivo>]**` en el informe) | Marcarlo `no verificado`: figura en el informe con su severidad original, pero no cuenta para `max-severity`, el veredicto ni `fix-directives.md`; se cuenta en `{{DECISION_RATIONALE}}` |
| Duda sobre si dos hallazgos piden la misma corrección (Paso 4a.4) | — | No fusionarlos: quedan como hallazgos separados |
| Revisor que cubre un criterio DoD sin informe válido o no lanzado con `--single-agent` (Paso 4c.1) | — (`⚠️ Revisor sin informe válido` en la tabla DoD) | Marcar el criterio `⚠️`, sin fila `DoD-CODE-REVIEW`; el criterio no cambia `$MAX_SEVERITY` ni `$VERDICT` |
| Fila bloqueante sin ruta al construir la lista blanca (Paso 4e, degradación) | — (se anota `[archivo no especificado]`) | Excluirla de la lista blanca y continuar |
| `round` de `fix-directives.md` ausente o ilegible y `implement-report.md` sin encabezado de ronda válido (Paso 4f.1) | — (sin error ni advertencia: archivos legados) | La fuente sin valor válido no cuenta; sin ninguna, `$PREV_ROUND = 0` y la cuenta de rondas empieza en 1 |
| Plantilla central ausente (Paso 4f.2) | `⚠️ Usando template seed del skill. Copia assets/fix-directives-template.md a docs/templates/ para personalizarlo.` | Instanciar la semilla de `assets/` y continuar |
| Plantilla central y semilla ausentes (Paso 4f.2) | `❌ Template fix-directives-template.md no encontrado` | Escribir el reporte y el estado de `story.md`, pero no `fix-directives.md` |

---

## Salida

| Artefacto | Condición |
|-----------|-----------|
| `changes/<STORY-NNN>-<slug>/code-review-report.md` | Siempre |
| `changes/<STORY-NNN>-<slug>/fix-directives.md` | Solo si `NEEDS-CHANGES`, desde la plantilla común con `based-on: code-review-report.md`; incluye `round`, que escriben con la misma regla los dos gates (`story-code-review`, `story-verify`, ADR-0025); es la señal de rework que consumen `story-implement` y `story-implement-tasks`. Solo este skill lo elimina, en `APPROVED` |
| `changes/<STORY-NNN>-<slug>/code-review-lows.json` | Se intenta escribir en cada ronda con el motor `low-ledger.js` (Paso 5c), con cualquier veredicto; se conserva cuando tiene éxito y se archiva con la historia. Es JSON sin frontmatter: lo escribe solo el motor |
| `.tmp/story-code-review/{story_id}/low-locations.json` y `low-lows.json` | Temporal (entrada de los Pasos 4a.5 y 5c) |
| `.tmp/story-code-review/{story_id}/tech-lead-report.md` | Temporal (intermedio) |
| `.tmp/story-code-review/{story_id}/product-owner-report.md` | Temporal (intermedio) |
| `.tmp/story-code-review/{story_id}/integration-report.md` | Temporal (intermedio) |
| `.tmp/story-code-review/{story_id}/security-report.md` | Temporal (intermedio) |

Estado final de `story.md`:
- `CODE-REVIEW/DONE` si la revisión es aprobada
- `IMPLEMENT/TODO` si hay hallazgos criticos (severidad HIGH o MEDIUM)
- `IMPLEMENT/DONE` si la revisión queda `BLOCKED` por un informe ausente o inválido, sin hallazgos bloqueantes

