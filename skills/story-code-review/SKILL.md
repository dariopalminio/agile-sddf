---
name: story-code-review
description: >-
  Genera code-review-report.md con el veredicto de cuatro revisores (código, requisitos, integración, seguridad),
  en paralelo o en secuencia con --sequential. Usar tras story-implement como quality gate antes de Done.
  Invocar para "code review", "revisar código", "story-code-review", "quality gate post-implement" o "validar implementación".
---

# Skill: /story-code-review

## Objetivo

Quality gate entre la implementación (`/story-implement` o `/story-implement-tasks`) y Done.
Lanza cuatro revisores (en paralelo o, con `--sequential`, uno tras otro), consolida sus informes como árbitro y escribe `code-review-report.md` con el veredicto `APPROVED`, `NEEDS-CHANGES` o `BLOCKED`.
Con `NEEDS-CHANGES` escribe `fix-directives.md` y devuelve la historia a `IMPLEMENT/TODO`; nunca corrige el código ni invoca al ejecutor de correcciones.

## Parámetros

- `{story_id}` — identificador de la historia (ej. `STORY-064`)
- `{story_path}` — ruta explícita al directorio de la historia (opcional)
- `--single-agent` — modo agente único para historias ≤3 archivos modificados (lanza solo el Tech-Lead-Reviewer)
- `--sequential` — lanza los cuatro revisores uno tras otro (Paso 3c), para runtimes con contexto limitado o un LLM local que reparte su caché entre peticiones concurrentes (p. ej. llama-server con `--ctx-size 131072`); no cambia el bloque de contexto, los informes, el árbitro ni el veredicto; con `--single-agent` no tiene efecto

| Artefacto en `$STORY_DIR` | Uso |
|---|---|
| `story.md` | Requerido: ACs y escenarios Gherkin |
| `design.md` | Requerido: arquitectura esperada |
| `implement-report.md` | Opcional: 2c, 4f.1 |
| `testcases.md` | Opcional: 2e, 5b |
| `tasks.md` | Opcional, nunca se escribe: 4c.1, 4g |
| `constitution.md` y DoD de la etapa `code-review` | Opcionales: 2d |
| `REVIEW.md` (raíz del repositorio) | Opcional: 2d.1 |
| `code-review-lows.json` e informe anterior | Opcionales: 4a.5 |
| `fix-directives-template.md` | Solo con `NEEDS-CHANGES`: 4f.2 |

## Precondiciones

- `story.md` en `IMPLEMENT/DONE` (inicio) o `CODE-REVIEW/IN-PROGRESS` (reanudación).
- `story.md` y `design.md` presentes en `$STORY_DIR`; el resto es opcional.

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

## Reglas

| Evento | status | substatus |
|--------|--------|-----------|
| Precondición de inicio | `IMPLEMENT` | `DONE` |
| Precondición de reanudación | `CODE-REVIEW` | `IN-PROGRESS` |
| Al iniciar la revisión (Paso 1) | `CODE-REVIEW` | `IN-PROGRESS` |
| Finalización aprobada (Paso 6) | `CODE-REVIEW` | `DONE` |
| Finalización con bloqueantes (Paso 4g) | `IMPLEMENT` | `TODO` |
| Finalización `BLOCKED` (Paso 6) | `IMPLEMENT` | `DONE` |

- Cualquier otro estado de entrada detiene la ejecución sin escrituras.
- La ejecución es idempotente: `.tmp/story-code-review/{story_id}/` se limpia al inicio de cada ejecución.
- No modificar el código fuente ni generar código; no escribir en `tasks.md`; ningún ejecutor de correcciones se invoca automáticamente.
- Modo manual: muestra el progreso de cada revisor; invocado por un orquestador, reporta al final.
- Motores en `scripts/` (Node ≥ 18, sin dependencias): `touched-lines.js` (4a.2, el único uso de git) y `low-ledger.js` (4a.5 y 5c, sin git). Sin ellos o sin `node`, cada paso degrada como indica y la revisión continúa.
- `REPO_ROOT` y `CLI_ROOT` se resuelven por separado (Paso 0).
- Los `.md` generados se guardan en UTF-8 sin BOM.

**Redacción de `code-review-report.md`** (Paso 5b):

1. Presupuesto ≤ 100 líneas. Si el borrador lo supera, acortar `{{DECISION_RATIONALE}}` y las recomendaciones; nunca omitir una fila `HIGH`/`MEDIUM`, `LOW` visible, PREEXISTENTE ni DoD `❌`/`⚠️`.
2. Remitir por `Archivo:Línea`, `AC-n`, `TC-NN` y `#n`; no copiar código ni texto de `story.md`, `design.md`, `testcases.md` o los informes parciales más allá de la primera frase de cada hallazgo.
3. Detallar solo hallazgos y criterios DoD no cumplidos; lo que pasa, en el conteo de su sección.
4. No copiar al reporte los comentarios de la plantilla ni añadir secciones fuera de ella.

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

Comprobar a la vez `story.md` y `design.md`. Si falta alguno, emitir **un único** mensaje con todos los faltantes y detener la ejecución **sin modificar ningún archivo**:

```
❌ Artefactos requeridos no encontrados en: <$STORY_DIR>/

   Faltantes:
   · <archivo-1>
   · <archivo-2>

Completa los artefactos faltantes y vuelve a ejecutar /story-code-review <story_id>.
```

Registrar `$IMPL_REPORT_AVAILABLE` y `$TESTCASES_AVAILABLE`: `true` si existe `implement-report.md` o `testcases.md`, respectivamente; si no, `false`.

#### 1d. Verificar precondición de estado

Admitir solo dos combinaciones del frontmatter de `story.md`:

- `IMPLEMENT/DONE`: `$REVIEW_ENTRY = start`.
- `CODE-REVIEW/IN-PROGRESS`: `$REVIEW_ENTRY = resume`; repetir la revisión completa desde el Paso 2, porque los informes parciales existentes no prueban que el código y el contexto sigan iguales.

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

Tras 1c y 1d sin error: con `$REVIEW_ENTRY = start`, escribir `status: CODE-REVIEW` y `substatus: IN-PROGRESS` en `story.md`; con `resume`, no reescribir el frontmatter.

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

Registrar `story_id`, `story_title`, los criterios AC-1 … AC-N y sus escenarios Gherkin.

#### 2b. Leer design.md

Registrar los componentes afectados con sus rutas y las interfaces con su contrato.

#### 2c. Leer implement-report.md (si disponible)

Con `$IMPL_REPORT_AVAILABLE = true`, registrar como `$IMPL_FILES` los archivos generados por tarea (tests y producción); si no, `$IMPL_FILES = []`, sin error.

#### 2d. Localizar políticas del proyecto y extraer criterios DoD CODE-REVIEW

- `$CONSTITUTION_PATH`: `docs/constitution.md`; si no existe y existe la ruta heredada `docs/policies/constitution.md`, usarla y emitir `⚠️ policies/constitution.md está deprecado — muévelo a la raíz de docs/ (constitution.md)`.
- `$DOD_PATH`: el DoD de la etapa `code-review`, resuelto según `## DoD aplicable`.

**Si `$DOD_PATH` está vacío o el archivo no existe:**
```
⚠️ DoD de la etapa code-review no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic
   Se omitirá la validación DoD CODE-REVIEW
```
Registrar `$DOD_CODE_REVIEW_CRITERIA = []` y continuar.

**Si existe:** sus líneas `- [ ] <texto>` y `- [x] <texto>`, con su número de línea, son `$DOD_CODE_REVIEW_CRITERIA`; registrar su `enforcement` (`error` bloquea la aprobación; `warn` solo informa). Un criterio `Se cumple [[dod-story-implement]]` se evalúa contra el DoD de la etapa `implement`, resuelto con la misma precedencia.

