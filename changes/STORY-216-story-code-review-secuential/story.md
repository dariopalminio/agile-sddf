---
alwaysApply: false
type: story
id: STORY-216
kind: feat
slug: STORY-216-story-code-review-secuential
title: "Lanzamiento secuencial de revisores con `story-code-review --sequential`"
status: IMPLEMENTED
substatus: DONE
parent: EPIC-032-agrupar-historias-por-feature
created: 2026-12-06
updated: 2026-12-06
related:
  - EPIC-032-agrupar-historias-por-feature
---

# 📖 Historia: `story-code-review --sequential` — lanzamiento secuencial de revisores para runtimes con contexto limitado

## Narrativa
**Como** desarrollador que ejecuta `story-code-review` con un LLM local (llama-server, `--ctx-size 131072`, Qwen 27B) o en un runtime con ventana de contexto limitada  
**Quiero** poder lanzar los cuatro revisores **uno tras otro** mediante el flag `--sequential`  
**Para** evitar el error `{"message":"Context size has been exceeded.","type":"server_error","code":500}` —y los lanzamientos duplicados observados en el log— sin alterar los informes, el árbitro ni el veredicto del gate del DoD.

## Contexto y valor
Hoy el Paso 3b de `story-code-review` lanza los cuatro revisores en paralelo. `llama-server` reparte su caché KV (131K) entre los slots activos; la sesión principal más 4–6 subagentes concurrentes la agotan y el runtime responde con `Context size has been exceeded`. Además, el log muestra lanzamientos duplicados (Tech-Lead-Reviewer lanzado varias veces). El modo paralelo debe seguir siendo el predeterminado; `--sequential` es un modo opt-in que preserva el contrato de salida (informes, árbitro, veredicto) y solo serializa el lanzamiento.

---

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 — Escenario principal — lanzamiento secuencial con veredicto APPROVED
```gherkin
Dado que invoco /story-code-review STORY-NNN --sequential
  Y los cuatro revisores producen informe válido
Cuando el Paso 3 lanza los revisores según $LAUNCH_MODE = sequential
Entonces veo "⚙️  Agentes lanzados en secuencia (--sequential)..."
  Y veo una línea por revisor: "[1/4] 🔍 Tech-Lead-Reviewer", "[2/4] 📋 Product-Owner-Reviewer",
    "[3/4] 🏗️  Integration-Reviewer", "[4/4] 🔒 Security-Reviewer", cada una con ✓ al terminar
  Y el reporte final contiene "(verdict: APPROVED)"
  Y el marcador final es CODE-REVIEW/DONE
  Y NO aparece "Agentes lanzados en paralelo"
```

### AC-2 — Escenario de error — revisor sin informe en modo secuencial
```gherkin
Dado que invoco /story-code-review STORY-NNN --sequential
  Y el Integration-Reviewer termina sin escribir integration-report.md
    (p. ej. "Context size has been exceeded")
Cuando el Paso 3c lanza los revisores en orden y el [3/4] falla
Entonces veo "[3/4] 🏗️  Integration-Reviewer → validando integración con design.md ⚠️ sin informe"
  Y el lanzamiento continúa con el [4/4] Security-Reviewer sin reintentar el [3/4]
  Y el reporte final contiene "integration-reviewer" en $REVIEWERS_BLOCKED
  Y el veredicto es "(verdict: BLOCKED)"
  Y el marcador final es IMPLEMENT/DONE
  Pero NO aparece "fix-directives.md (ronda"
  Y NO aparece "(verdict: APPROVED)"
```

### AC-3 — Escenario de compatibilidad — modo paralelo por defecto
```gherkin
Dado que invoco /story-code-review STORY-NNN sin flags de modo
Cuando el Paso 3c evalúa $LAUNCH_MODE
Entonces $LAUNCH_MODE = parallel
  Y veo "⚙️  Agentes lanzados en paralelo..."
  Y la ejecución y el veredicto son idénticos a los evals existentes
  Y NO aparece "Agentes lanzados en secuencia"
```

### AC-4 — Escenario de combinación — `--single-agent` con `--sequential`
```gherkin
Dado que invoco /story-code-review STORY-NNN --single-agent --sequential
Cuando el Paso 1a parsea los flags en cualquier orden
Entonces se registra $LAUNCH_MODE = sequential
  Y el Paso 3 lanza un único revisor (--single-agent tiene precedencia funcional)
  Y el comportamiento es equivalente a --single-agent sin --sequential
  Y NO se emite ni el mensaje de paralelo ni el de secuencia con "1/4..4/4"
```

### AC-5 — Escenario de contrato — el modo no contamina el reporte
```gherkin
Dado que ejecuto story-code-review con --sequential
Cuando se genera code-review-report.md
Entonces el reporte NO contiene la cadena "--sequential" en el cuerpo
  Y la plantilla del reporte y los agents/*.agent.md permanecen sin cambios
  Y el veredicto es el mismo que en modo paralelo para el mismo conjunto de informes
```

