---
name: story-implement
description: >-
  Orquesta el ciclo TDD completo (RED→GREEN→REFACTOR) delegando generación de pruebas y código a skills en sddf.config.yaml.
  Usar para implementar una historia con TDD (modos: interactivo y --auto para CI).
  Invocar para "story-implement", "implementar con TDD", "ciclo TDD historia", "ciclo TDD completo".
---

# Skill: /story-implement

## Objetivo

Orquesta el ciclo TDD (RED → GREEN → REFACTOR) de una historia delegando la generación de pruebas y código en los skills que declara `sddf.config.yaml`; es agnóstico al stack.
Con `kind: docs` compone `/story-implement-tasks` (0c.1b) en lugar del ciclo TDD.
Con `fix-directives.md` trabaja en modo rework, acotado a sus hallazgos y su lista blanca.
Cierra con `implement-report.md`, `IMPLEMENT/DONE` (o `IMPLEMENT/IN-PROGRESS` con DoD-ERRORs) y el checklist de la épica.
No crea generadores, no ejecuta el CI completo, no revierte archivos ni escribe `fix-directives.md`.

## Parámetros

| Parámetro / entrada | Descripción |
|---|---|
| `{story_id}` | ID de la historia (ej. `STORY-059`); sin argumento, se pide |
| `--auto` | Sin pausas ni confirmaciones (CI); sin el flag, modo interactivo (Paso 0b) |
| `story.md`, `design.md` | Obligatorios, en `changes/<STORY-NNN>-<slug>/` |
| `testcases.md` | Fuente canónica de casos si existe; si no, se generan desde `story.md` y `design.md` (Paso 3) |
| `fix-directives.md` | Opcional, solo lectura: rework escrito por `story-code-review` o `story-verify` (ADR-0025) |
| `sddf.config.yaml` | `implement.test_generators`, `implement.code_generators`, `implement.e2e_context` y `verify.{type}` |

## DoD aplicable

| Elemento | Valor |
|---|---|
| Etapa | `implement` |
| Archivo | `docs/guardrails/dod-story-implement.md` |
| Override | `sddf.config.yaml › guardrails.dod.story.implement` |
| Enforcement | el campo `enforcement` del frontmatter del archivo: `error` bloquea la transición; `warn` informa los criterios incumplidos sin bloquear |

Resolución (primera coincidencia):

1. `sddf.config.yaml › guardrails.dod.story.implement` → `docs/guardrails/<slug>.md`
2. Convención: `docs/guardrails/dod-story-implement.md`
3. Ninguno existe → emitir `⚠️ DoD de la etapa implement no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic` y continuar sin validación DoD IMPLEMENT.

Se carga **solo** ese archivo: sus criterios son todas sus líneas `- [ ]`. Es el quality gate del Paso 11a antes de escribir `IMPLEMENT/DONE`.

## Reglas

### Estados

| Momento | status | substatus |
|---|---|---|
| Entrada: planificación aprobada por story-analyze | `PLAN` | `DONE` |
| Entrada: rework devuelto por story-code-review o story-verify (señal: `fix-directives.md`) | `IMPLEMENT` | `TODO` |
| Entrada: reanudación (ciclo interrumpido o DoD con ❌) | `IMPLEMENT` | `IN-PROGRESS` |
| Arranque (0c.4) | `IMPLEMENT` | `IN-PROGRESS` |
| Cierre sin DoD-ERRORs (11c) | `IMPLEMENT` | `DONE` |
| Cierre con DoD-ERRORs (11c) | `IMPLEMENT` | `IN-PROGRESS` |

Cualquier otro par de entrada se rechaza en 0c.2.

### Comportamiento

- Primero las pruebas, luego el código: cada punto funcional tiene sus casos de prueba y la prueba falla antes de hacerla pasar.
- Historias de nueva funcionalidad: los tests preexistentes no se rompen.
- Historias de refactorización: los tests pueden cambiar si los criterios de aceptación no cambian y siguen pasando.
- Con criterios DoD `❌`, la historia queda en `IMPLEMENT/IN-PROGRESS`; `IMPLEMENT/DONE` exige DoD sin `❌` y pruebas en verde.
- El Paso 4 genera archivos de prueba estáticos (sin servidor, base de datos ni servicios); el Paso 5 los ejecuta y puede fallar por infraestructura.
- Guían el ciclo `sddf.config.yaml` (qué skills) y `testcases.md` (qué casos). `tasks.md` no se lee en el ciclo TDD, tampoco en rework: solo lo recorre la vía `kind: docs` (0c.1b).
- Las reglas de rework son deterministas: 6b compara solo la columna `Dimensión`; la Consolidación de alcance compara rutas normalizadas con `$WHITELIST_PATHS`; en `--auto` ninguna pide confirmación.
- Nunca crear, modificar ni eliminar `fix-directives.md` (sus escritores son `story-code-review` y `story-verify`, ADR-0025).
- Nunca revertir archivos: solo sugerir `git diff --` / `git checkout --`.

### Redacción de implement-report.md

1. Presupuesto ≤ 100 líneas: si se supera, acortar `## Notas` y las observaciones del DoD; nunca omitir una fila de hallazgo, de archivo fuera de lista ni de archivo nuevo.
2. Remitir a hallazgos por `#`, a criterios por `AC-n` y a casos por `TC-NN`; no copiar texto de `fix-directives.md`, `story.md`, `design.md` ni `testcases.md`.
3. Detallar solo fases fallidas o no ejecutadas, hallazgos sin evidencia y criterios DoD `⚠️`/`❌`; lo superado, en el conteo de su sección.
4. No pegar la salida de los comandos: comando, exit code y una línea de resultado.
5. No añadir secciones fuera del contrato del Paso 11b ni copiar sus comentarios.

### Procedimiento — Consolidación de alcance (solo rework)

Lo invocan los Pasos 4 (RED), 9 (GREEN) y 10 (REFACTOR) al cerrar su bucle de generators, **solo con `$REWORK_MODE = true`**: fuera de rework no se ejecuta (sin `git status`, mensajes ni registros). Compara rutas normalizadas; nunca interpreta el contenido de los archivos.

- **Snapshots:** antes del bucle de la fase, `$SNAPSHOT_BEFORE = git status --porcelain` en la raíz del repositorio; después, `$SNAPSHOT_AFTER`. Toda ruta (snapshots, `results.json`, `$WHITELIST`) se normaliza: relativa a la raíz, separador `/`, sin `./` inicial ni sufijo `:línea`.
- **Sin control de versiones:** si `git` no está disponible o no es un repositorio (se comprueba una vez, antes del primer snapshot), emitir el aviso, omitir los snapshots y calcular los conjuntos solo con el autoinforme de los `results.json`:
  ```
  [WARN] Sin control de versiones — el alcance se evalúa solo con el autoinforme de los generators
  ```
- **Delta:** solo las rutas cuyo estado cambió entre los snapshots: `??` o `A ` ⇒ nuevo; ` M`, `MM`, `AM` o `RM` ⇒ modificado.
- **Conjuntos:** `$PHASE_NEW = delta.nuevos ∪ files_generated` y `$PHASE_MODIFIED = delta.modificados ∪ files_modified`, con la unión de los `results.json` de la fase (campo ausente ⇒ `[]`).
- **`Rutas permitidas`:** `$WHITELIST_PATHS = { normalizar(e.path) | e ∈ $WHITELIST ∧ "solo lectura" ∉ e.note }`: se excluye toda entrada cuya nota contiene `solo lectura`. Conjunto deduplicado, igualdad exacta de rutas (sin globs ni directorios); `$WHITELIST` `[]` o `null` ⇒ `∅` (todo lo modificado queda fuera; nunca es error).
- **Fuera de alcance:** `$OUT_OF_SCOPE = $PHASE_MODIFIED \ $WHITELIST_PATHS`. Los archivos nuevos nunca piden confirmación ni `[WARN]`: cada uno solo suma `$NEW_FILES_LOG += {fase, archivo, origen}`.
- **Origen:** `{skill}` en RED (el `test_generator` que lo reporta) y `{skill}/{capa}` en GREEN/REFACTOR (p. ej. `skill-master/monolithic`); si solo aparece en el delta de git, el único generator de la fase, o `desconocido` si hubo varios.

Ramas:

- `$OUT_OF_SCOPE = ∅`: no emitir nada y continuar.
- `$OUT_OF_SCOPE ≠ ∅` en `interactive`: mostrar una línea `   · {archivo}  ← {origen}` por archivo fuera de lista (ni los de la lista blanca ni los nuevos) y preguntar:
  ```
  ⚠️ Archivos modificados fuera de la lista blanca ({fase}):
     · {archivo}  ← {origen}

  ¿Aceptar estos cambios fuera de la lista blanca? (s/n)
  ```
  - `s` o Enter: por archivo, `$OUT_OF_SCOPE_LOG += {fase, archivo, origen, resolución: "confirmado (interactivo)"}`; la fase continúa.
  - `n`: emitir y terminar sin error, sin los pasos ni las fases siguientes y sin escribir `story.md` (queda en `IMPLEMENT/IN-PROGRESS`); los archivos no se revierten:
    ```
    🛑 Ciclo TDD detenido en Fase {fase}: cambios fuera de la lista blanca rechazados por el usuario
       · {archivo}  ← {origen}

       Revisa los cambios con:  git diff -- {archivo_1} {archivo_2}
       Revierte con:            git checkout -- {archivo_1} {archivo_2}
    ```
  - Otra entrada: repetir la pregunta una vez; si vuelve a ser inválida, actuar como `n`.
- `$OUT_OF_SCOPE ≠ ∅` en `auto`: sin prompt; emitir (`{N}` = `|$OUT_OF_SCOPE|`), registrar por archivo `resolución: "registrado (--auto)"` y continuar:
  ```
  [WARN] {N} archivo(s) fuera de la lista blanca en Fase {fase} — registrados en implement-report.md
     · {archivo}  ← {origen}
  ```

`$OUT_OF_SCOPE_LOG: [{fase, archivo, origen, resolución}]` y `$NEW_FILES_LOG: [{fase, archivo, origen}]` se inicializan en 0c.3 y acumulan las tres fases; 11b los vuelca en `### Archivos fuera de lista blanca` y 11e cuenta `|$OUT_OF_SCOPE_LOG|` en `out_of_scope_files`.

### Contrato con los subagentes

| Fase | Campos del bundle y del bloque de contexto | Escribe en |
|---|---|---|
| RED (Paso 4) | `story_id`, `testcases_path`, `story_path`, `design_path`, `rework_round`, `fix_directives_path`, `whitelist`; más `e2e_context` (`framework`, `base_path`, `features_path`, `steps_path`, `pages_path`, `support_path`, o `null`) solo para el tipo `e2e` | `.tmp/story-implement/{story_id}/{tipo}/results.json` |
| GREEN (Paso 9) / REFACTOR (Paso 10) | `story_id`, `phase`, `layer`, `test_files`, `story_path`, `design_path`, `rework_round`, `fix_directives_path`, `whitelist` | `.tmp/story-implement/{story_id}/green/{layer}/results.json` / `.tmp/story-implement/{story_id}/refactor/{layer}/results.json` |

- **Valores:** `story_id` = `{story_id}` en RED y `$RED_STORY_ID` en GREEN/REFACTOR; `testcases_path`, `story_path` y `design_path` = `$TESTCASES_PATH`, `$STORY_PATH` y `$DESIGN_PATH` (Paso 3; en GREEN/REFACTOR, `{$STORY_DIR}/story.md` y `{$STORY_DIR}/design.md`); `e2e_context` = `$E2E_CONTEXT` (Paso 1); `phase` = `GREEN` o `REFACTOR`; `layer` = la capa; `test_files` = `$RED_FILES_GENERATED`; los campos de rework, de 0c.3.
- **`e2e_context: null`** (sección ausente en el YAML): el subagente detecta el framework E2E del proyecto (scripts de `package.json`, `cucumber.js`, `playwright.config.ts`, `cypress.config.ts`) y respeta su estructura de directorios.
- **Invocación (ADR-0002):** `Read` de `$CLI_ROOT/skills/{skill}/SKILL.md` → `Agent` con `subagent_type: general-purpose` y prompt = SKILL.md íntegro + bloque de contexto → `results.json` en `.tmp/` → `Read` de resultados. Nunca se pasa el contexto heredado. Los generadores viven en `$CLI_ROOT/skills/` para conservar su invocación directa.
- **Campos de rework:** `rework_round`, `fix_directives_path` y `whitelist` van siempre, con los valores de 0c.3 en rework y `null` fuera (forma fija: un generator nunca distingue «ausente» de `null`); `whitelist` es `[{path, note}]`, o `[]` si la sección faltaba o no tiene viñetas.
- **Bloque de contexto:** una línea `- <campo>: <valor>` por campo de la fila de su fase, en ese orden; la línea `Salida esperada …` va siempre (todas las fases, tipos y modos):
  ```
  Contexto de invocación:
  - <campo>: <valor>
  - Salida esperada en results.json: status, message, files_generated, files_modified
  ```
- **Instrucción de rework:** solo con `$REWORK_MODE = true`, el bloque termina con el párrafo de su fase; fuera de rework no menciona rework.
  ```
  Instrucción de rework (RED): genera únicamente los tests que cubren los hallazgos de la tabla "Instrucciones de corrección" de {fix_directives_path}; no regeneres tests existentes que ya pasan.
  ```
  ```
  Instrucción de rework (GREEN/REFACTOR): aplica solo la "Acción requerida" de cada hallazgo de {fix_directives_path}; limita los cambios a los archivos de whitelist; reporta en files_modified todo archivo tocado. Si whitelist es [], no hay alcance declarado: reporta en files_modified todo archivo tocado; story.md es la referencia del criterio, nunca un destino.
  ```
- **`results.json`:** `{"status": "ok" | "error", "message"?: "<texto>", "files_generated": ["<ruta>"], "files_modified"?: ["<ruta>"]}`; `files_modified` ausente ⇒ `[]`. En rework el orquestador lo une al delta de `git status --porcelain` (Consolidación de alcance): un generator que omite `files_modified` no anula la barrera de alcance.

---

## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

Resuelve `CLI_ROOT` (directorio de skills del runtime) solo para localizar los generadores declarados y el seed del template de épica.

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.

### Paso 0b — Parsear flags de invocación e inicializar `$EXEC_MODE`

`--auto` presente ⇒ `$EXEC_MODE = auto`; ausente ⇒ `$EXEC_MODE = interactive` (predeterminado).
Emitir: `[INFO] Modo de ejecución: {$EXEC_MODE}`
`$EXEC_MODE` vive en memoria: no se persiste ni se pasa a los subagentes.

### Paso 0c — Gate de estado, detección de modo y arranque

Se ejecuta antes de leer `sddf.config.yaml`: la historia debe ser implementable antes de validar la configuración. Sus variables viven en memoria y las reutilizan los Pasos 3, 4, 6, 9, 10 y 11.

#### 0c.1 — Resolver `$STORY_DIR`

Glob `changes/{story_id}-*/story.md` (con guion: `STORY-15` no casa `STORY-150-…`); la primera coincidencia da `$STORY_DIR`, que usan los pasos siguientes sin repetir el glob. Nunca se consulta el layout legado ni `changes/archive/`. Sin coincidencia, detener:
```
❌ No se encontró la historia {story_id} en changes/

Verifica el ID o ejecuta /epic-generate-stories para generar la historia desde su épica.
```

#### 0c.1b — Vía ligera (kind: docs)

Leer `kind` de `story.md` y registrar `$STORY_KIND`. Solo el literal `docs` activa esta vía; ausente, vacío u otro valor sigue por 0c.2 sin mensajes nuevos. Con `docs`, mostrar:

```text
ℹ️ kind: docs (ADR-0024): vía ligera sin fase RED ni pruebas generadas — se delega en /story-implement-tasks <story_id>
```

Invocar `story-implement-tasks` con `story_id` en esta misma sesión (composición inline, como story-plan), tras leer sus instrucciones: modo Agent con `$EXEC_MODE = auto`, modo manual en otro caso; sin subagente, bundle ni canal `.tmp/`.
El skill compuesto es dueño de precondiciones, falta de `tasks.md` (se detiene antes de escribir), rework, implementación, comandos de verificación («Verificación por tarea» de `implement-report.md`), estados, checklist de épica y reporte.
Este camino no ejecuta 0c.2 a 11e ni escribe `story.md`, `.tmp/story-implement/`, `red-phase-status.json` ni `cycle-status.json`, ni lee `sddf.config.yaml › implement`.
Conservar sus errores y bloqueos sin afirmar éxito; con la implementación completa, mostrar y terminar:

```text
→ Vía ligera completada por /story-implement-tasks — ver <$STORY_DIR>/implement-report.md
```

#### 0c.2 — Gate de estado

