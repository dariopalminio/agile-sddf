---
type: implement-report
id: STORY-216
slug: STORY-216-Plan
title: "Plan — `story-code-review --sequential`"
story: STORY-216
created: 2026-12-06
updated: 2026-12-06
---

# Plan — `story-code-review --sequential`

## Contexto

Con un LLM local (llama-server, `--ctx-size 131072`, Qwen 27B) el Paso 3b de `story-code-review` lanza los cuatro revisores a la vez. llama-server reparte su caché KV (131K) entre los slots activos, y la sesión principal más 4–6 subagentes concurrentes la agotan: `{"message":"Context size has been exceeded.","type":"server_error","code":500}`. El log muestra además lanzamientos duplicados (Tech-Lead-Reviewer lanzado varias veces).

Objetivo: un flag `--sequential` que lance los mismos cuatro revisores **uno tras otro**, sin cambiar sus informes, el árbitro ni el veredicto. El modo paralelo sigue siendo el predeterminado. Decisiones del usuario: **solo flag** (sin clave en `sddf.config.yaml`) y **cambio directo** (sin historia STORY-NNN).

## Cambios

### 1. `skills/story-code-review/SKILL.md` (fuente; nunca editar `.opencode/` ni `.claude/`)

- **Frontmatter `description`**: «4 subagentes en paralelo» → «4 subagentes en paralelo, o uno tras otro con --sequential».
- **Objetivo / Qué hace** (líneas 22 y 27): misma precisión.
- **`## Parámetros`**: añadir `--sequential`: lanza los cuatro revisores uno tras otro, cada uno al terminar el anterior; para runtimes con contexto limitado o LLM local con caché compartida entre slots. No cambia el bloque de contexto, los informes, el árbitro ni el veredicto. Con `--single-agent` no tiene efecto (solo hay un revisor).
- **`## Modos de ejecución`** (línea 137): el equipo de cuatro es el predeterminado, en paralelo; `--sequential` mantiene el equipo y solo serializa el lanzamiento.
- **Paso 1a**: los flags `--single-agent` y `--sequential` se aceptan en cualquier orden tras el id o la ruta; registrar `$LAUNCH_MODE = parallel | sequential`.
- **Paso 3**: título «Preparar ejecución paralela» → «Preparar la ejecución de los revisores». 3b → «Lanzar los cuatro agentes»: conserva el mecanismo de invocación, el bloque de contexto, los principios compartidos y la lista de agentes; «Lanzar simultáneamente» pasa a «Lanzar según `$LAUNCH_MODE` (Paso 3c)».
- **Nuevo 3c «Modo de lanzamiento»**:
  - `parallel` (por defecto): texto actual («Lanzar simultáneamente…», mensaje `⚙️  Agentes lanzados en paralelo...`, esperar a los cuatro). No cambia nada para los evals existentes.
  - `sequential`:
    - Orden fijo: Tech-Lead → Product-Owner → Integration → Security (el mismo del desempate del Paso 4a.4).
    - **Una sola delegación por mensaje**: lanzar el revisor N, esperar a que devuelva el control y solo entonces lanzar el N+1. Nunca dos delegaciones en el mismo mensaje.
    - **Cada revisor se lanza una sola vez** por ejecución, haya escrito o no su informe (evita los duplicados del log).
    - Si un revisor falla o vuelve sin informe (p. ej. `Context size has been exceeded`), **no reintentar**: continuar con el siguiente. El Paso 4a ya lo registra en `$REVIEWERS_BLOCKED` (BLOCKED si no hay bloqueantes).
    - Entre lanzamientos solo comprobar si existe el archivo de salida (para el progreso); **no leer los informes parciales**: el árbitro los lee en el Paso 4a. Así la sesión principal no acumula contexto.
    - Progreso, una línea por revisor al terminar:
      ```
      ⚙️  Agentes lanzados en secuencia (--sequential)...
         [1/4] 🔍 Tech-Lead-Reviewer     → analizando calidad de código ✓
         [2/4] 📋 Product-Owner-Reviewer → verificando cobertura de requisitos ✓
         [3/4] 🏗️  Integration-Reviewer   → validando integración con design.md ⚠️ sin informe
         [4/4] 🔒 Security-Reviewer      → auditando seguridad de los archivos de la historia ✓
         📁 Informes parciales     → .tmp/story-code-review/{story_id}/
      ```