#### 2d.1. Localizar la guía de revisión (REVIEW.md)

`$REVIEW_PATH = REVIEW.md` si `<REPO_ROOT>/REVIEW.md` existe en el working tree (ADR-0021, «Fuente de lectura»): solo la raíz, sin rama base ni git. Vacío o sin secciones cuenta como presente.

Si no existe, `$REVIEW_PATH` = cadena vacía; advertir y continuar con los criterios genéricos de los revisores (nunca `BLOCKED` ni `NEEDS-CHANGES` por ello):
```
⚠️ REVIEW.md no encontrado en la raíz del repositorio — revisión sin guía de revisión, con los criterios genéricos de los revisores. Para calibrarla, crea REVIEW.md desde docs/templates/REVIEW-template.md.
```

Precedencia (ADR-0021): `$CONSTITUTION_PATH` > `$DOD_PATH` > `REVIEW.md` > criterios genéricos de los revisores. `REVIEW.md` cambia qué se reporta y con qué severidad, nunca el formato de `code-review-report.md`.

#### 2d.2. Detectar si la historia modifica las reglas de revisión

Sin git, con `$IMPL_FILES`:

- `$RULES_CHANGE_CHECK = unverifiable` si `$IMPL_FILES` está vacío; `checked` en otro caso.
- `$RULES_CHANGED` = los de [`REVIEW.md`, `$DOD_PATH`], en ese orden, que figuran en `$IMPL_FILES`, con rutas normalizadas (relativas a `$REPO_ROOT`, `/`, sin `./`). `REVIEW.md` se compara aunque no exista: borrarlo también modifica las reglas.

Si `$RULES_CHANGED` no está vacío, emitir:
```
⚠️ La historia modifica las reglas con las que se la revisa: <lista de $RULES_CHANGED>. Rige la versión del working tree, que incluye el cambio; revísalo antes de confirmar la entrega en /story-delivery.
```

Si `$RULES_CHANGE_CHECK = unverifiable`, emitir:
```
⚠️ No se pudo comprobar si la historia modifica REVIEW.md o el DoD CODE-REVIEW (implement-report.md sin archivos).
```

Ninguna cambia `$VERDICT` ni `$MAX_SEVERITY` (lo decide el humano en `/story-delivery`, ADR-0025); ambas van a `{{REVIEW_STATUS}}`.

#### 2e. Leer testcases.md (si disponible)

Con `$TESTCASES_AVAILABLE = true`, contar los casos por tipo (UT/CT/IT/API/E2E/EV) para `{{TESTCASES_STATUS}}` y el resumen; la cobertura la evalúan los revisores.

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

Eliminar `.tmp/story-code-review/{story_id}/` si existe y recrearlo vacío, al iniciar y al reanudar.
Lanzar de nuevo los cuatro revisores; nunca reutilizar informes de una ejecución anterior, aunque parezcan válidos.

#### 3b. Lanzar los cuatro agentes

Mecanismo (ADR-0002): por agente, un subagente `general-purpose` con el contenido de `agents/<nombre>.agent.md` más el bloque de contexto; escribe en el `output:` de su frontmatter y devuelve el control.

Bloque de contexto, según `$LAUNCH_MODE` (Paso 3c); en `--single-agent`, el Tech-Lead-Reviewer recibe el mismo:
- `$STORY_ID`: el `id` del frontmatter de `story.md` (ej. `STORY-177`); es el `{story_id}` de las rutas de salida
- `$STORY_DIR`: directorio de la historia
- `$REPO_PATH`: `$REPO_ROOT`
- `$CONSTITUTION_PATH`, `$DOD_PATH`: rutas de 2d
- `$IMPL_REPORT_AVAILABLE`, `$TESTCASES_AVAILABLE`: flags de 1c
- `$IMPL_FILES`: archivos implementados (Paso 2c; puede estar vacía)
- `$REVIEW_PATH`: ruta a `REVIEW.md` (Paso 2d.1) o cadena vacía

| Agente | Archivo | Salida |
|---|---|---|
| Tech-Lead-Reviewer: calidad, legibilidad, duplicación y seguridad del código | `agents/tech-lead-reviewer.agent.md` | `.tmp/story-code-review/{story_id}/tech-lead-report.md` |
| Product-Owner-Reviewer: cada escenario Gherkin tiene correspondencia en el código | `agents/product-owner-reviewer.agent.md` | `.tmp/story-code-review/{story_id}/product-owner-report.md` |
| Integration-Reviewer: los componentes respetan la arquitectura de design.md | `agents/integration-reviewer.agent.md` | `.tmp/story-code-review/{story_id}/integration-report.md` |
| Security-Reviewer: los archivos de la historia contra sus fuentes de reglas | `agents/security-reviewer.agent.md` | `.tmp/story-code-review/{story_id}/security-report.md` |

Fuentes del Security-Reviewer, en orden: los checklists de seguridad del proyecto (el glob `docs/guardrails/gr-*security*.md` bajo la raíz, más los enlazados desde la constitución o el DoD que existan, deduplicados por ruta); el checklist de un skill de seguridad instalado, que **lee** sin invocarlo; y su baseline embebido.

Los subagentes no heredan este SKILL.md: cada agente lleva su propio «Estándar de aprobación» y, equivalentes, las secciones «Guía de revisión (REVIEW.md)» y `## Evidencia de hallazgos bloqueantes`; el árbitro comprueba esa evidencia en el Paso 4a.3.

#### 3c. Modo de lanzamiento

El modo solo decide cuándo se lanza cada revisor; el resto no cambia.

**`$LAUNCH_MODE = parallel` (por defecto):** lanzar simultáneamente los cuatro subagentes y esperar a que finalicen. Mostrar progreso:
```
⚙️  Agentes lanzados en paralelo...
   🔍 Tech-Lead-Reviewer     → analizando calidad de código
   📋 Product-Owner-Reviewer → verificando cobertura de requisitos
   🏗️  Integration-Reviewer   → validando integración con design.md
    🔒 Security-Reviewer      → auditando seguridad de los archivos de la historia
    📁 Informes parciales     → .tmp/story-code-review/{story_id}/
```

**`$LAUNCH_MODE = sequential` (`--sequential`):** lanzar los cuatro subagentes uno tras otro, en el orden fijo Tech-Lead-Reviewer → Product-Owner-Reviewer → Integration-Reviewer → Security-Reviewer (el mismo del desempate del Paso 4a.4):

1. **Una sola delegación por mensaje:** lanzar el revisor N, esperar a que devuelva el control y solo entonces lanzar el N+1. Nunca dos delegaciones en el mismo mensaje.
2. **Cada revisor se lanza una sola vez por ejecución**, haya escrito o no su informe.
3. **Si un revisor falla o devuelve el control sin escribir su informe** (p. ej. el servidor del modelo responde `Context size has been exceeded`): no reintentar; continuar con el siguiente. El Paso 4a lo registra como revisor sin informe válido (`$REVIEWERS_BLOCKED`).
4. **Entre lanzamientos, solo comprobar si existe el archivo de salida** del revisor que terminó. No leer los informes parciales: los lee el árbitro (4a) y la sesión principal no acumula su contenido.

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

Leer los cuatro `<rol>-report.md` de `.tmp/story-code-review/{story_id}/`.

- Un informe ausente o con frontmatter inválido añade su revisor a `$REVIEWERS_BLOCKED` y no aporta severidad ni hallazgos; no inferir severidad de él. Los informes válidos conservan sus hallazgos.
- Frontmatter válido: delimitadores `---`, YAML legible, `status` conforme al contrato local del revisor y `max-severity` en `HIGH`, `MEDIUM`, `LOW`, `ninguna`; el de seguridad requiere además `checklist-sources` y `rules-evaluated`.
- Del `security-report.md` válido, registrar `checklist-sources` y `rules-evaluated` para el reporte; si está bloqueado, `no disponible` y `0`, sin inventar evidencia.