Leer `status` y `substatus` del frontmatter de `$STORY_DIR/story.md`; si falta alguno, tratarlos como `status: SPECIFY` / `substatus: TODO`. Solo se admiten las tres entradas de `### Estados`. Cualquier otro par se detiene **sin escribir nada** (ni `story.md`, ni `.tmp/`, ni código) y sin invocar subagentes:
```
❌ La historia {story_id} no está en un estado válido para implementar

   Estado actual: status: {status} / substatus: {substatus}
    Estados admitidos:
      · PLAN/DONE                 (planificación aprobada por story-analyze)
      · IMPLEMENT/TODO            (rework devuelto por story-code-review o story-verify; señal de correcciones: fix-directives.md)
      · IMPLEMENT/IN-PROGRESS     (reanudación de un ciclo interrumpido o con DoD pendiente)

    → Si la historia aún no está planificada, ejecuta /story-plan {story_id}
```
Ejemplos: `Estado actual: status: CODE-REVIEW / substatus: DONE`; `Estado actual: status: PLAN / substatus: IN-PROGRESS`; sin campos, `Estado actual: status: SPECIFY / substatus: TODO`. Una historia aprobada solo vuelve por un rechazo de `story-code-review` o `story-verify` (`IMPLEMENT/TODO`).

Con una entrada admitida, registrar `$ENTRADA_STATUS` y `$ENTRADA_SUBSTATUS` (`IMPLEMENT/TODO` e `IMPLEMENT/IN-PROGRESS` comparten `status`).
- `IMPLEMENT/TODO` no activa el rework por sí solo: lo decide 0c.3 por `fix-directives.md`; sin ese archivo, ciclo TDD completo.
- `IMPLEMENT/IN-PROGRESS` (ciclo interrumpido o DoD con `❌`): no se consultan `red-phase-status.json` ni `cycle-status.json` para saltar fases; el ciclo se re-ejecuta completo.

#### 0c.3 — Detección de modo rework

`$REWORK_MODE = true` **si y solo si** existe `$STORY_DIR/fix-directives.md`: ni el estado de `story.md` ni `verify-report.md` (aunque tenga fallos) lo activan. En rework, leer `fix-directives.md` (solo lectura) y registrar:

| Variable | Origen | Regla |
|---|---|---|
| `$FIX_DIRECTIVES_PATH` | ruta del archivo | `$STORY_DIR/fix-directives.md` |
| `$REWORK_ROUND` | `round` del frontmatter | entero ≥ 1; ausente o no entero ≥ 1 (p. ej. `abc`) ⇒ `1`; **nunca se escribe de vuelta** |
| `$REWORK_ORIGIN` | `based-on` del frontmatter | `code-review-report.md` ⇒ `/story-code-review`; `verify-report.md` ⇒ `/story-verify`; otro valor o ausente ⇒ `null` y `[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido`, y se continúa. Solo cambia la línea `Origen:` de 0c.4, no el modo ni 6b |
| `$REWORK_MAX_SEVERITY` | `max-severity` del frontmatter | tal cual; ausente ⇒ `null` |
| `$REWORK_FINDINGS` | tabla de `## Instrucciones de corrección` | filas con `#` numérico; columnas `#`, `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo`, `Acción requerida`; `H` = filas. Ausente o ilegible ⇒ `[]` y `[WARN] fix-directives.md sin tabla de hallazgos legible — continuando con 0 hallazgo(s)` |
| `$WHITELIST` | `## Lista blanca de archivos permitidos para modificar` | por cada línea `- ` hasta el siguiente `##`: `{ "path": primera ruta entre acentos graves, "note": resto de la viñeta }`, con la nota sin interpretar (p. ej. `hallazgo #2 · **solo lectura**: …`); las líneas sin viñeta se ignoran, no las viñetas que las siguen; `W` = entradas |

- Sin la sección de lista blanca: `$WHITELIST = []` y emitir `[WARN] fix-directives.md sin lista blanca — los generators recibirán whitelist vacía`.
- Sección sin viñetas: `$WHITELIST = []` sin aviso; no hay alcance declarado y la Consolidación de alcance trata todo archivo modificado como fuera de la lista (ADR-0025).
- Ningún fallo de parseo detiene la ejecución: `[WARN]` y valores vacíos.

Fuera de rework, `$REWORK_ROUND`, `$REWORK_ORIGIN`, `$FIX_DIRECTIVES_PATH`, `$WHITELIST`, `$REWORK_FINDINGS` y `$REWORK_MAX_SEVERITY` son `null`. Con entrada `IMPLEMENT/TODO`, emitir sin detener ni leer `verify-report.md` (ciclo TDD completo):
```
[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md — se continúa sin modo rework (la única señal de rework es fix-directives.md)
```

En ambos modos, inicializar `$OUT_OF_SCOPE_LOG = []` y `$NEW_FILES_LOG = []`. Los campos de rework viajan según `### Contrato con los subagentes`; `rework_round` también va en `red-phase-status.json` (Paso 6) y `cycle-status.json` (11e).

#### 0c.4 — Arranque

Escribir en el frontmatter de `$STORY_DIR/story.md`: con entrada `IMPLEMENT/IN-PROGRESS`, solo `updated: {YYYY-MM-DD}`; con `PLAN/DONE` o `IMPLEMENT/TODO`, `status: IMPLEMENT`, `substatus: IN-PROGRESS` y `updated: {YYYY-MM-DD}`.

Mostrar el bloque de inicio, siempre antes de la Fase RED:
```
🚀 Iniciando implementación para: {story_id}
   Directorio: {$STORY_DIR}
   Estado: {PLAN/DONE | IMPLEMENT/TODO | IMPLEMENT/IN-PROGRESS} ✓  → IMPLEMENT/IN-PROGRESS
   Modo: {🔁 Modo rework (ronda {N}) — {H} hallazgo(s) bloqueante(s), {W} archivo(s) en lista blanca | ciclo TDD completo}
   Origen: {gate} ({based-on})      ← solo en modo rework
```
- `Estado`: `Estado: PLAN/DONE ✓  → IMPLEMENT/IN-PROGRESS` (inicial), `Estado: IMPLEMENT/TODO ✓  → IMPLEMENT/IN-PROGRESS` (rework) o `Estado: IMPLEMENT/IN-PROGRESS ✓  → IMPLEMENT/IN-PROGRESS` (reanudación).
- `Modo`: en rework, `Modo: 🔁 Modo rework (ronda {N}) — {H} hallazgo(s) bloqueante(s), {W} archivo(s) en lista blanca` (lista vacía ⇒ `0 archivo(s) en lista blanca`); fuera de rework, `Modo: ciclo TDD completo`, sin mencionar rework.
- `Origen` (solo en rework, tras `Modo`): `Origen: /story-code-review (code-review-report.md)`, `Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify` u `Origen: desconocido`, según `$REWORK_ORIGIN`.

Si los Pasos 1–2 detienen la ejecución por configuración inválida, `story.md` queda en `IMPLEMENT/IN-PROGRESS`, que el gate admite: basta corregirla y volver a ejecutar `/story-implement {story_id}`.

---

### Paso 1 — Leer configuración de test_generators

Leer `<REPO_ROOT>/sddf.config.yaml`. Si no existe, detener:
```
❌ sddf.config.yaml no encontrado

Verifica que el archivo existe o ejecuta /sddf-init para inicializar el entorno.
```
Extraer `implement.test_generators` y `implement.e2e_context` (opcional; ausente ⇒ `$E2E_CONTEXT = null`).
- Sin sección `implement` o con `test_generators` vacío: emitir `[WARN] No hay test_generators configurados en sddf.config.yaml — Fase RED sin generación de pruebas` y seguir hasta la confirmación RED sin invocar subagentes.
- Tipo activo sin campo `skill`: emitir `[WARN] Sin skill declarado para tipo '<tipo>' — omitiendo ese tipo`.

### Paso 2 — Validar existencia de skills declarados (fail-fast)

Antes de invocar ninguno, comprobar con Glob `$CLI_ROOT/skills/{entry.skill}/SKILL.md` de cada entry de `test_generators`:
- Ausente con `required: true`: detener sin generar ningún archivo de prueba:
  ```
  ❌ Skill '<nombre>' declarado en sddf.config.yaml no encontrado en $CLI_ROOT/skills/

  Verifica el nombre del skill en sddf.config.yaml o instálalo antes de continuar.
  ```
- Ausente con `required: false`: emitir `[WARN] Skill '<nombre>' no encontrado — omitiendo tipo '<tipo>'` y marcar la entry como omitida.

### Paso 3 — Resolver artefactos de especificación

En `$STORY_DIR`, sin repetir el glob:

| Prioridad | Artefacto | Acción |
|-----------|-----------|--------|
| 1 | `testcases.md` existe | Usarlo como fuente primaria |
| 2 | `testcases.md` ausente | `⚠️ testcases.md no encontrado — generando pruebas desde story.md y design.md` |
| 3 | `story.md` o `design.md` ausentes (fallback) | `❌ Artefactos de especificación insuficientes (falta story.md y/o design.md)` + detener |

Registrar `$TESTCASES_PATH` (`null` en fallback), `$STORY_PATH` y `$DESIGN_PATH`.
`testcases.md`, si existe, es la fuente canónica y excluyente de casos (todos los tipos, ya tipificados por `story-testcases`): no se releen `story.md` ni `design.md` para derivar más, y cada generador filtra los casos de su tipo.
En rework la resolución no cambia: el acotamiento a los hallazgos viaja en la Instrucción de rework, no en el bundle.

### Paso 4 — Invocar skills de generación en orden

Solo tres condiciones justifican no invocar un test_generator: `skill: "none"` en el YAML; `required: false` con el skill ausente de `$CLI_ROOT/skills/`; o `status: error` del subagente.
No son motivos válidos: «el tipo e2e requiere servidor» (este paso solo genera archivos), «el test se genera en una tarea de `tasks.md`» (no guía el ciclo), «hay un bloqueador de infraestructura en otro tipo» (cada tipo es independiente), «el servidor de la demo no está disponible» (ejecutar es el Paso 5) ni «estamos en rework» (el acotamiento viaja en la Instrucción de rework).
No invocar sin condición válida un generator `required: true` con `skill != "none"` es un error del orquestador (ver la validación post-escritura del Paso 6).

Inicializar `$RED_FILES_GENERATED = []`, `$RED_FILES_MODIFIED = []` y `$RED_GENERATORS_INVOKED = []`. En rework, tomar `$SNAPSHOT_BEFORE` antes del primer generator (o emitir el `[WARN] Sin control de versiones …`).

Para cada entry no omitida, en el orden del YAML:
1. Mostrar `[{tipo}] → invocando {skill}...`
2. Invocar el skill según `### Contrato con los subagentes`, fila RED (`e2e_context` solo para el tipo `e2e`).
3. Con `status: error`, detener sin invocar los siguientes:
   ```
   ❌ El skill '{skill}' retornó error durante la Fase RED — deteniendo ejecución

   Error: {message}
   ```
4. Con `status: ok`: sumar `files_generated` a `$RED_FILES_GENERATED` y `files_modified` (ausente ⇒ `[]`; en rework un generator puede ampliar un archivo de pruebas existente) a `$RED_FILES_MODIFIED`, mostrar `[{tipo}] ✓ {N} archivo(s) generado(s), {M} modificado(s)` y añadir el tipo a `$RED_GENERATORS_INVOKED`.

Al cerrar el bucle, en rework: tomar `$SNAPSHOT_AFTER` y ejecutar la Consolidación de alcance con `fase = RED` y origen `{skill}`. Una detención por `n` ocurre aquí, antes del Paso 5.

### Resolución del comando de prueba

Subrutina de los Pasos 5 (RED), 9b (GREEN) y 10 (no-regresión de REFACTOR), invocada con su `{fase}` y el `{tipo}`.
El comando sale siempre de `verify.{type}`; `defaults` solo aporta `delivery-model`.
Clasificación: decide la primera condición que se cumple:

| Condición | Resultado | Motivo registrado |
|---|---|---|
| No existe `verify.{type}` | no ejecutado | `tipo sin configurar en verify` |
| `required` ≠ `true` | no ejecutado | `required: false` |
| `command: manual` | no ejecutado | `command: manual` |
| Ni `command` ni `command_template` | no ejecutado | `sin command ni command_template` |
| El comando o la plantilla contiene `{{test_file_path}}` y el tipo no generó ni modificó archivos de prueba en RED | no ejecutado | `plantilla sin archivos de prueba` |
| El comando o la plantilla contiene `{{test_file_path}}` y hay archivos | ejecutable: se sustituye el marcador por esos archivos (`files_generated ∪ files_modified` del `results.json` del tipo, separados por espacio) | — |
| Otro caso | ejecutable tal cual | — |

- El marcador `{{test_file_path}}` se busca en `command_template` y en `command`. Los tipos sin clave en `verify` (`api`, `store`) caen en la primera fila.
- Clave legada: si `verify.{type}` no existe pero el comando del tipo está bajo `defaults`, no ejecutarlo y emitir una sola vez por ejecución:
  ```
  [WARN] sddf.config.yaml declara defaults.{type}.command (esquema anterior): muévelo a verify.{type}
  ```
- Tipo no ejecutado: emitir en cada fase, registrar en `$TEST_RUNS` y continuar; no bloquea la fase ni el ciclo:
  ```
  [WARN] Tipo '{tipo}' no ejecutado en {fase} — {motivo}
  ```
- Tipo ejecutable: ejecutar el comando, con el marcador sustituido, en la raíz del proyecto y registrar en `$TEST_RUNS` `{fase, tipo, resultado: ok|fail, exit: N}`. RED espera exit `≠ 0` y GREEN y REFACTOR `0`. `$TEST_RUNS` alimenta `## Ciclo TDD` del reporte.

### Paso 5 — Confirmar estado RED

Para cada tipo generado, aplicar la Resolución del comando de prueba con `{fase} = RED`:
- No ejecutado: su `[WARN]`; la confirmación RED de ese tipo queda omitida.
- Exit ≠ 0: `✅ Tests en estado rojo (fallan correctamente) — tipo: {tipo}`
- Exit = 0: `⚠️ Los tests PASAN sin implementación — verificar que los tests sean correctos`

En rework la confirmación no cambia. `files_generated: []` no es error aquí: la regla de RED sin tests nuevos es del Paso 6b.

### Paso 6 — Escribir output intermedio

Escribir `.tmp/story-implement/{story_id}/red-phase-status.json`:

```json
{
  "story_id": "{story_id}",
  "generators_invoked": ["unit", "e2e"],
  "generators_skipped": ["eval"],
  "files_generated": ["ruta/al/test.spec.js"],
  "files_modified": ["ruta/al/test-existente.spec.js"],
  "red_confirmed": true,
  "rework_round": {$REWORK_ROUND},
  "rework_evidence": "n/a",
  "timestamp": "{ISO timestamp}"
}
```

- `files_generated` = `$RED_FILES_GENERATED`; `files_modified` = `$RED_FILES_MODIFIED`, siempre presente (`[]` sin modificaciones).
- `rework_round` = `$REWORK_ROUND`, `null` fuera de rework.
- `rework_evidence` empieza en `"n/a"`; el Paso 6b lo reescribe en rework.
- Es la precondición de la Fase GREEN (Paso 7).

#### Validación post-escritura — Omisiones inválidas

Si una entry de `generators_skipped` tiene en `implement.test_generators` `required: true` y `skill != "none"`, detener sin Pause-1 ni Paso 7:
```
❌ ERROR: El test_generator de tipo '{tipo}' (skill: '{skill}') está declarado como
   required:true en sddf.config.yaml pero fue omitido sin una condición válida.

Condiciones válidas de omisión:
  · skill: "none" en el YAML
  · required: false + skill no existe en $CLI_ROOT/skills/

Acción requerida:
  a) Volver al Paso 4 e invocar el skill '{skill}' para el tipo '{tipo}'
  b) O cambiar required: false en sddf.config.yaml si la omisión es intencional permanente
```

### Paso 6b — Gate de evidencia en rework

Se evalúa una vez al cerrar RED (tras la Consolidación de alcance y la validación post-escritura), sobre el agregado de los `test_generators`. Decide si hay tests; la barrera de alcance decide dónde se tocó.