---

## Reglas (reglas de negocio)

- **Regla-1:** El modo por defecto de `story-code-review` es `parallel`; `--sequential` es opt-in y solo serializa el lanzamiento. → cubierta por [AC-1, AC-3].
- **Regla-2:** En `sequential`, el orden de lanzamiento es fijo: **Tech-Lead → Product-Owner → Integration → Security** (mismo orden que el desempate del Paso 4a.4). → cubierta por [AC-1, AC-2].
- **Regla-3:** En `sequential`, **una sola delegación por mensaje**: se lanza el revisor N, se espera a que devuelva el control y solo entonces se lanza el N+1. Nunca dos delegaciones en el mismo mensaje. → cubierta por [AC-1, AC-2].
- **Regla-4:** Cada revisor se lanza **una sola vez** por ejecución, haya escrito o no su informe (elimina los duplicados del log). → cubierta por [AC-1, AC-2].
- **Regla-5:** Si un revisor falla o vuelve sin informe en `sequential`, **no se reintenta**: se continúa con el siguiente; el Paso 4a lo registra en `$REVIEWERS_BLOCKED` y emite `⚠️ sin informe` en el progreso. → cubierta por [AC-2].
- **Regla-6:** Entre lanzamientos solo se comprueba la existencia del archivo de salida (para el progreso); **no se leen informes parciales** — el árbitro los lee en el Paso 4a. → cubierta por [AC-1, AC-5].
- **Regla-7:** `--single-agent` y `--sequential` se aceptan en cualquier orden tras el id o la ruta; `--single-agent` tiene precedencia funcional (solo hay un revisor). → cubierta por [AC-4].
- **Regla-8:** El modo de lanzamiento **no se escribe** en `code-review-report.md`; la plantilla del reporte y los `agents/*.agent.md` no cambian. → cubierta por [AC-5].

---

## ⚙️ Criterios no funcionales específicos

- **CNF-1 — No regresión de contexto:** el modo `sequential` **MUST** reducir el pico de contexto concurrente de la sesión principal respecto al modo `parallel` (objetivo: que la sesión principal no acumule informes parciales entre lanzamientos).
- **CNF-2 — Observabilidad del progreso:** el modo `sequential` **MUST** emitir exactamente una línea de progreso por revisor, con prefijo `[N/4]`, nombre del revisor, acción y estado final (`✓` o `⚠️ sin informe`).
- **CNF-3 — No regresión de evals:** los evals existentes de `story-code-review` **SHALL** seguir pasando sin cambios; el nuevo caso TC-049 y TC-050 conviven con `version` 1.4.0.

---

## 🚫 Fuera de alcance (Non-Goals)

- Modificar el contenido de los informes de los revisores, del árbitro o del veredicto del gate del DoD.
- Introducir una clave nueva en `sddf.config.yaml` para activar el modo (decisión del usuario: **solo flag**).
- Crear una historia `STORY-NNN` de seguimiento (decisión del usuario: **cambio directo**).
- Cambiar la plantilla de `code-review-report.md` ni los `agents/*.agent.md`.
- Implementar paralelismo acotado (p. ej. concurrencia 2) — no solicitado.
- Tocar `.opencode/` ni `.claude/` (fuente es `skills/`; esos directorios se regeneran).

---

## 🔗 Notas adicionales

- **Dependencia:** `llama-server` con `--ctx-size 131072` y Qwen 27B (escenario que motiva el flag); el comportamiento debe funcionar en cualquier runtime con contexto limitado.
- **Supuesto:** el Paso 4a ya contempla revisores sin informe (`$REVIEWERS_BLOCKED`), por lo que el modo secuencial solo necesita **no reintentar** y **no leer parciales** entre lanzamientos.
- **Notas UX/UI:** los mensajes de progreso (`⚙️  Agentes lanzados en secuencia (--sequential)...`, líneas `[N/4] ...`) forman parte del contrato de texto verificable por tests.
- **Datos de prueba:** TC-049 (secuencial aprobado) y TC-050 (secuencial con `missing_agent_report: integration-report.md`), ambos con `input.flags: ["--sequential"]`.
- **Archivos de cambio:**
  - `skills/story-code-review/SKILL.md`
  - `skills/story-code-review/README.md`
  - `docs/requirements/functional/FR-043-revision-de-codigo-multi-agente-gate-del-dod-code.md`
  - `skills/story-code-review/evals/evals.json`
  - `test/story-code-review-sequential.test.js` *(nuevo)*
  - `CHANGELOG.md`
- **Tamaño (ADR-0024):** decisión del PO — cambio directo sin `STORY-NNN`, alcance acotado a documentación + evals + un test de contrato; se propone talla **S** (6 archivos, sin cambios de runtime). Confirmar con el PO.