#### 4a.1. Aplicar «No reportar» de REVIEW.md

Con `$REVIEW_PATH` vacío: `$REVIEW_EXCLUDED = []` y nada más.

Si no: excluir de la tabla consolidada los hallazgos de informes válidos cuya `Archivo:Línea` o descripción coincida **claramente** (por ruta o por tipo de hallazgo) con una línea de la sección «No reportar» de `REVIEW.md`. **Regla de duda:** ante una coincidencia dudosa, conservar el hallazgo. Registrar cada exclusión en `$REVIEW_EXCLUDED` como `(revisor, Archivo:Línea, severidad original, línea de «No reportar» aplicada)`.

- No se excluyen hallazgos `DoD-CODE-REVIEW`: el DoD está por encima de `REVIEW.md` (ADR-0021, «Precedencia»).
- No valida un informe inválido; las demás secciones de `REVIEW.md` las aplican los revisores.

#### 4a.2. Clasificar hallazgos PREEXISTENTE

Un hallazgo es **PREEXISTENTE** (🟣, ADR-0021) si está en líneas que la historia no tocó. Es una categoría, no una severidad: se informa con su severidad original, pero no cuenta para `max-severity`, el veredicto, el DoD ni `fix-directives.md`. Sin evidencia de git, ningún hallazgo es PREEXISTENTE.

Registrar `$PREEXISTING_CHECK` (`applied` | `unavailable`), `$PREEXISTING_REASON` (vacía o el motivo), `$PREEXISTING_BASE` (vacía o `<baseRef>@<sha de 7 caracteres>`) y `$PREEXISTING` (lista de `(revisor, Archivo:Línea, severidad original, descripción)`, inicialmente vacía).

1. **Reunir ubicaciones:** el `Archivo:Línea` de cada `HIGH`, `MEDIUM` o `LOW` de los informes válidos no excluido en 4a.1. Los hallazgos `DoD-CODE-REVIEW` nunca se clasifican.
2. **Invocar el motor:** escribir esas ubicaciones como arreglo JSON de cadenas en `.tmp/story-code-review/{story_id}/locations.json` y ejecutar:
   ```
   node <CLI_ROOT>/skills/story-code-review/scripts/touched-lines.js classify --repo-root <REPO_ROOT> --locations .tmp/story-code-review/{story_id}/locations.json
   ```
   Compara cada línea entre la base de la rama (`merge-base` con `origin/HEAD`, `main` o `master`) y el working tree, y devuelve un único objeto JSON con `applied`, `reason`, `message`, `baseRef`, `base` y, por ubicación, `status` ∈ {`untouched`, `touched`, `unknown`}. Nunca devuelve `untouched` sin evidencia de git.
3. **Sin evidencia:**
   - Motor o `node` no encontrados, exit distinto de `0` o salida que no es ese JSON: `$PREEXISTING_CHECK = unavailable` y `$PREEXISTING_REASON = no se encontró el motor touched-lines.js o node` (`engine-unavailable`).
   - `applied: false`: `$PREEXISTING_CHECK = unavailable` y `$PREEXISTING_REASON` = el `message` del motor (p. ej. en la rama principal).
   - En ambos casos, ningún hallazgo es PREEXISTENTE, todos conservan su severidad y la revisión continúa: nunca `BLOCKED` ni `NEEDS-CHANGES` por ello.
4. **Con evidencia** (`applied: true`): `$PREEXISTING_CHECK = applied` y `$PREEXISTING_BASE = <baseRef>@<sha7>`. Un hallazgo es PREEXISTENTE solo si su ubicación es `untouched` **y** su descripción no atribuye el defecto a un cambio de la historia (una llamada sin tocar que usa una firma que la historia cambió **no** es PREEXISTENTE). `touched` y `unknown` conservan su severidad. **Regla de duda:** ante duda, no es PREEXISTENTE. Registrar cada uno en `$PREEXISTING` con su severidad original.

#### 4a.3. Verificar la evidencia de los hallazgos bloqueantes

Construir `$FINDINGS`, la tabla consolidada: una fila por hallazgo de las tablas de los informes válidos (`## Hallazgos` y, si existen, las de cobertura y trazabilidad en `testcases.md`), sin los excluidos en 4a.1. Cada fila registra `revisor`, `dimensión`, `tabla de origen`, `severidad`, `Archivo:Línea`, `descripción`, `recomendación` y `estado`. Los PREEXISTENTE siguen en `$FINDINGS` con su marca, sin verificarse ni fusionarse. Las filas `DoD-CODE-REVIEW` nacen en 4c.1 y no pasan por 4a.3 ni 4a.4.

**Ubicación:** la columna `Archivo:Línea`; en las tablas sin ella (`AC / Escenario`, `Test Case ID`), el `Archivo:Línea` entre paréntesis de la primera celda (`AC-1 (changes/STORY-NNN-<slug>/story.md:30)`). Una celda sin paréntesis no tiene ubicación.

Asignar `estado` a cada `HIGH`/`MEDIUM`:

- **`Archivo:Línea` válido:** ruta relativa a `$REPO_ROOT`, sin espacios, seguida de `:<n>` o `:<n>-<m>`, con `n ≥ 1` y `m ≥ n`. No son válidos una ruta sin línea, la línea `0`, «varios archivos» ni `—`.
- **Escenario de fallo concreto:** el texto tras `Fallo:` en `Descripción` nombra (a) una entrada o estado de partida y (b) el resultado erróneo observable. Sin `Fallo:`, o sin (a) o sin (b) («podría fallar», «riesgo de»), no hay escenario.
- `bloqueante`: tiene los dos.
- `no verificado`: le falta alguno, con el motivo `falta Archivo:Línea`, `falta escenario de fallo` o `falta Archivo:Línea y escenario de fallo`.
- **Regla de duda:** ante la duda sobre si un escenario es concreto, `no verificado`; el hallazgo sigue visible en el informe.
- Los `LOW` no se verifican y no llevan estado.

Un `no verificado` conserva su `Severidad` y su prefijo (5b), pero no cuenta para 4b, 4c, 4c.1 ni 4e-4f. Registrar `$UNVERIFIED_COUNT`.

#### 4a.4. Fusionar hallazgos repetidos entre revisores

Dos hallazgos de `$FINDINGS` son el mismo defecto si citan el mismo archivo, líneas que se solapan y la misma corrección los resuelve. No se compara `Dimensión`.

1. **Candidatos (determinista):** pares de revisores **distintos**, ambos con `Archivo:Línea` válido, la misma ruta normalizada (separador `/`, sin `./` inicial, relativa a `$REPO_ROOT`) y rangos solapados (una línea `n` es el rango `n-n`).
2. **Misma corrección (juicio del árbitro):** comparar `Recomendación` y `Descripción`; fusionar solo si una misma corrección resuelve los dos. **Regla de duda:** ante la duda, no fusionar: un duplicado visible cuesta menos que perder un defecto.
3. **Grupos:** la relación es transitiva dentro de un archivo; cada grupo produce un solo hallazgo fusionado.

No se fusionan hallazgos del mismo revisor, filas `DoD-CODE-REVIEW`, PREEXISTENTE ni hallazgos sin `Archivo:Línea` válido.

Hallazgo fusionado:

- **Severidad:** la mayor de los miembros que cuentan (`bloqueante` y `LOW`); si ninguno cuenta, la mayor de todos. Un `no verificado` no eleva la de un grupo con miembros que cuentan.
- **Representante:** el miembro `bloqueante` de mayor severidad (si no hay, el de mayor severidad); empate → orden Tech-Lead, Product-Owner, Integration, Security. El fusionado toma su `Archivo:Línea`, descripción y recomendación y vive en la tabla de su dimensión; los demás miembros salen de las suyas.
- **Cita:** al final de `Descripción`, `Reportado por: <Revisor> (<dimensión>, <severidad>), …`, representante primero (p. ej. `Reportado por: Security-Reviewer (security, HIGH), Tech-Lead-Reviewer (code-quality, MEDIUM).`). Un hallazgo no fusionado no lleva cita.
- **Estado:** `bloqueante` si algún miembro lo es; si no, `no verificado` si algún miembro es `HIGH`/`MEDIUM`; si todos son `LOW`, sin estado.

Registrar `$MERGED_COUNT` (grupos fusionados).

#### 4a.5. Control de ruido de LOW

Va tras 4a.1-4a.4: un fusionado cuenta una vez. **Alcance:** solo las filas `LOW` de `$FINDINGS` de informes válidos, incluidas las `🟣 PREEXISTENTE (LOW)`. `HIGH`, `MEDIUM` (también `no verificado`) y `DoD-CODE-REVIEW` se muestran siempre, en toda ronda.

Cada fila `LOW` recibe una marca: `visible`, `omitido-por-tope` u `omitido-por-arrastre`. Las omitidas siguen en `$FINDINGS`: cuentan para 4b y 4c.1 y solo desaparecen de las tablas del informe (5b).

**Fase 1 — Tope.** Resolver `$LOW_CAP` y `$LOW_CAP_SOURCE`:
- `$REVIEW_PATH` no vacío y la sección `##` de `REVIEW.md` que empieza por «Tope de Minor» tiene una línea con «Máximo» seguida de un entero `N ≥ 0` (admite `**`, `[` y `]` alrededor, p. ej. `Máximo **[3]**`): `$LOW_CAP = N` y `$LOW_CAP_SOURCE = REVIEW.md`.
- `REVIEW.md` sin esa sección o esa línea, o con número ilegible (p. ej. `Máximo **cinco**`): `$LOW_CAP = 5` y `$LOW_CAP_SOURCE = por defecto (REVIEW.md sin tope declarado)`.
- `$REVIEW_PATH` vacío: `$LOW_CAP = 5` y `$LOW_CAP_SOURCE = por defecto (sin REVIEW.md)`.

**Fase 2 — Arrastre.** Antes de sobrescribir el informe (Paso 5), comprobar si existen `$STORY_DIR/code-review-report.md` (informe anterior) y `$STORY_DIR/code-review-lows.json` (registro anterior). Registrar `$CARRYOVER_CHECK` (`applied` | `none` | `unavailable`) y `$CARRYOVER_REASON` (vacía o el motivo):
- **Sin registro ni informe anterior** (primera revisión): `$CARRYOVER_CHECK = none`.
- **Informe anterior sin `code-review-lows.json`** (informe legado): `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON = no existe code-review-lows.json de la revisión anterior` (`no-ledger`): el arrastre queda **no comprobado** y todos los `LOW` pasan al tope. No extraer código ni huellas del informe anterior ni inferirlas del working tree. El Paso 5c crea el registro para la próxima ronda.
- **Con registro:** escribir como arreglo JSON de cadenas el `Archivo:Línea` de cada fila `LOW` del alcance en `.tmp/story-code-review/{story_id}/low-locations.json` y ejecutar:
  ```
  node <CLI_ROOT>/skills/story-code-review/scripts/low-ledger.js compare --repo-root <REPO_ROOT> --ledger <$STORY_DIR>/code-review-lows.json --locations .tmp/story-code-review/{story_id}/low-locations.json
  ```
  El motor no usa git ni escribe archivos. Devuelve un único objeto JSON `{ ok, applied, reason, message, entries: [ { id, reviewer, location, description, status, current } ], locations: [ { location, overlaps: [ <id> ] } ] }`, con `status` ∈ {`unchanged`, `moved`, `changed`, `unknown`}; nunca da `unchanged` ni `moved` sin una única coincidencia exacta de la huella de contenido.
  - **Validar la salida completa** antes de usarla: `ok: true`, `applied` booleano, `reason`/`message` presentes, cada `entries[]` con `id`, `status` y `current`, y cada `locations[]` con `overlaps` (arreglo). Si el motor o `node` no se encuentran, el exit no es `0` o la salida no cumple ese contrato: `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON = no se encontró el motor low-ledger.js o node` (`engine-unavailable`). Nunca inferir solapamientos de una salida incompleta.
  - `applied: false` (`no-ledger` o `invalid-ledger`): `$CARRYOVER_CHECK = unavailable` y `$CARRYOVER_REASON` = el `message` del motor.
  - En los dos casos anteriores, y en `none`, ningún `LOW` se omite por arrastre.
  - `applied: true`: `$CARRYOVER_CHECK = applied`. Una fila `LOW` es `omitido-por-arrastre` solo si su ubicación tiene en `overlaps` una entrada con `status` `unchanged` o `moved` **y** la `description` de esa entrada designa el mismo defecto. Registrar en la fila el `current` de esa entrada (lo usa 5c). Un `LOW` sin `Archivo:Línea` válido nunca se omite por arrastre. **Regla de duda:** ante la duda de si es el mismo defecto, la fila se muestra: el error posible es repetir un Minor, nunca ocultar uno de una línea que cambió.

**Fase 3 — Corte.** Por revisor, en el orden de su informe (`## Hallazgos` y después `testcases.md`) y sin las `omitido-por-arrastre`, las primeras `$LOW_CAP` filas `LOW` quedan `visible` y el resto `omitido-por-tope`. Un fusionado cuenta para su representante; un `LOW` sin ubicación comparable se muestra si cabe. El arrastre va antes del corte para repartir el cupo entre `LOW` nuevos.

Registrar `$LOW_OMITTED`: por revisor, `(revisor, omitidos por tope, omitidos por arrastre)`.

#### 4b. Calcular severidad máxima

Severidad efectiva de cada informe válido:
- Si 4a.1 a 4a.4 no apartaron ni cambiaron ninguno de sus hallazgos (exclusión, PREEXISTENTE, `no verificado` o fusión): su `max-severity`.
- Si no: la máxima de los hallazgos que cuentan (`bloqueante` y `LOW`; un fusionado cuenta solo en el informe de su representante, con la severidad del grupo), o `ninguna`.

Las filas `omitido-por-tope` y `omitido-por-arrastre` siguen contando como `LOW`: `$MAX_SEVERITY` no cambia por ellas. PREEXISTENTE no es un valor de `max-severity` (`HIGH`, `MEDIUM`, `LOW` o `ninguna`).

Orden: `HIGH > MEDIUM > LOW > ninguna`. `$MAX_SEVERITY` = la máxima severidad efectiva de los informes válidos, o `ninguna`.

#### 4c. Derivar el veredicto

Hallazgo bloqueante = fila de `$FINDINGS` con estado `bloqueante` (nunca PREEXISTENTE ni `no verificado`; un fusionado cuenta una vez) o fila `DoD-CODE-REVIEW` `HIGH`/`MEDIUM` (4c.1); la misma regla rige 4e y `{{TOTAL_BLOCKING}}`. Precedencia G-05 de `docs/policies/validation-contract-policy.md`:

| Condición | `$VERDICT` |
|---|---|
| Algún hallazgo bloqueante en `$FINDINGS` (tras las exclusiones del Paso 4a.1, sin los PREEXISTENTE del Paso 4a.2 ni los `no verificado` del Paso 4a.3) | `NEEDS-CHANGES` |
| Sin hallazgos bloqueantes y `$REVIEWERS_BLOCKED` no vacío | `BLOCKED` |
| Sin hallazgos bloqueantes y cuatro informes válidos | `APPROVED` |