- Fuera de rework: `rework_evidence` queda en `"n/a"`, sin mensajes.
- `$RED_TEST_FILES = $RED_FILES_GENERATED ∪ $RED_FILES_MODIFIED`: un archivo de pruebas modificado cuenta igual que uno nuevo.
- Con `|$RED_TEST_FILES| > 0`: reescribir `"rework_evidence": "ok"` y continuar sin mensaje.
- Con `|$RED_TEST_FILES| = 0`: aplicar **`Lectura de dimensiones`** sobre `$REWORK_FINDINGS`: localizar por nombre la columna `Dimensión` y recoger sus valores (trim, sin acentos graves) en el conjunto `$FIX_DIRECTIVES_DIMENSIONS`. Solo cuenta esa columna (ni `Hallazgo`, ni `Acción requerida`, ni `Severidad`); tabla ausente, ilegible o sin `Dimensión` ⇒ conjunto vacío. Decidir en orden:
  1. Conjunto vacío (fallar cerrado): reescribir `"rework_evidence": "error"`, emitir y detener sin Pause-1 ni Paso 7 (`story.md` queda en `IMPLEMENT/IN-PROGRESS`):
     ```
     ❌ fix-directives.md sin tabla "Instrucciones de corrección" legible — no se puede evaluar la evidencia del rework

     Un rework sin tabla de hallazgos legible no es ejecutable. Regenera fix-directives.md con /story-code-review {story_id}.
     ```
  2. Contiene `requirements-coverage`: reescribir `"rework_evidence": "error"`, emitir y detener sin Pause-1, Paso 7 ni code_generators; `(#N, #M)` = columna `#` de esas filas:
     ```
     ❌ Rework sin evidencia: la Fase RED no generó ni modificó archivos de prueba y fix-directives.md contiene hallazgos requirements-coverage (#N, #M)

     Un criterio de aceptación no cubierto siempre es testeable. Añade los tests que demuestran la cobertura o revisa los test_generators de sddf.config.yaml.
     ```
  3. Cualquier otro conjunto, incluidas dimensiones desconocidas (sin mensaje de «dimensión desconocida»): reescribir `"rework_evidence": "warning"`, emitir y continuar; `{lista}` = valores separados por `, ` en el orden de la tabla (p. ej. `dimensiones presentes: code-quality, integration-architecture, DoD-CODE-REVIEW`):
     ```
     ⚠️ Rework sin tests nuevos: la Fase RED no generó ni modificó archivos de prueba; dimensiones presentes: {lista} — continuando con la Fase GREEN
     ```

El valor final (`ok`, `warning`, `error` o `n/a`) queda en `red-phase-status.json`; el Paso 7 lo lee en una reanudación.

### Pause-1 — Confirmación interactiva antes de Fase GREEN

Con `$EXEC_MODE = auto`, omitir sin mostrar nada. En `interactive`, mostrar:
```
📋 Fase RED completada
   · Tipos generados: {$RED_GENERATORS_INVOKED}
   · Tests en rojo: ✅ (confirmado) / ⚠️ (sin confirmar)

¿Continuar con la Fase GREEN? (s/n)
```
- `s` o Enter: Paso 7.
- `n`: emitir `🛑 Ciclo TDD pausado por el usuario tras Fase RED` y terminar sin error.
- Otra entrada: repetir la pregunta una vez; si vuelve a ser inválida, actuar como `n`.

### Paso 7 — Verificar precondición RED (Fase GREEN)

Leer `.tmp/story-implement/{story_id}/red-phase-status.json`; cada fallo detiene la ejecución:
- No existe:
  ```
  ❌ Precondición RED no cumplida: .tmp/story-implement/{story_id}/red-phase-status.json no encontrado

  Ejecuta story-implement primero para completar la Fase RED antes de continuar con GREEN.
  ```
- `red_confirmed: false`:
  ```
  ❌ Precondición RED no cumplida: red_confirmed es false en red-phase-status.json

  La Fase RED no fue confirmada correctamente. Revisa los archivos de prueba generados.
  ```
- `rework_evidence: "error"`, sin invocar code_generators ni modificar `story.md`:
  ```
  ❌ Precondición RED no cumplida: rework_evidence es error en red-phase-status.json

  La Fase RED del rework no aportó evidencia (ver Paso 6b). Añade los tests que cubren los hallazgos requirements-coverage y re-ejecuta /story-implement {story_id}.
  ```

Si no, registrar `$RED_STORY_ID` (`story_id`), `$RED_FILES_GENERATED`, `$RED_FILES_MODIFIED` (ausente ⇒ `[]`) y `$RED_GENERATORS_INVOKED`. `rework_round` es informativo: no sobrescribe `$REWORK_ROUND` ni invalida la precondición; `rework_evidence` ausente, `"n/a"`, `"ok"` o `"warning"` tampoco.
Mostrar: `[INFO] Precondición RED verificada — story_id: {$RED_STORY_ID}, {N} archivo(s) de prueba`

### Paso 8 — Leer y validar code_generators

Extraer `implement.code_generators` como lista del `sddf.config.yaml` ya cargado. Si no existe o está vacía, detener:
```
❌ implement.code_generators no declarado o vacío en sddf.config.yaml

Añade la sección code_generators bajo implement en sddf.config.yaml.
```
Inicializar `$CODE_GENERATORS_VALID = []` y `$CODE_GENERATORS_SKIPPED = []`. Para cada entry `{layer, skill, required}`, en el orden del YAML:
1. `skill == "none"`: emitir `[INFO] Capa '{layer}': skill none — omitiendo` y añadir `{layer}` a `$CODE_GENERATORS_SKIPPED`.
2. Skill ausente (Glob `$CLI_ROOT/skills/{skill}/SKILL.md`) con `required: true`: detener:
   ```
   ❌ Skill '{skill}' (capa '{layer}') declarado como code_generator no encontrado en $CLI_ROOT/skills/

   Verifica el nombre del skill en sddf.config.yaml o instálalo antes de continuar.
   ```
3. Skill ausente con `required: false`: emitir `[WARN] Skill '{skill}' (capa '{layer}') no encontrado — omitiendo capa` y añadir `{layer}` a `$CODE_GENERATORS_SKIPPED`.
4. Skill presente: añadir la entry a `$CODE_GENERATORS_VALID`.

Con `$CODE_GENERATORS_VALID` vacío, emitir `[WARN] Ningún code_generator activo — Fases GREEN y REFACTOR sin invocación de skills` y continuar (no es error).
Mostrar: `[INFO] code_generators resueltos: {N} activo(s), {M} omitido(s)`

### Paso 9 — Fase GREEN: invocar code_generators

Inicializar `$GREEN_FILES_GENERATED = []`, `$GREEN_FILES_MODIFIED = []` y `$GREEN_LAYERS_OK = []`. En rework, tomar `$SNAPSHOT_BEFORE` antes de la primera capa.

Para cada entry de `$CODE_GENERATORS_VALID`, en el orden del YAML:
1. Mostrar `[GREEN/{layer}] → invocando {skill}...`
2. Invocar el skill según `### Contrato con los subagentes`, fila GREEN, con `phase: GREEN`.
3. `status: error` con `required: true`: detener sin las capas restantes, sin REFACTOR y sin modificar `story.md`:
   ```
   ❌ Fase GREEN fallida: skill '{skill}' (capa '{layer}') retornó error

   Error: {message}
   Sugerencia: revisa el código generado manualmente o ajusta la configuración del skill.
   ```
4. `status: error` con `required: false`: emitir y seguir con la siguiente capa:
   ```
   [WARN] Capa '{layer}' falló en GREEN — continuando con capas restantes
   Error: {message}
   ```
5. `status: ok`: sumar `files_generated` a `$GREEN_FILES_GENERATED` y `files_modified` (ausente ⇒ `[]`; en rework las correcciones llegan como modificaciones) a `$GREEN_FILES_MODIFIED`, añadir `{layer}` a `$GREEN_LAYERS_OK` y mostrar `[GREEN/{layer}] ✓ {N} archivo(s) de producción generado(s), {M} modificado(s)`.

Al cerrar las capas, en rework: tomar `$SNAPSHOT_AFTER` y ejecutar la Consolidación de alcance con `fase = GREEN` y origen `{skill}/{layer}`. Una detención por `n` ocurre aquí, antes de la línea siguiente y del Paso 9b, sin modificar `story.md`.
Mostrar: `[GREEN] ✓ {N} archivo(s) de producción generado(s) en {M} capa(s) ({$GREEN_LAYERS_OK})`

### Paso 9b — Confirmar estado GREEN (tests en verde)

Para cada tipo de `$RED_GENERATORS_INVOKED`, aplicar la Resolución del comando de prueba con `{fase} = GREEN`.
El prefijo de sus casos sale del tipo: `unit → UT` | `component → CT` | `integration → IT` | `api → API` | `e2e → E2E` | `eval → EV` | `store → ST`. Las casillas se actualizan solo en la sección `## Test Cases Progress for` de `testcases.md`; sin archivo o sin sección, se omite en silencio.
- No ejecutado: su `[WARN]`; dejar las casillas del tipo en `[ ]` (sin `[x]` ni `[!]`) y emitir `⚠️ testcases.md — casos de tipo {PREFIX} sin marcar: tipo no ejecutado`.
- Exit = 0: emitir `✅ Fase GREEN exitosa — tipo: {tipo} (tests pasan)`, cambiar `- [ ] {PREFIX}-` por `- [x] {PREFIX}-` y emitir `✅ testcases.md — {count} caso(s) de tipo {PREFIX} marcados como [x]`.
- Exit ≠ 0: cambiar `- [ ] {PREFIX}-` por `- [!] {PREFIX}-`, emitir `⚠️ testcases.md — {count} caso(s) de tipo {PREFIX} marcados como [!]` y detener sin REFACTOR ni modificar `story.md`:
  ```
  ❌ Fase GREEN fallida: el skill '{skill}' retornó error — los tests de tipo '{tipo}' no pasan

  Sugerencia: revisa el código generado en {archivos} y asegúrate de que satisface los tests.
  ```