- **`### Manejo de errores`**: fila nueva «Revisor que falla o termina sin informe con `--sequential`» → `⚠️ sin informe` en el progreso → continuar sin reintentar; el Paso 4a lo trata como revisor sin informe válido.
- Pasos 4–7, plantilla del reporte y `agents/*.agent.md`: **sin cambios** (el modo no se escribe en `code-review-report.md`).

### 2. `skills/story-code-review/README.md`
- «What it does»: «cuatro revisores paralelos» → en paralelo por defecto, uno tras otro con `--sequential`.
- «Invocation»: párrafo con `/story-code-review STORY-NNN --sequential` para LLM locales o ventanas limitadas (ej. llama-server 131K).

### 3. `docs/requirements/functional/FR-043-revision-de-codigo-multi-agente-gate-del-dod-code.md`
- «Dispone de un modo degradado `--single-agent`» → añadir «y de un modo `--sequential` que lanza los revisores uno tras otro para runtimes con contexto limitado». `updated: 2026-12-08`.

### 4. `skills/story-code-review/evals/evals.json`
- `version` 1.3.0 → 1.4.0; añadir «lanzamiento secuencial con --sequential» a la `description`.
- **TC-049 `lanzamiento-secuencial-aprobado`**: `input.flags: ["--sequential"]` (la convención de `epic-creation`; `scripts/run-evals.js` pasa `input` como JSON), cuatro revisores `ninguna` → contains `Agentes lanzados en secuencia`, `[1/4]`, `[4/4]`, `(verdict: APPROVED)`, `CODE-REVIEW/DONE`; not_contains `Agentes lanzados en paralelo`.
- **TC-050 `lanzamiento-secuencial-revisor-sin-informe`**: como TC-017 (`missing_agent_report: integration-report.md`) con `--sequential` → contains `[4/4]` (sigue tras el fallo), `(verdict: BLOCKED)`, `integration-reviewer`, `IMPLEMENT/DONE`; not_contains `fix-directives.md (ronda`, `(verdict: APPROVED)`.

### 5. `test/story-code-review-sequential.test.js` (nuevo, mismo estilo que `test/story-code-review-paths.test.js`)
Contrato de texto: `## Parámetros` declara `--sequential`; el Paso 3 contiene los dos mensajes (`Agentes lanzados en paralelo`, `Agentes lanzados en secuencia`), el orden Tech-Lead → Product-Owner → Integration → Security, «una sola delegación» y «no reintentar»; el README menciona `--sequential`; evals.json tiene un caso con `input.flags` que incluye `--sequential`.

### 6. `CHANGELOG.md` → `## [Unreleased]`
`### Added` — `story-code-review --sequential`: lanza los cuatro revisores uno tras otro para LLM locales con ventana limitada; el modo paralelo sigue siendo el predeterminado.

## Verificación

1. `npm test` (incluye el test nuevo y los `story-code-review-*.test.js` existentes).
2. `npm run verify:repository` (gate completo: layout fijo, inventario de evals, contratos).
3. Comprobar los bytes de los archivos editados: sin U+FEFF ni CRLF nuevos (con Node, según la memoria del proyecto).
4. `graphify update .`
5. Evals: **no** se ejecutan (regla del repo: a criterio humano). Sugerir `npm run test:eval -- story-code-review --only TC-049` y `TC-050`.
6. Prueba real a cargo del usuario: reinstalar en el runtime (`npx agile-sddf install --target opencode --force`, salida no versionada) y correr `/story-code-review STORY-211 --sequential` contra llama-server.

## Fuera de alcance (se menciona al usuario)
- FR-043 aún dice «tres agentes» e «invocar `security-audit`» (hoy son cuatro con Security-Reviewer): inexactitud previa, no se corrige aquí.
- `reverse-engineering` también lanza 4 agentes en paralelo y podría necesitar el mismo flag.
- Alternativa en el servidor: `--parallel 1` en llama-server deja un solo slot con los 131K completos.