Registrar `$VERDICT`, `$MAX_SEVERITY` (solo de informes válidos), `$REVIEWERS_BLOCKED` y `$FINDINGS` por dimensión.

#### 4c.1. Evaluar criterios DoD CODE-REVIEW

**Si `$DOD_CODE_REVIEW_CRITERIA` está vacío:** `$DOD_CODE_REVIEW_RESULT = []`, sin cambiar `$MAX_SEVERITY` ni `$VERDICT`; continuar al 4d.

**Criterios conocidos.** Comparar cada criterio de `$DOD_CODE_REVIEW_CRITERIA` con esta tabla por su **texto normalizado**: el texto tras `- [ ] ` o `- [x] `, sin espacios al inicio ni al final y con los espacios internos colapsados a uno; las comillas invertidas se conservan. Dos criterios son el mismo si su texto normalizado es igual. Un criterio que no está en la tabla es **no conocido** (p. ej. el DoD de un proyecto consumidor editado o instalado con una versión anterior).

| Criterio (texto normalizado) | Cobertura | Revisor / evidencia propia | Severidad del `❌` propio |
|---|---|---|---|
| Se cumplen los estándares del proyecto (`constitution.md`) | revisor | Tech-Lead-Reviewer | — |
| Cada escenario Gherkin tiene correspondencia en el código | revisor | Product-Owner-Reviewer | — |
| Los componentes respetan la arquitectura de `design.md` | revisor | Integration-Reviewer | — |
| Sin tareas pendientes en `tasks.md` (si existe el archivo) | propia | líneas `- [ ]` de `$STORY_DIR/tasks.md` | `MEDIUM` |
| Metadatos frontmatter de `story.md` están completos y correctos | propia | campos y coherencia del frontmatter de `story.md` | `MEDIUM` |

**Hallazgos que cuentan de un revisor:** los de su informe válido con estado `bloqueante`; nunca los excluidos (4a.1), PREEXISTENTE ni `no verificado`. Un fusionado cuenta para cada revisor citado en `Reportado por:`.

**Criterio cubierto** (cobertura `revisor`): el resultado sale del revisor, no del árbitro:
- `✓` si el revisor tiene informe válido y ningún hallazgo que cuente.
- `❌` si tiene alguno: `Severidad` = la mayor; `Evidencia` = `Cubierto por <Revisor>: <Archivo:Línea>[, …]`.
- `⚠️` si el revisor está en `$REVIEWERS_BLOCKED` o no se lanzó (`--single-agent`): `Evidencia` = `Revisor sin informe válido`.

Un criterio cubierto **nunca crea fila `DoD-CODE-REVIEW`** ni cambia `$MAX_SEVERITY` o `$VERDICT`.

**Criterio propio** (cobertura `propia`), con evidencia y severidad fijas:
- **Sin tareas pendientes en `tasks.md` (si existe el archivo):** sin `$STORY_DIR/tasks.md` → `✓` con `Evidencia` = `tasks.md no existe`. Con alguna línea `- [ ]` → `❌ MEDIUM` con `Evidencia` = `tasks.md:<línea>[, …]`. Si no → `✓`. Ilegible → `⚠️` con el error.
- **Metadatos frontmatter de `story.md` están completos y correctos:** requeridos `type`, `id`, `slug`, `title`, `status`, `substatus`, `parent` (admite `null`), `created` y `updated`; `id` es el prefijo `STORY-NNN` del directorio y `slug` su nombre. Falta un campo → `❌ MEDIUM` con `Evidencia` = `story.md: falta <campo>`; uno incoherente → `❌ MEDIUM` con `Evidencia` = `story.md: <campo> no coincide con el directorio`. El valor de `status`/`substatus` no se juzga.

**Criterio no conocido:** evaluar semánticamente contra el código revisado, `story.md` y los hallazgos de `$FINDINGS` tras 4a.1-4a.4, no las tablas crudas: un excluido no es incumplimiento; un PREEXISTENTE o `no verificado` nunca es evidencia de `❌` (p. ej. para un «Sin hallazgo bloqueante de severidad HIGH o MEDIUM» de un DoD instalado) ni se reintroduce como hallazgo DoD; un fusionado cuenta una vez. Clasificar:
- `✓` — evidencia clara de cumplimiento
- `❌ + severidad` — claramente no cumplido: `HIGH` funcionales y de regresión (ej. "Gherkin pasan"); `MEDIUM` calidad de código (ej. "pasa el linter"); `LOW` documentación opcional
- `⚠️` — evidencia insuficiente o no evaluable (no bloquea)

**Regla de duda obligatoria:** ante incertidumbre, usar `⚠️` en lugar de `❌`.

**Criterios que requieren acceso a CI/CD o ejecución de tests:** siempre `⚠️` con evidencia `"Requiere acceso a CI/CD — no evaluable desde artefactos disponibles"`.

**Regla de entrada única:** un `❌` de un criterio propio o no conocido cuya evidencia ya es un hallazgo que cuenta de un revisor queda `❌` con `Evidencia` = `Ya reportado por <Revisor>: <Archivo:Línea>` y **no crea fila**. Las filas `DoD-CODE-REVIEW` solo nacen de criterios propios o no conocidos con evidencia nueva.

**Para cada `❌` de un criterio propio o no conocido con evidencia nueva**, registrarlo en `$DOD_CODE_REVIEW_RESULT` y añadir a la tabla consolidada: `Dimensión` = `DoD-CODE-REVIEW`; `Archivo:Línea` = `<$DOD_PATH>:<número_de_línea>` (p. ej. `docs/guardrails/dod-story-code-review.md:14`); `Severidad` asignada; `Hallazgo` = texto del criterio; `Acción requerida` = acción concreta derivada del criterio.

**Recalcular `$MAX_SEVERITY` y `$VERDICT`** con los hallazgos de agentes válidos y del DoD, sin PREEXISTENTE ni `no verificado`:
```
max_severity = máxima severidad entre hallazgos de agentes (severidad efectiva de 4b) y hallazgos DoD
verdict = NEEDS-CHANGES si max_severity ∈ {HIGH, MEDIUM}
verdict = BLOCKED       si max_severity ∈ {LOW, ninguna} y $REVIEWERS_BLOCKED no está vacío
verdict = APPROVED      si max_severity ∈ {LOW, ninguna} y $REVIEWERS_BLOCKED está vacío
```

Un hallazgo bloqueante tiene precedencia sobre revisores incompletos.

#### 4c.2. Verificación informativa de tamaño de cambio (no bloqueante)

No participa en `$MAX_SEVERITY` ni `$VERDICT`. Sin comandos: `$CHANGED_FILES_COUNT` = archivos distintos de `$IMPL_FILES`.

- `$IMPL_FILES` vacío o `$CHANGED_FILES_COUNT ≤ 5` → `$CHANGE_SIZE_NOTE = ""`
- `6 ≤ $CHANGED_FILES_COUNT ≤ 12` → `$CHANGE_SIZE_NOTE = "ℹ️ Nota informativa: tamaño de cambio aceptable (<N> archivos modificados) — sin acción requerida."`
- `$CHANGED_FILES_COUNT > 12` → `$CHANGE_SIZE_NOTE = "⚠️ Nota informativa: tamaño de cambio elevado (<N> archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review."`

#### 4d. Bifurcación post-árbitro

- **`NEEDS-CHANGES`:** 4e–4g, Paso 5 y Paso 7.
- **`APPROVED`:** 4h, Pasos 5–6 y Paso 7.
- **`BLOCKED`:** sin 4e–4h ni tocar `fix-directives.md`; Paso 5, Paso 6 (`IMPLEMENT/DONE`) y Paso 7. La revisión se repite con los cuatro informes válidos.

#### 4e. [NEEDS-CHANGES] Construir lista blanca de archivos