### Pause-2 — Confirmación interactiva antes de Fase REFACTOR

Con `$EXEC_MODE = auto`, omitir sin mostrar nada. En `interactive`, mostrar:
```
📋 Fase GREEN completada
   · Archivos de producción generados: {N} ({$GREEN_FILES_GENERATED})
   · Tests: {resultado real — «todos pasan ✅» si cada tipo ejecutado pasó; los tipos no ejecutados se listan como «no ejecutadas — {lista de tipos}»}

¿Continuar con la Fase REFACTOR? (s/n)
```
- `s` o Enter: Paso 10.
- `n`: emitir `🛑 Ciclo TDD pausado por el usuario tras Fase GREEN` y terminar sin error.
- Otra entrada: repetir la pregunta una vez; si vuelve a ser inválida, actuar como `n`.

### Paso 10 — Fase REFACTOR: invocar code_generators y verificar no-regresión

Inicializar `$REFACTOR_FILES_GENERATED = []` y `$REFACTOR_FILES_MODIFIED = []`. En rework, tomar `$SNAPSHOT_BEFORE` antes de la primera capa.

Para cada entry de `$CODE_GENERATORS_VALID`, en el orden del YAML:
1. Mostrar `[REFACTOR/{layer}] → invocando {skill}...`
2. Invocar el skill según `### Contrato con los subagentes`, fila REFACTOR, con `phase: REFACTOR`.
3. `status: error` con `required: true`: detener sin modificar `story.md`:
   ```
   ❌ Fase REFACTOR fallida: skill '{skill}' (capa '{layer}') retornó error

   Nota: los tests siguen en verde (Fase GREEN fue exitosa). El refactor no se aplicó.
   ```
4. `status: error` con `required: false`: emitir `[WARN] Capa '{layer}' falló en REFACTOR — continuando con capas restantes` y seguir.
5. `status: ok`: sumar `files_generated` y `files_modified` (ausentes ⇒ `[]`) a `$REFACTOR_FILES_GENERATED` y `$REFACTOR_FILES_MODIFIED`.

Al cerrar las capas, en rework: tomar `$SNAPSHOT_AFTER` y ejecutar la Consolidación de alcance con `fase = REFACTOR` y origen `{skill}/{layer}`. Una detención por `n` ocurre aquí, antes de la no-regresión, sin modificar `story.md`.

No-regresión, en ambos modos: inicializar `$REFACTOR_VERIFICADO = false` y, para cada tipo de `$RED_GENERATORS_INVOKED`, aplicar la Resolución del comando de prueba con `{fase} = REFACTOR`:
- No ejecutado: su `[WARN]`; el tipo no cuenta como verificado.
- Ejecutable: fijar `$REFACTOR_VERIFICADO = true` y ejecutar el comando.
  - Exit = 0: `✅ Fase REFACTOR sin regresiones — tipo: {tipo}`
  - Exit ≠ 0: recopilar los tests fallidos, emitir, registrar `$REFACTOR_REGRESIONES = true` y seguir con los demás tipos sin modificar `story.md`:
    ```
    ⚠️ Fase REFACTOR introdujo regresiones: {N} tests que pasaban ahora fallan
       Tests regresados:
       · {test_1}
       · {test_2}
    ```

`$REFACTOR_REGRESIONES = false` solo si `$REFACTOR_VERIFICADO = true` y ningún tipo ejecutado regresó. Sin tipos ejecutables la no-regresión queda «no ejecutada» y no se marca `false` por vacuidad. `IMPLEMENT/DONE` exige `$REFACTOR_REGRESIONES = false`.

### Paso 11 — Transición de estado y output final

Solo si GREEN y REFACTOR terminaron sin errores ni regresiones (`$REFACTOR_REGRESIONES = false`); si no, la detención ya ocurrió en su paso.

#### 11a — Evaluar criterios DoD IMPLEMENT

Cargar los criterios según `## DoD aplicable` (todas las líneas `- [ ]`); sin archivo, emitir su aviso y continuar sin validación (DoD con `⚠️`). Para cada criterio:
- `✓` con evidencia positiva en los artefactos del ciclo (tests, código, sin errores reportados).
- `❌` con evidencia explícita de incumplimiento.
- `⚠️` cuando no se puede determinar con certeza (caso por defecto para ejecución manual de tests).
- Un criterio que verifique pruebas de una fase declarada «no ejecutada» (según `## Resumen` / `## Ciclo TDD`) se evalúa `⚠️`, **nunca `✓`**: el verde o la no-regresión de esa fase no está comprobado.

`$DOD_BLOQUEADO = true` si algún criterio resultó `❌`; si no, `false`.

#### 11b — Generar `implement-report.md`