Solo con los bloqueantes de 4c (estado `bloqueante` o fila `DoD-CODE-REVIEW` `HIGH`/`MEDIUM`); un PREEXISTENTE o un `no verificado` nunca entra, y un fusionado entra una vez:

1. Extraer la parte de archivo de `Archivo:Línea` (antes del primer `:`).
2. Degradación: si una fila bloqueante llega sin ruta, anotar `[archivo no especificado]` y excluirla de la lista sin fallar.
3. Deduplicar las rutas y registrar por archivo los hallazgos que lo referencian: `hallazgo #N, #M`.

Registrar `$WHITELIST`: lista de `(archivo, [hallazgos])`.

#### 4f. [NEEDS-CHANGES] Calcular ronda y generar `fix-directives.md`

**4f.1 — Calcular la ronda de corrección (antes de instanciar el template):**

Regla de ronda (ADR-0025; el mismo texto en `story-code-review` y `story-verify`):

1. `$PREV_ROUND` = el **máximo** entero ≥ 1 entre dos fuentes versionadas de `$STORY_DIR`:
   - (a) el campo `round` del frontmatter de `fix-directives.md`, si el archivo existe;
   - (b) los `N` de los encabezados de nivel 2 de `implement-report.md` con la forma `## Ciclo de corrección — ronda N` (`story-implement`) o `## Correcciones de fix-directives.md (ronda N)` (`story-implement-tasks`), si el archivo existe.
2. Sin ningún valor válido (archivos inexistentes, campo ausente, valor no entero como `abc`, `null` o `0`, encabezados sin número) → `$PREV_ROUND = 0`, sin error ni advertencia: es una degradación controlada (archivos legados).
3. `$ROUND = $PREV_ROUND + 1`.

`round` cuenta todas las rondas de la historia y lo escriben los dos gates; no vuelve a 1 al aprobar y borrar `fix-directives.md`, porque `implement-report.md` conserva el encabezado de la última ronda.

**4f.2 — Instanciar el template** (primera coincidencia):

1. `docs/templates/fix-directives-template.md` (plantilla común del proyecto).
2. La semilla `assets/fix-directives-template.md` de este skill, con el aviso:
   ```
   ⚠️ Usando template seed del skill. Copia assets/fix-directives-template.md a docs/templates/ para personalizarlo.
   ```
3. Ninguna: `❌ Template fix-directives-template.md no encontrado`. El gate escribe su reporte y el estado de `story.md`, pero no `fix-directives.md`.

Sus anotaciones `escritor:` (las líneas `# escritor:` y los demás comentarios `#` del frontmatter, y los `<!-- escritor: … -->` del cuerpo) no se copian (principio 13 de `docs/constitution.md`).

Completar con:
- Frontmatter: `story_id`, fecha actual, `$MAX_SEVERITY`, `round: $ROUND`, `based-on: code-review-report.md` (`{{BASED_ON}}`)
- "Resumen de bloqueantes": título, severidad máxima, total de bloqueantes de 4c, `Ronda: $ROUND`
- Tabla "Instrucciones de corrección": una fila por bloqueante de 4c, numeradas correlativamente sin IDs duplicados (agentes → DoD), con `#`, `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo` y `Acción requerida` tomados completos de `$FINDINGS`:
  - De agentes: `Dimensión` = code-quality, requirements-coverage, integration-architecture o security
  - Fusionado: una fila con las dimensiones de sus miembros separadas por `, ` (representante primero), la severidad del grupo y `Hallazgo` = descripción consolidada, incluido `Reportado por:`
  - DoD: `Dimensión` = `DoD-CODE-REVIEW`, `Archivo:Línea` = `<$DOD_PATH>:<número_de_línea>`
- "Lista blanca de archivos permitidos": una línea por archivo de `$WHITELIST` con sus referencias de hallazgo

Guardar en `$STORY_DIR/fix-directives.md`, reemplazando la versión previa completa (solo `round` tiene continuidad). Mostrar:
```
📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)
```

#### 4g. [NEEDS-CHANGES] Retroceder story.md y determinar ejecutor

Escribir en `story.md` `status: IMPLEMENT` y `substatus: TODO`. `$TASKS_EXISTS = true` si existe `$STORY_DIR/tasks.md`; este skill nunca escribe en él: la señal de rework es `fix-directives.md`.

Mostrar:
```
⚠️  Veredicto: NEEDS-CHANGES — story.md → IMPLEMENT/TODO
🔁 Ronda de corrección: <N>
→ Ejecuta /story-implement <story_id>
   Alternativa (tasks.md presente): /story-implement-tasks <story_id>      (solo si $TASKS_EXISTS = true)
```

#### 4h. [APPROVED] Limpiar fix-directives.md residual

Si existe `$STORY_DIR/fix-directives.md` de una revisión anterior, eliminarlo y mostrar:
```
🗑️  fix-directives.md eliminado (revisión anterior superada)
```

---

### Paso 5 — Generar `code-review-report.md`

#### 5a. Leer template

Leer `assets/code-review-report-template.md`: fija la estructura del reporte.

#### 5b. Completar y guardar

Completar la plantilla según las reglas de redacción de `## Reglas`, sección por sección:

- Frontmatter: `story_id`, `$VERDICT`, fecha actual, `$MAX_SEVERITY`.
- `## Veredicto`, primera sección tras el título. Motivos de `` **Veredicto:** `{{VERDICT}}` — {{VERDICT_REASON}} ``:
  - `APPROVED`: `Sin hallazgos bloqueantes (severidad máxima: <LOW | ninguna>).`
  - `NEEDS-CHANGES`: `<N> hallazgo(s) bloqueante(s) (severidad máxima: <HIGH | MEDIUM>).`, con `<N>` = bloqueantes de 4c (un fusionado, una vez; DoD incluidos).
  - `BLOCKED`: `Revisión incompleta: <nombres de los revisores sin informe válido>.`
  - `{{DECISION_RATIONALE}}`: ≤ 2 frases (revisor bloqueado y precedencia de `NEEDS-CHANGES` cuando corresponda), más estas frases fijas: si `$PREEXISTING` no está vacío, `<N> hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto.`; si `$UNVERIFIED_COUNT > 0`, `<N> hallazgo(s) HIGH/MEDIUM no verificado(s): no cuentan para el veredicto (falta Archivo:Línea o escenario de fallo).`; si `$MERGED_COUNT > 0`, `<M> hallazgo(s) reportado(s) por más de un revisor se fusionaron.`
- `## Resumen`, sus 9 filas:
  - `{{TESTCASES_STATUS}}`: `✓ analizado (<N> casos — UT:<N>/CT:<N>/IT:<N>/API:<N>/E2E:<N>/EV:<N>)` o `⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica`
  - `{{REVIEW_STATUS}}`: base `✓ REVIEW.md` o `⏭️ no encontrado — revisión sin guía de revisión (criterios genéricos de los revisores)`, más los sufijos que apliquen separados por ` · `: `<N> hallazgo(s) excluido(s) por «No reportar»: <Archivo:Línea (revisor)>, …` (único lugar donde se listan); `⚠️ la historia modifica las reglas con las que se la revisa: <archivos de $RULES_CHANGED>`; `⚠️ no se pudo comprobar si la historia modifica REVIEW.md o el DoD` (`unverifiable`)
  - `{{PREEXISTING_STATUS}}` (fila `Hallazgos preexistentes`, 4a.2): `applied` sin PREEXISTENTE → `✓ clasificación aplicada (base: <$PREEXISTING_BASE>) — sin hallazgos PREEXISTENTE`; `applied` con N → `🟣 <N> hallazgo(s) PREEXISTENTE (base: <$PREEXISTING_BASE>) — no cuentan para max-severity ni para fix-directives.md`, sin lista de ubicaciones (están en las tablas); `unavailable` → `⚠️ clasificación PREEXISTENTE no aplicada: <$PREEXISTING_REASON> — los hallazgos conservan su severidad`
  - `{{LOW_NOISE_STATUS}}` (4a.5), tope y arrastre separados por ` · `: tope `tope <$LOW_CAP> LOW por revisor (<$LOW_CAP_SOURCE>)`, más `: <K> omitidos (<Revisor> <k>, …)` si omitió alguno; arrastre `none` → `sin ronda anterior registrada`; `applied` → `<M> LOW arrastrados de la ronda anterior omitidos (líneas sin cambios)`; `unavailable` → `⚠️ arrastre no comprobado: <$CARRYOVER_REASON> — no se omiten LOW por arrastre; se aplica el tope`
- `{{TECH_LEAD_FINDINGS}}`, `{{PRODUCT_OWNER_FINDINGS}}`, `{{INTEGRATION_FINDINGS}}` y `{{SECURITY_FINDINGS}}`: **solo** las filas de `$FINDINGS` de su dimensión, con las columnas de la tabla de `## Hallazgos` del informe parcial, sin las excluidas en 4a.1; nunca su frontmatter ni su `## Veredicto`.
  - **Una fila por hallazgo, en una línea:** `Descripción` = prefijo de estado + la primera frase de la descripción del revisor, literal + ` Fallo: <escenario>` si es `HIGH`/`MEDIUM` + `Reportado por: …` si es fusionado; `Recomendación` = su primera frase; `Regla` (Security) = el identificador o `archivo:línea` de la regla, sin citar su texto. Sin bloques de código, saltos de línea, `<br>` ni texto copiado de los artefactos.
  - **Prefijo de estado** al inicio de `Descripción`: `**[bloqueante]** `; o, para un `no verificado` que conserva su `Severidad`, `**[no verificado — falta Archivo:Línea]** `, `**[no verificado — falta escenario de fallo]** ` o `**[no verificado — falta Archivo:Línea y escenario de fallo]** `. Los `LOW` y los PREEXISTENTE no llevan prefijo.
  - **Fusionado:** una fila en la dimensión del representante; si otra tabla queda vacía, lleva la fila de vacío del agente con `Sin hallazgos propios: <N> fusionado(s) en <dimensión del representante>`.
  - **PREEXISTENTE:** su celda `Severidad` es `🟣 PREEXISTENTE (<severidad original>)` (p. ej. `🟣 PREEXISTENTE (MEDIUM)`), en la dimensión que lo reportó.
  - **Revisor bloqueado:** `⚠️ Informe no disponible o frontmatter inválido: <revisor>` en su dimensión.
  - **LOW omitidos (4a.5):** la tabla va **sin** sus filas `omitido-por-tope` ni `omitido-por-arrastre`; tras ella, `ℹ️ <K> LOW omitidos por el tope (tope <$LOW_CAP>, <$LOW_CAP_SOURCE>) · <M> LOW arrastrados de la ronda anterior (líneas sin cambios), omitidos.`, sin la parte cuyo recuento es 0. Si todas quedan omitidas, la tabla conserva la fila `| — | — | Sin hallazgos visibles (ver nota) | — |`. No se listan en otra parte.
- Sección `### Seguridad (Security-Reviewer)` — `{{SECURITY_FINDINGS}}`: las filas de `$FINDINGS` de la dimensión `security`, con las reglas anteriores, precedidas por `**Fuentes de checklist:** <checklist-sources> (<rules-evaluated> reglas evaluadas)` con los valores de 4a.
- `{{TESTCASES_COVERAGE_SECTION}}`: sin `testcases.md`, `⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.`; con él, las filas de `$FINDINGS` de "Hallazgos — Cobertura en testcases.md" (`product-owner-report.md`) y "Hallazgos — Trazabilidad de diseño en testcases.md" (`integration-report.md`), con las mismas reglas. Si uno de esos revisores está en `$REVIEWERS_BLOCKED`, indicar que su cobertura no pudo evaluarse.
- `{{CHANGE_SIZE_NOTE}}`: `$CHANGE_SIZE_NOTE`; vacía, sin el placeholder.
- `{{NEXT_ACTION}}`, una línea: `APPROVED` → `/story-verify <story_id>`; `NEEDS-CHANGES` → `/story-implement <story_id>` (o `/story-implement-tasks <story_id>` si `$TASKS_EXISTS = true`) con `fix-directives.md` ronda `<N>`; `BLOCKED` → repetir `/story-code-review <story_id>` cuando los revisores de `$REVIEWERS_BLOCKED` puedan informar.
- `{{DOD_CODE_REVIEW_SECTION}}`: sin criterios, `⚠️ DoD CODE-REVIEW no encontrado — se omitió la validación. Verifica que existe el DoD de la etapa code-review (ver `## DoD aplicable`).`. Con criterios, `**Resumen:** <N>/<Total> criterios ✓` y la tabla `| # | Criterio | Estado | Severidad | Evidencia |` **solo** con las filas `❌`/`⚠️` de `$DOD_CODE_REVIEW_RESULT`, con la evidencia de 4c.1 en una línea.

Guardar en `$STORY_DIR/code-review-report.md` y mostrar:
```
📄 Reporte generado: <ruta>/code-review-report.md (verdict: <VERDICT>)
```

#### 5c. Registrar los LOW de esta ronda

Tras guardar el reporte, con cualquier veredicto, escribir en `.tmp/story-code-review/{story_id}/low-lows.json` un arreglo JSON de `{ reviewer, location, description }` con las filas `LOW` `visible` y las `omitido-por-arrastre`, estas con la ubicación `current` de 4a.5. Las `omitido-por-tope` **no** se registran: el informe no las mostró y pueden aparecer en la ronda siguiente. Ejecutar:

```
node <CLI_ROOT>/skills/story-code-review/scripts/low-ledger.js record --repo-root <REPO_ROOT> --lows .tmp/story-code-review/{story_id}/low-lows.json --out <$STORY_DIR>/code-review-lows.json
```

El motor reemplaza `code-review-lows.json` completo; las ubicaciones inválidas, de archivos inexistentes o fuera del archivo vuelven en `skipped`. Solo el motor escribe el registro, que no se borra al aprobar. En el caso legado, sus huellas solo sirven para la próxima revisión, nunca como prueba retroactiva.

Si el motor o `node` no se encuentran, o el exit no es `0`, emitir `⚠️ No se pudo escribir code-review-lows.json — la próxima ronda mostrará de nuevo estos LOW` y continuar: el informe y el veredicto no cambian.

---

### Paso 6 — Actualizar frontmatter de `story.md`

- **`APPROVED`:** escribir `status: CODE-REVIEW` y `substatus: DONE`, y mostrar `📋 Estado story.md: CODE-REVIEW/DONE ✓`.
- **`NEEDS-CHANGES`:** nada; 4g ya escribió `IMPLEMENT/TODO`.
- **`BLOCKED`:** escribir `IMPLEMENT/DONE`, también si era una reanudación; no crear ni eliminar `fix-directives.md`. Mostrar `📋 Estado story.md: IMPLEMENT/DONE — revisión bloqueada; vuelve a ejecutar /story-code-review <story_id> cuando se despeje el bloqueo`.

---

### Paso 7 — Mostrar resumen final