<!-- Presupuesto: ≤ 100 líneas. Remitir por ID (#n, AC-n, TC-NN); no copiar fix-directives.md, story.md, design.md ni testcases.md; no pegar salida de comandos. -->

Escribir `$STORY_DIR/implement-report.md` según `### Redacción de implement-report.md`, con sobrescritura completa en cada ejecución (no se acumulan rondas). Secciones en este orden; solo estas:

| Sección | Condición | Forma |
|---|---|---|
| Frontmatter | siempre | `type: implement-report`, `id: <story_id>`, `story: <STORY-NNN>`, `created`, `updated` |
| `# Reporte de Implementación: <story_title>` | siempre | una línea, sin el comentario de presupuesto |
| `## Resumen` | siempre | `\| Métrica \| Valor \|` con `Fase RED confirmada`, `Fase GREEN confirmada` y `Fase REFACTOR confirmada` (`sí` si todos los tipos invocados se ejecutaron y cumplieron su fase, `no` si alguno ejecutado falló, `no ejecutada` si ninguno se ejecutó), `Archivos de prueba generados` y `Archivos de producción generados` |
| `## Ciclo TDD` | siempre | `\| Fase \| Estado \| Detalle \|` con las filas RED, GREEN y REFACTOR, según las reglas de abajo |
| `## Ciclo de corrección — ronda {N}` | `$REWORK_MODE = true` | línea de origen, tabla de hallazgos y lista blanca, según las reglas de rework |
| `### Archivos fuera de lista blanca` | `$REWORK_MODE = true`, aunque no haya entradas | archivos fuera de lista y archivos nuevos, según las reglas de rework |
| `## DoD IMPLEMENT` | siempre | `**Resumen:** <N_ok>/<Total> criterios ✓` y `\| Criterio \| Estado \| Observación \|` solo con filas `⚠️`/`❌`, observación en una línea; sin DoD, el aviso de `## DoD aplicable` en una línea |
| `## Notas` | opcional | ≤ 5 viñetas de una línea: desviaciones del diseño y comandos como `` `<comando>` → exit <N>, <resultado en una línea> `` |

Reglas de `## Ciclo TDD`, alimentadas por `$TEST_RUNS`:
- Detalle: un fragmento por tipo en el orden de `$RED_GENERATORS_INVOKED`, con el motivo del `[WARN]` de consola: RED `{tipo}: rojo (exit N)` / `{tipo}: pasan (exit 0)`, tras los tipos generados; GREEN `{tipo}: pasan (exit 0)`, tras las capas y archivos generados; REFACTOR `{tipo}: sin regresiones (exit 0)` / `regresiones detectadas (exit N)`; en cualquier fase, `{tipo}: no ejecutado — {motivo}`.
- Estado `✅/❌`: rojo confirmado en RED; tests en verde en GREEN; sin regresiones y al menos un tipo verificado en REFACTOR. Sin tipos ejecutables, REFACTOR es «no ejecutada», nunca «sin regresiones».

Reglas de las secciones de rework (fuera de rework no se escribe ni su título):
- `## Ciclo de corrección — ronda {N}`: la línea `` - **Origen:** `fix-directives.md` (max-severity: {sev}) — {H} hallazgo(s) bloqueante(s) ``, con `{N}` = `$REWORK_ROUND`, `{sev}` = `$REWORK_MAX_SEVERITY` (`n/a` si `null`) y `{H}` = filas de `$REWORK_FINDINGS`; la tabla `| # | Archivo:Línea | Dimensión | Archivos tocados | Estado |`, una fila por hallazgo en el orden de `fix-directives.md`, sin copiar `Acción requerida`; y la línea `**Lista blanca recibida:**`.
- `Archivos tocados`: los de `$GREEN_FILES_GENERATED ∪ $GREEN_FILES_MODIFIED ∪ $REFACTOR_FILES_MODIFIED` cuya ruta coincide con la parte anterior a `:` de `Archivo:Línea`, o `—`.
- `Estado`: `✓ aplicado` si el archivo del hallazgo está en esa unión; si no, `⚠️ sin evidencia` (p. ej. re-ejecución con `files_modified: []`). Nunca `❌`: el juicio es del siguiente `story-code-review`.
- `**Lista blanca recibida:**` las rutas de `$WHITELIST` entre acentos graves separadas por ` · `, con `(solo lectura)` tras las que lo indican en su nota, o `(vacía)`.
- `### Archivos fuera de lista blanca`, al final de `## Ciclo de corrección — ronda {N}`: tabla `| Fase | Archivo | Origen | Resolución |` con una fila por entrada de `$OUT_OF_SCOPE_LOG` en orden RED → GREEN → REFACTOR y `Resolución` `confirmado (interactivo)` o `registrado (--auto)` (p. ej. `| GREEN | README.md | skill-master/monolithic | confirmado (interactivo) |`), o `Ninguno`; línea en blanco; `**Archivos nuevos:**` con una viñeta `- {ruta} ({fase}, {origen})` por entrada de `$NEW_FILES_LOG`, o `Ninguno`.

#### 11c — Actualizar `story.md` (condicional)

- `$DOD_BLOQUEADO = false`: `status: IMPLEMENT`, `substatus: DONE`, `updated: {YYYY-MM-DD}`.
- `$DOD_BLOQUEADO = true`: `status: IMPLEMENT`, `substatus: IN-PROGRESS`, `updated: {YYYY-MM-DD}`; emitir `⚠️ story.md permanece en IMPLEMENT/IN-PROGRESS por criterios DoD con ❌ — resolver antes de continuar`. El pie de 11e pasa a `→ Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}` (0c.2 admite esa re-ejecución).

#### 11d — Actualizar `epic.md` (si existe épica padre)

Transición F2 → F3 de la historia en su épica: `- [ ] **STORY-NNN** — <Nombre>: <desc>` → `- [x] **STORY-NNN** — <Nombre>: <desc>`.
1. Leer `parent` de `story.md` y resolver `changes/<parent>/epic.md`; si no existe y `parent` es solo `EPIC-NNN`, Glob `changes/<parent>-*/epic.md` (primera coincidencia). No se consulta `changes/archive/`.
2. Sin archivo o sin `parent`: emitir `[INFO] epic.md no encontrado o sin parent declarado — omitiendo actualización` (no es error).
3. Con archivo: resolver del template de épica (`docs/templates/epic-template.md`; si no existe, el seed `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`) el **título** de la sección cuyo marcador declara `clave: historias`, nunca un título fijo (contrato en `domain-epic-lifecycle` §9).
   - Si el template no declara esa clave o la épica no tiene `## <título>`: emitir `[WARN] epic.md sin la sección "<título>" → si se creó con una versión anterior del template: /memory-system migrate --from=epic-template-v1; omitiendo actualización` y continuar sin bloquear.
   - Solo dentro de esa sección (hasta el siguiente `## `), en la línea de **nivel superior** (`- ` sin indentación) con el token exacto `**{story_id}**` (`**STORY-103**` no casa `**STORY-1030**`; una mención en otra sección o sin negrita no cuenta), cambiar `- [ ]` por `- [x]` y actualizar `updated:` de la épica; el resto queda igual.
   - Emitir `[INFO] epic.md actualizado: [{story_id}] marcado como completado`.
   - Sin coincidencia o ya en `- [x]`: emitir `[INFO] {story_id} no figura como creada en la sección "<título>" de epic.md — omitiendo actualización` (no es error).

#### 11e — Escribir `cycle-status.json` y mostrar resumen final

Escribir `.tmp/story-implement/{story_id}/cycle-status.json`:
```json
{
  "story_id": "{$RED_STORY_ID}",
  "red_confirmed": true,
  "green_confirmed": true,
  "refactor_confirmed": true,
  "files_generated": "{$GREEN_FILES_GENERATED}",
  "files_modified": "{$GREEN_FILES_MODIFIED ∪ $REFACTOR_FILES_MODIFIED}",
  "dod_bloqueado": false,
  "final_status": "IMPLEMENT/DONE",
  "rework_round": {$REWORK_ROUND},
  "out_of_scope_files": {N},
  "timestamp": "{ISO timestamp}"
}
```

`rework_round` = `$REWORK_ROUND`, como en `red-phase-status.json`; `out_of_scope_files` = `|$OUT_OF_SCOPE_LOG|`, siempre presente (`0` fuera de rework).

Mostrar el resumen según `$EXEC_MODE`.

**Si `$EXEC_MODE = auto`:**
```
── Ciclo TDD completado automáticamente (--auto) ──────────
🔁 Modo rework (ronda {N})                                   ← solo si $REWORK_MODE = true
✅ Fase RED:      {N} tipo(s) generado(s) | rojo confirmado: {✅ / ⚠️}
✅ Fase GREEN:    {N} archivo(s) de producción generados
✅ Fase REFACTOR: sin regresiones
⚠️ {N} archivo(s) fuera de la lista blanca — ver implement-report.md › Archivos fuera de lista blanca   ← solo si $REWORK_MODE = true y N > 0
──────────────────────────────────────────────────────────
📄 implement-report.md → {$STORY_DIR}/implement-report.md
📄 cycle-status.json   → .tmp/story-implement/{story_id}/cycle-status.json
📋 story.md: {IMPLEMENT/DONE o IMPLEMENT/IN-PROGRESS} ✓
📋 epic.md: {actualizado / no encontrado}

DoD IMPLEMENT:
{tabla criterios ✓/❌/⚠️}

{→ Ejecuta /story-code-review {story_id} | → Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}}
```

**Si `$EXEC_MODE = interactive`:**
```
✅ Ciclo TDD completado
   🔁 Modo rework (ronda {N})                                ← solo si $REWORK_MODE = true
   Fase RED:      tests en rojo confirmados
   Fase GREEN:    {N} archivo(s) de producción generados
   Fase REFACTOR: sin regresiones
   ⚠️ {N} archivo(s) fuera de la lista blanca — ver implement-report.md › Archivos fuera de lista blanca   ← solo si $REWORK_MODE = true y N > 0

   implement-report.md → {$STORY_DIR}/implement-report.md
   cycle-status.json   → .tmp/story-implement/{story_id}/cycle-status.json
   story.md            → {IMPLEMENT/DONE o IMPLEMENT/IN-PROGRESS}
   epic.md             → {actualizado / no encontrado}

DoD IMPLEMENT:
{tabla criterios ✓/❌/⚠️}

{→ Ejecuta /story-code-review {story_id} | → Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}}
```

- `🔁 Modo rework (ronda {N})` solo con `$REWORK_MODE = true`; fuera de rework no se menciona.
- La línea de archivos fuera de la lista blanca solo con `$REWORK_MODE = true` y `out_of_scope_files > 0`.
- El pie es obligatorio: `→ Ejecuta /story-code-review {story_id}` con `$DOD_BLOQUEADO = false` (también en rework); `→ Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}` con `$DOD_BLOQUEADO = true`.

---

## Manejo de errores

Con `kind: docs`, propagar los errores y bloqueos de `story-implement-tasks`, sin seguir por RED ni cerrar por 11c.

| Condición | Mensaje | Acción |
|---|---|---|
| Historia no encontrada (0c.1) | `❌ No se encontró la historia {story_id} en changes/` | Detener |
| Estado de `story.md` no admitido (0c.2) | `❌ La historia {story_id} no está en un estado válido para implementar` | Detener sin escribir `story.md` ni `.tmp/` ni invocar subagentes |
| Sin sección de lista blanca (0c.3) | `[WARN] fix-directives.md sin lista blanca — los generators recibirán whitelist vacía` | Continuar con `whitelist: []` |
| Lista blanca sin viñetas (0c.3) | — (sin aviso: una lista vacía no es un error) | Continuar con `whitelist: []`; todo lo modificado queda fuera de lista |
| `based-on` ausente o no reconocido (0c.3) | `[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido` | Continuar en rework con `Origen: desconocido` |
| Entrada `IMPLEMENT/TODO` sin `fix-directives.md` (0c.3) | `[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md — se continúa sin modo rework (la única señal de rework es fix-directives.md)` | Ciclo TDD completo; no se lee `verify-report.md` |
| Tabla de hallazgos ausente o ilegible (0c.3) | `[WARN] fix-directives.md sin tabla de hallazgos legible — continuando con 0 hallazgo(s)` | Continuar con `H = 0` |
| Configuración inválida tras 0c.4 (Pasos 1–2) | El `❌` del paso (p. ej. `❌ sddf.config.yaml no encontrado`) | Queda en `IMPLEMENT/IN-PROGRESS`, admitido en la siguiente ejecución |
| `sddf.config.yaml` no encontrado | `❌ sddf.config.yaml no encontrado` | Detener |
| `implement.test_generators` vacío o ausente | `[WARN] No hay test_generators configurados en sddf.config.yaml — Fase RED sin generación de pruebas` | Continuar sin subagentes |
| Tipo activo sin campo `skill` | `[WARN] Sin skill declarado para tipo '<tipo>' — omitiendo ese tipo` | Omitir el tipo |
| Tipo no ejecutado en {fase} | `[WARN] Tipo '{tipo}' no ejecutado en {fase} — {motivo}` | Continuar y registrar en `$TEST_RUNS`; en GREEN, casillas sin marcar |
| Comando bajo `defaults` sin `verify.{type}` (clave legada) | `[WARN] sddf.config.yaml declara defaults.{type}.command (esquema anterior): muévelo a verify.{type}` | No ejecutar; avisar una vez; motivo `tipo sin configurar en verify` |
| `{{test_file_path}}` sin archivos de prueba | `[WARN] Tipo '{tipo}' no ejecutado en {fase} — plantilla sin archivos de prueba` | Continuar y registrar en `$TEST_RUNS` |
| test_generator `required:true` no existe | `❌ Skill '<nombre>' declarado en sddf.config.yaml no encontrado en $CLI_ROOT/skills/` | Detener sin generar archivos |
| test_generator `required:false` no existe | `[WARN] Skill '<nombre>' no encontrado — omitiendo tipo '<tipo>'` | Omitir el tipo y continuar |
| `testcases.md` ausente | `⚠️ testcases.md no encontrado — generando pruebas desde story.md y design.md` | Continuar con `story.md` y `design.md` |
| Generator `required:true` con `skill != none` en `generators_skipped` | `❌ ERROR: El test_generator de tipo '{tipo}' (skill: '{skill}') está declarado como required:true en sddf.config.yaml pero fue omitido sin una condición válida.` | Detener antes de GREEN; invocarlo o declarar `required: false` |
| `story.md` o `design.md` ausentes | `❌ Artefactos de especificación insuficientes (falta story.md y/o design.md)` | Detener |
| Subagente con `status: error` (RED) | `❌ El skill '{skill}' retornó error durante la Fase RED — deteniendo ejecución` | Detener sin invocar los siguientes |
| Tests pasan sin implementación (RED) | `⚠️ Los tests PASAN sin implementación — verificar que los tests sean correctos` | Advertir y continuar |
| `red-phase-status.json` no existe | `❌ Precondición RED no cumplida: .tmp/story-implement/{story_id}/red-phase-status.json no encontrado` | Detener la Fase GREEN |
| `red_confirmed: false` | `❌ Precondición RED no cumplida: red_confirmed es false en red-phase-status.json` | Detener la Fase GREEN |
| Rework: RED sin archivos de prueba y hallazgo `requirements-coverage` (6b) | `❌ Rework sin evidencia: la Fase RED no generó ni modificó archivos de prueba y fix-directives.md contiene hallazgos requirements-coverage (#N, #M)` | Detener antes de GREEN; `rework_evidence: "error"`; `story.md` sin cambio |
| Rework: RED sin archivos de prueba, otras dimensiones (6b) | `⚠️ Rework sin tests nuevos: la Fase RED no generó ni modificó archivos de prueba; dimensiones presentes: {lista} — continuando con la Fase GREEN` | Advertir y continuar; `rework_evidence: "warning"` |
| Rework: tabla ilegible al evaluar la evidencia (6b) | `❌ fix-directives.md sin tabla "Instrucciones de corrección" legible — no se puede evaluar la evidencia del rework` | Detener antes de GREEN; `rework_evidence: "error"` |
| `rework_evidence: "error"` (Paso 7) | `❌ Precondición RED no cumplida: rework_evidence es error en red-phase-status.json` | Detener sin invocar code_generators |
| Rework interactivo: `n` a archivos fuera de lista | `🛑 Ciclo TDD detenido en Fase {fase}: cambios fuera de la lista blanca rechazados por el usuario` | Terminar sin error; sin revertir; `story.md` sin cambio |
| Rework `--auto`: archivos fuera de lista | `[WARN] {N} archivo(s) fuera de la lista blanca en Fase {fase} — registrados en implement-report.md` | Continuar; registrar con `registrado (--auto)` |
| Rework sin control de versiones | `[WARN] Sin control de versiones — el alcance se evalúa solo con el autoinforme de los generators` | Continuar sin snapshots, solo con `results.json` |
| `implement.code_generators` no declarado o vacío | `❌ implement.code_generators no declarado o vacío en sddf.config.yaml` | Detener la Fase GREEN |
| Entry con `skill: none` | `[INFO] Capa '{layer}': skill none — omitiendo` | Omitir la capa |
| code_generator `required:true` no existe | `❌ Skill '{skill}' (capa '{layer}') declarado como code_generator no encontrado en $CLI_ROOT/skills/` | Detener la Fase GREEN |
| code_generator `required:false` no existe | `[WARN] Skill '{skill}' (capa '{layer}') no encontrado — omitiendo capa` | Omitir la capa y continuar |
| Ningún code_generator activo | `[WARN] Ningún code_generator activo — Fases GREEN y REFACTOR sin invocación de skills` | Continuar (no es error) |
| Subagente `required:true` con error (GREEN) | `❌ Fase GREEN fallida: skill '{skill}' (capa '{layer}') retornó error` | Detener sin REFACTOR; `story.md` sin cambio |
| Subagente `required:false` con error (GREEN) | `[WARN] Capa '{layer}' falló en GREEN — continuando con capas restantes` | Continuar con la siguiente capa |
| Tests no pasan tras GREEN | `❌ Fase GREEN fallida: el skill '{skill}' retornó error — los tests de tipo '{tipo}' no pasan` | Detener sin REFACTOR; `story.md` sin cambio |
| Subagente `required:true` con error (REFACTOR) | `❌ Fase REFACTOR fallida: skill '{skill}' (capa '{layer}') retornó error` | Detener; `story.md` sin cambio |
| Subagente `required:false` con error (REFACTOR) | `[WARN] Capa '{layer}' falló en REFACTOR — continuando con capas restantes` | Continuar |
| REFACTOR introduce regresiones | `⚠️ Fase REFACTOR introdujo regresiones: {N} tests que pasaban ahora fallan` | Listar los tests; `story.md` sin cambio |
| `n` en Pause-1 | `🛑 Ciclo TDD pausado por el usuario tras Fase RED` | Terminar sin error, sin GREEN ni REFACTOR |
| `n` en Pause-2 | `🛑 Ciclo TDD pausado por el usuario tras Fase GREEN` | Terminar sin error, sin REFACTOR |
| Entrada inválida repetida en una pausa | Se repite la pregunta una vez | Si vuelve a ser inválida, actuar como `n` |
| Error de una fase en `--auto` | El mismo `❌` que en modo interactivo | Detener sin pedir confirmación |

---

## Salida

- Código de prueba y de producción: lo escriben los generadores en las rutas de su skill.
- `$STORY_DIR/implement-report.md`: contrato del Paso 11b.
- `$STORY_DIR/story.md`: `IMPLEMENT/IN-PROGRESS` en 0c.4; `IMPLEMENT/DONE`, o `IMPLEMENT/IN-PROGRESS` con DoD-ERRORs, en 11c.
- `changes/<parent>/epic.md`: `[x]` de la historia, si existe (11d).
- `.tmp/story-implement/{story_id}/red-phase-status.json`: estado de la Fase RED (Paso 6).
- `.tmp/story-implement/{story_id}/cycle-status.json`: estado final del ciclo (11e).
- `results.json` de cada subagente, en las rutas de `### Contrato con los subagentes`.
- Con `kind: docs`, la salida es la de `story-implement-tasks` (0c.1b), sin `red-phase-status.json` ni `cycle-status.json`.