```
─────────────────────────────────────────────────────────────────────
 Code Review: <story_id> — <story_title>
─────────────────────────────────────────────────────────────────────
 Dimensión                  │ Severidad │ Hallazgos
─────────────────────────────────────────────────────────────────────
 Calidad de Código          │ <sev>     │ <N> hallazgos
 Cobertura de Requisitos    │ <sev>     │ <N> escenarios verificados | <N> hallazgos
 Integración y Arquitectura │ <sev>     │ <N> hallazgos
 🔒 Seguridad               │ <sev>     │ <N> hallazgos (<N> reglas evaluadas)
 Cobertura testcases.md     │ <sev>/—   │ <N> casos analizados / ⏭️ omitido
 DoD CODE-REVIEW            │ <sev>     │ <N> criterios no cumplidos        (solo NEEDS-CHANGES)
 📦 Tamaño de cambio        │ <N> archivos │ <nota>                     (solo si $CHANGE_SIZE_NOTE no está vacío)
─────────────────────────────────────────────────────────────────────
 Severidad máxima: <max_severity>
 LOW omitidos:     <K> por tope · <M> arrastrados | <K> por tope · ⚠️ arrastre no comprobado — <$CARRYOVER_REASON>
 Preexistentes:    <N> (no cuentan) | ⚠️ no aplicado — <$PREEXISTING_REASON>
 Veredicto:       <APPROVED | NEEDS-CHANGES | BLOCKED>
─────────────────────────────────────────────────────────────────────
```

Después, las líneas de cierre de su veredicto, en este orden:

| Veredicto | Líneas de cierre |
|---|---|
| `APPROVED` | `📄 Reporte: <ruta>/code-review-report.md` · `📋 Estado:  <story_id> → CODE-REVIEW/DONE` · `📋 DoD CODE-REVIEW: {N}/{Total} criterios ✓` (o `📋 DoD CODE-REVIEW: ⚠️ no evaluado (sección no encontrada)`) · `✅ Revisión aprobada — historia lista para verificación final` |
| `NEEDS-CHANGES` | `📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)` · `📄 Reporte:        <ruta>/code-review-report.md` · `📋 Estado:         <story_id> → IMPLEMENT/TODO` · `📋 DoD CODE-REVIEW: {N}/{Total} criterios ✓ \| {N_error} criterios ❌` · `⚠️  Revisión completada con hallazgos críticos` · `<N> hallazgo(s) de severidad HIGH o MEDIUM requieren corrección.` · `Consulta fix-directives.md para las instrucciones de corrección.` · `🔁 Ronda de corrección: <N>` · `→ Ejecuta /story-implement {story_id}` · `   Alternativa (tasks.md presente): /story-implement-tasks {story_id}`, solo si `$TASKS_EXISTS = true` |
| `BLOCKED` | `Veredicto: BLOCKED` con los revisores de `$REVIEWERS_BLOCKED`, `story.md → IMPLEMENT/DONE` y la sugerencia de `/story-code-review <story_id>` una vez despejado el bloqueo; sin instrucciones de corrección |

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Historia no encontrada | `❌ No se encontró la historia {story_id} en changes/` | Detener; sugerir `/epic-generate-stories` |
| Ruta explícita fuera de changes/ | `❌ La ruta {story_path} no es una historia de changes/ (se esperaba changes/STORY-NNN-<slug>/)` | Detener sin escribir ningún archivo |
| `story.md` y/o `design.md` ausentes | `❌ Artefactos requeridos no encontrados en: <$STORY_DIR>/` (un único mensaje con los faltantes) | Detener sin modificar ningún archivo |
| `story.md` fuera de `IMPLEMENT/DONE` y `CODE-REVIEW/IN-PROGRESS` (también `IMPLEMENT/TODO` con `fix-directives.md`) | `❌ La historia <story_id> no está en un estado válido para revisar.` | Detener sin escribir; no recalcular `round` ni borrar `fix-directives.md` |
| DoD de la etapa code-review ausente | `⚠️ DoD de la etapa code-review no encontrado …` | Advertir y continuar sin validación DoD |
| `REVIEW.md` ausente (2d.1) | `⚠️ REVIEW.md no encontrado en la raíz del repositorio — revisión sin guía de revisión …` | Continuar con criterios genéricos; nunca `BLOCKED` ni `NEEDS-CHANGES` |
| La historia modifica `REVIEW.md` o el DoD (2d.2) | `⚠️ La historia modifica las reglas con las que se la revisa: …` | Anotar en `{{REVIEW_STATUS}}`; no cambia el veredicto |
| `$IMPL_FILES` vacío en 2d.2 | `⚠️ No se pudo comprobar si la historia modifica REVIEW.md o el DoD CODE-REVIEW …` | Anotar en `{{REVIEW_STATUS}}` y continuar |
| Líneas tocadas no determinables: sin git, sin rama principal, en ella o sin ancestro común (4a.2) | `⚠️ clasificación PREEXISTENTE no aplicada: <motivo>` | Continuar sin clasificar; motivo en `{{PREEXISTING_STATUS}}` |
| `touched-lines.js` o `node` ausentes, o salida ilegible (4a.2) | `⚠️ clasificación PREEXISTENTE no aplicada: no se encontró el motor touched-lines.js o node` | Continuar sin clasificar; reinstalar el paquete lo corrige |
| Informe anterior sin `code-review-lows.json` (4a.5) | `⚠️ arrastre no comprobado: no existe code-review-lows.json de la revisión anterior — …` | Aplicar el tope; 5c crea el registro |
| `code-review-lows.json` ilegible o de una versión desconocida (4a.5) | `⚠️ arrastre no comprobado: code-review-lows.json ilegible o de una versión desconocida — …` | Sin arrastre; 5c lo reemplaza |
| `low-ledger.js` o `node` ausentes, exit distinto de `0` o salida incompleta (4a.5) | `⚠️ arrastre no comprobado: no se encontró el motor low-ledger.js o node — …` | Sin arrastre; el tope se aplica |
| `record` falla o el motor no está (5c) | `⚠️ No se pudo escribir code-review-lows.json — la próxima ronda mostrará de nuevo estos LOW` | Continuar; informe y veredicto no cambian |
| «Tope de Minor» ausente o ilegible (4a.5) | — (`tope 5 LOW por revisor (por defecto (REVIEW.md sin tope declarado))` en `Control de LOW`) | Usar el tope 5 |
| Revisor que falla o devuelve el control sin informe con `--sequential` (p. ej. contexto del modelo excedido, Paso 3c) | — (`⚠️ sin informe` en su línea de progreso) | Seguir sin reintentar; 4a lo trata como sin informe |
| Informe ausente o con frontmatter inválido, sin otros bloqueantes | `Veredicto: BLOCKED` con el nombre del revisor | Reporte e `IMPLEMENT/DONE`; sin `fix-directives.md` |
| Plantilla central ausente (4f.2) | `⚠️ Usando template seed del skill. …` | Instanciar la semilla de `assets/` |
| Plantilla central y semilla ausentes (4f.2) | `❌ Template fix-directives-template.md no encontrado` | Reporte y estado sí; `fix-directives.md` no |

---

## Salida

| Artefacto | Condición |
|-----------|-----------|
| `changes/<STORY-NNN>-<slug>/code-review-report.md` | Siempre (Paso 5b) |
| `changes/<STORY-NNN>-<slug>/fix-directives.md` | Solo con `NEEDS-CHANGES` (4f); señal de rework para `story-implement` y `story-implement-tasks`; solo este skill lo elimina, al aprobar |
| `changes/<STORY-NNN>-<slug>/code-review-lows.json` | Cada ronda, con cualquier veredicto, escrito solo por `low-ledger.js` (5c); se archiva con la historia |
| `.tmp/story-code-review/{story_id}/` | Temporales: los cuatro informes parciales, `locations.json`, `low-locations.json` y `low-lows.json` |

Estado final de `story.md`: `CODE-REVIEW/DONE` si `APPROVED`; `IMPLEMENT/TODO` si `NEEDS-CHANGES` (hallazgos HIGH o MEDIUM); `IMPLEMENT/DONE` si `BLOCKED` (informe ausente o inválido, sin bloqueantes).
