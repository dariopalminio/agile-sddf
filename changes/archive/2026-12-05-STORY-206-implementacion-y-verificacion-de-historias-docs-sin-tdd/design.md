---
alwaysApply: false
type: design
id: STORY-206
slug: STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd-design
title: "Design: Implementación y verificación de historias docs sin TDD"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-206
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd]] · [[desglose-por-costo-total-y-tipo-docs]] · [[STORY-205-planificacion-de-historias-docs-sin-testcases-md]] · [[workflows-sin-estados-buffer]] · [[validation-contract-policy]]

## Context

ADR-0024, en «Tipo `docs` y su vía ligera» (IMPLEMENT, Salida de la vía ligera y VERIFY), ya decide qué hacen los
ejecutores con una historia `kind: docs`: no generan pruebas, aplican cada tarea, ejecutan su comando de verificación,
lo registran en la tabla «Verificación por tarea» (`Tarea | Comando | Esperado | Obtenido | Estado`), avisan y vuelven
al recorrido completo ante una tarea fuera del límite, y `/story-verify` vuelve a ejecutar los comandos como evidencia.
Este diseño solo resuelve **cómo** se compara el resultado, **cuándo** se detecta la salida del límite, **qué** hace
`/story-implement` sin leer `tasks.md` y **cómo** se convierte un comando fallido en un rechazo de `/story-verify`. No
reabre el ADR.

La gramática de la línea `Verificación:` la fija STORY-205 (`design.md`, D-3) y es la entrada de esta historia:

```text
- [ ] T<NNN> [P] <descripción> (<AC-n>[, <Regla-n>…]). Verificación: `<comando>` → <esperado>
```

con `<esperado>` en una de cuatro formas: `<N>`, `≥ <N>`, `código <N>` o `"<texto>"`, y el patrón de comprobación
`Verificación: \x60[^\x60]+\x60 → (\d+|≥ \d+|código \d+|"[^"]+")\s*$` (`\x60` es el backtick).

Estado actual verificado en el filesystem el 2026-11-29:

| Punto | Ubicación | Qué hace hoy |
|---|---|---|
| Bucle de tareas | `skills/story-implement-tasks/SKILL.md:467-579` (Paso 3) | Cada tarea pendiente pasa por TDD-1 (test), TDD-2 (código) y TDD-3; no ejecuta tests ni comandos |
| Reporte de `story-implement-tasks` | `skills/story-implement-tasks/SKILL.md:587-690` (4a) | Tabla de estado, correcciones, bloqueadas, DoD y «Nota sobre los Tests Generados»; sin tabla de verificación |
| Transición a `IMPLEMENT/DONE` | `skills/story-implement-tasks/SKILL.md:725-741` (4b) | Solo la bloquean los DoD-ERRORs; las tareas `[~]` no la bloquean |
| Artefactos de `story-implement` | `skills/story-implement/SKILL.md:427-468` (Paso 3) | `testcases.md` o el fallback desde `story.md` y `design.md` (`:434`); «NO lee ni considera `tasks.md`» (`:460`) |
| Fase RED | `skills/story-implement/SKILL.md:376-766` (Pasos 1-7) | `test_generators` → `red-phase-status.json`; precondición de GREEN |
| Ejecución en `story-verify` | `skills/story-verify/SKILL.md:311-415` (Paso 6) | Ejecuta las pruebas según el modo; de `tasks.md` solo comprueba si existe (`:605`) |
| Veredicto de `story-verify` | `skills/story-verify/SKILL.md:490-518` (6e) | `NEEDS-CHANGES` por DoD `❌` o defecto CRITICAL/HIGH; `BLOCKED` por ejecuciones bloqueadas |
| `fix-directives.md` de `story-verify` | `skills/story-verify/SKILL.md:551-563` (6h.2) | Una fila por defecto CRITICAL/HIGH; `Archivo:Línea` = `—` si `Location` no empieza por una ruta |
| Template del reporte | `skills/story-verify/assets/verify-report-template.md` (82 líneas) | `## Summary`, `## Test Scope`, `## Findings`…; sin comandos de verificación |
| Lectura de `kind` | — | Ningún skill de implementación ni `story-verify` lee `kind` |
| Revisor de requisitos | `skills/story-code-review/agents/product-owner-reviewer.agent.md:37-49` | Exige un test por escenario Gherkin (ver CR-001) |
| Evals | `story-implement-tasks` v1.4.0 (TC-001…TC-014), `story-implement` v1.7.0 (TC-001…TC-053), `story-verify` v1.3.0 (TC-001…TC-011) | El runner simula en seco con `input` libre (`scripts/run-evals.js:506-547`) |
| Requisitos | `FR-040`, `FR-042`, `FR-044` en `docs/requirements/functional/` | Describen el recorrido completo; ninguno nombra `kind` |

STORY-205 y STORY-207 están en `PLAN/DONE`. Esta historia se implementa después de STORY-205 (épica, «Orden y
coordinación»), pero se diseña sin depender de su implementación: solo lee el valor literal de `kind` y la gramática de
D-3. Las copias de runtime (`.claude/skills/`) no son fuente.

## Goals / Non-Goals

**Goals:**

- Que `/story-implement-tasks`, con `kind: docs`, aplique cada tarea sin generar tests, ejecute su comando y registre
  la tabla «Verificación por tarea». // satisface: AC-1, Regla-1, Regla-2
- Que una tarea cuyo comando no da el resultado esperado no quede `[x]` y bloquee `IMPLEMENT/DONE`. // satisface: AC-5,
  Regla-2
- Que una tarea fuera del límite de `docs` produzca un aviso registrado y el recorrido completo desde ella, sin cambiar
  `kind`. // satisface: AC-4, Regla-4
- Que `/story-implement`, con `kind: docs`, no ejecute la fase RED ni genere pruebas. // satisface: AC-2, Regla-1
- Que `/story-verify` vuelva a ejecutar los comandos, los registre y apruebe solo si todos dan el resultado esperado.
  // satisface: AC-1, AC-3, Regla-3
- Actualizar FR-040, FR-042 y FR-044, escribir los evals antes que los `SKILL.md` y mantener el gate verde. //
  satisface: CNF-1, CNF-3

**Non-Goals:**

- La planificación sin `testcases.md` y la línea `Verificación:` de `tasks.md`: STORY-205.
- Cambiar `/story-code-review`, `/story-acceptance`, sus agentes o sus gates (ver CR-001).
- Cambiar `kind` desde un ejecutor: lo descarta ADR-0024.
- Modificar el DoD (`docs/guardrails/dod-story-implement.md`, `docs/guardrails/dod-story-verify.md`).
- Ejecutar los comandos de verificación en historias con otro `kind`, aunque su `tasks.md` los declare (CNF-2).
- Comprobar que un comando de verificación no modifica archivos: no es decidible por texto (ver Risks).
- Reinstalar las copias de runtime.

## Decisions

### D-1 — Cada skill lee `kind` de `story.md` por su cuenta // satisface: AC-1, AC-2, AC-3, CNF-2

`/story-implement-tasks` (Paso 1d), `/story-implement` (Paso 0c.1b nuevo) y `/story-verify` (Paso 1d) leen el campo
`kind` del frontmatter de `story.md` y registran `$STORY_KIND`. La vía ligera se activa solo con el valor literal
`docs`. Un `kind` ausente, vacío o con otro valor sigue el recorrido actual sin mensajes nuevos. Es la misma regla que
D-1 de STORY-205.

- **Rechazada — pasar un flag `--docs` desde el orquestador:** una invocación directa de cada skill no sabría que la
  historia es `docs`.
- **Rechazada — inferir la vía del diff o de `Archivos de cambio`:** ADR-0024 fija una activación única por `kind`.

### D-2 — Texto común: lectura, ejecución y comparación del comando // satisface: AC-1, AC-3, AC-5 (Regla-2, Regla-3)

`/story-implement-tasks` y `/story-verify` comparan igual el resultado, así que llevan el mismo texto entre los
marcadores `<!-- ADR-0024: texto común (story-implement-tasks, story-verify) -->` y `<!-- /ADR-0024: texto común -->`,
como ya hace la regla de ronda de ADR-0022 entre los tres gates. El texto fija cinco reglas:

1. **Lectura.** En cada línea de tarea (`- [ ]`, `- [x]` o `- [~]` seguida de un ID), el patrón de D-3 de STORY-205
   extrae `<comando>` y `<esperado>`. Si la línea no lo cumple, la tarea no tiene comando válido: no se ejecuta nada,
   `Obtenido` = `sin línea Verificación: válida` y `Estado` = `❌`.
2. **Ejecución.** Una sola vez, desde `REPO_ROOT`, tal cual, recogiendo la salida estándar, la de error y el código de
   salida.
3. **Comparación:**

   | `<esperado>` | `Obtenido` que se registra | `✓` si |
   |---|---|---|
   | `<N>` | La salida estándar sin espacios al final; si no es un entero, su primera línea | Es exactamente el entero N |
   | `≥ <N>` | Ídem | Es un entero mayor o igual que N |
   | `código <N>` | `código <código de salida>` | El código de salida es N |
   | `"<texto>"` | `"<texto>"` si aparece; si no, `sin "<texto>" (código <código>)` | La salida estándar seguida de la de error contiene el texto literal |

   En las formas `<N>` y `≥ <N>` el código de salida no cuenta: `grep -c` sin coincidencias escribe `0` y sale con
   código 1. Cualquier otro caso es `❌`.
4. **No ejecutable.** Si el shell informa de que el comando no pudo iniciarse (ejecutable, intérprete o dependencia
   ausente), `Obtenido` = `no ejecutable: <motivo>`. Se decide por el mensaje del shell, nunca solo por el código de
   salida. Cada skill fija su consecuencia: `❌` en `/story-implement-tasks` (D-3) y bloqueo en `/story-verify` (D-9).
5. **Registro.** Una fila `| <ID> | \`<comando>\` | <esperado> | <obtenido> | <estado> |`, con `<esperado>` tal como
   está en `tasks.md`. Los `|` del comando o del obtenido se escapan como `\|`, y el obtenido va en una línea de 80
   caracteres como máximo, truncado con `…`.

- **Rechazada — un archivo de referencia compartido (`references/`) que lean los dos skills:** añade un archivo fuera
  de la superficie declarada y una lectura entre skills en tiempo de ejecución; el texto duplicado entre marcadores lo
  comprueba un `node -e` (contrato 6).
- **Rechazada — que el modelo juzgue si el resultado «coincide»:** la comparación dejaría de ser determinista, y
  `Esperado` y `Obtenido` no serían comparables entre la implementación y la verificación.
- **Rechazada — exigir código 0 también en las formas numéricas:** daría `❌` a `grep -c … → 0`, el caso típico de
  «el término ya no aparece».

### D-3 — `/story-implement-tasks`: bucle de la vía ligera // satisface: AC-1, AC-5 (Regla-1, Regla-2)

Con `$STORY_KIND = docs`, `$VIA = ligera` para cada tarea hasta la salida del límite (D-6):

- **Paso 1d:** registra `$STORY_KIND`, y el bloque de inicio añade
  `   Vía: ligera (kind: docs, ADR-0024) — sin tests; cada tarea se comprueba con su comando de verificación`. Con
  otro `kind` la línea no se emite.
- **Paso 2c:** además de las tareas, extrae el comando y el esperado de cada una (D-2, regla 1) y la herencia de salida
  (D-6).
- **Paso 3, por tarea con `$VIA = ligera`:** 3a (componentes) no cambia. Luego 3a.1 (límite, D-5), y en lugar de
  TDD-1…TDD-3, dos subpasos nuevos:
  - **3c.L — Aplicar la tarea por la vía ligera:** aplica el cambio que describe la tarea en sus archivos de destino,
    sin crear archivos de test, y muestra `[T001]   💻 cambio: <ruta>` por archivo. Después corre 3a.2 (D-5).
  - **3c.V — Ejecutar el comando de verificación:** aplica D-2 y muestra
    `` [T001]   🔎 verificación: `<comando>` → esperado <esperado> · obtenido <obtenido> <✓|❌> ``.
- **3d:** marca `- [x]` solo con `✓`. Con `❌`, la tarea sigue en `- [ ]`, entra en `$VERIF_FALLIDAS`, se muestra
  `[T002] ❌ verificación sin el resultado esperado — la tarea queda pendiente` y el bucle continúa con la siguiente.
- **Tareas con `$VIA = completa` (tras la salida):** TDD-1…TDD-3 como hoy y, si tienen comando válido, 3c.V; también
  exigen `✓` para quedar `[x]`. Sin comando válido, su fila es `— (recorrido completo, sin comando)` con `Estado` `—`.
- **Tarea bloqueada `[~]` en 3b:** no se aplica ni se ejecuta; su fila es `— (tarea bloqueada)` con `Estado`
  `⚠️ bloqueada`. Conserva la semántica actual: no bloquea `IMPLEMENT/DONE`.
- **4b:** `$VERIF_BLOQUEADA = true` si `$VERIF_FALLIDAS` no está vacía. Con `$VERIF_BLOQUEADA = true`, `story.md` no
  pasa a `IMPLEMENT/DONE`, igual que con `$DOD_BLOQUEADO = true`, y se muestra
  `⚠️ Transición a IMPLEMENT/DONE bloqueada: <N> tarea(s) sin el resultado esperado en «Verificación por tarea» (<IDs>)`.
  El gate no depende del contenido del DoD, que cada proyecto puede reemplazar.
- **4g (DoD):** un criterio que exige pruebas o escenarios que pasan toma como evidencia la tabla de D-7: `✓` si todas
  sus filas son `✓`, `❌` si alguna es `❌` y `⚠️` en otro caso. Los criterios de evals, `skill-master` o `package.json`
  son `⚠️ no aplica — kind: docs (ADR-0024)`.
- **Resumen final:** añade `🔎 Verificación por tarea: <N_ok>/<N> ✓` bajo la tabla de tareas.

- **Rechazada — detener el bucle en el primer `❌`:** las tareas de una historia `docs` suelen ser independientes, y el
  skill ya no detiene el bucle por una tarea bloqueada.
- **Rechazada — marcar como `[~]` la tarea con `❌`:** `[~]` significa «requiere aclaración del diseño»; con `[ ]` la
  reanudación la vuelve a aplicar sin intervención.
- **Rechazada — que solo el DoD bloquee `IMPLEMENT/DONE`:** el DoD se sobrescribe por proyecto, y AC-5 exige el bloqueo
  siempre.

### D-4 — Re-comprobación de las tareas completadas // satisface: AC-1, AC-3, AC-5 (Regla-2)

Al empezar el Paso 3 de una historia `docs` (subpaso nuevo **3.0**), aunque `N_pendientes = 0`, se ejecuta el comando
de cada tarea `[x]` que lo tiene válido (D-2). Con `✓` se registra su fila. Con `❌`, la línea pasa de `- [x]` a `- [ ]`,
se muestra `[T002] ↩️ re-comprobación sin el resultado esperado — vuelve a pendiente` y la tarea se procesa en el bucle
en su orden. Es la única escritura de `tasks.md` que desmarca una tarea, y aplica Regla-2: una tarea con el comando
fallido no está terminada. Una tarea `[x]` sin comando válido (anterior a la vía ligera o aplicada con TDD) tiene fila
`— (sin comando)` con `Estado` `—` y no se desmarca.

Así la tabla de D-7 tiene el resultado actual de todas las tareas en una reanudación, y el rework que abre
`/story-verify` (AC-3) converge: 2f aplica la corrección y 3.0 vuelve a ejecutar el comando que falló.

- **Rechazada — copiar las filas del `implement-report.md` anterior:** serían resultados viejos, y hay que analizar un
  reporte que el propio skill sobrescribe.
- **Rechazada — no volver a ejecutar las tareas `[x]`:** la tabla quedaría incompleta en una reanudación, y un rework
  sin tareas pendientes no tendría comando que lo compruebe hasta `/story-verify`.

### D-5 — Límite de `docs`: clasificador y detección en dos tiempos // satisface: AC-4 (Regla-4)

- **Clasificador (determinista):** una ruta, normalizada como en la Consolidación de alcance de `story-implement`
  (relativa a `REPO_ROOT`, con `/`, sin `./` ni `:línea`), está **dentro del límite** si termina en `.md` y no empieza
  por `skills/`, `docs/templates/`, `docs/guardrails/` ni `docs/policies/`. Cualquier otra ruta, incluidos scripts,
  pruebas, `evals.json`, `*.json`, `*.yaml`, `package.json` y workflows de CI, está fuera. Los placeholders se
  clasifican como texto: `skills/<skill>/SKILL.md` está fuera.
- **3a.1 — Detección previa (al llegar a la tarea):** antes de aplicarla, el ejecutor fija `$ARCHIVOS_TAREA`: las
  rutas que la tarea nombra como destino (convención «En `<ruta>`, …» de `story-tasking`) o, si no nombra ninguna, la
  `Ubicación` de los componentes que menciona en `design.md › Componentes afectados`. Si alguna está fuera del límite,
  hay salida (D-6) con detección `previa` y la tarea se aplica ya con TDD.
- **3a.2 — Detección posterior (red de seguridad):** si hay `git`, se toma `git status --porcelain` al empezar el
  Paso 3 y tras aplicar cada tarea de la vía ligera. Cuentan las rutas cuyo estado cambió respecto de la instantánea
  anterior (`??`, `A `, ` M`, `MM`, `AM`, `RM`, ` D`, `D `; un renombrado cuenta con sus dos rutas). Si alguna está
  fuera del límite, hay salida con detección `al aplicarla`, y la tarea pasa por TDD-1 (el test del cambio ya
  aplicado), TDD-2 (solo si el test exige ajustar el código) y TDD-3. Las rutas que ya estaban cambiadas en la primera
  instantánea no cuentan.
- **Sin `git`:** se emite una vez
  `[WARN] Sin control de versiones — el límite de kind: docs se comprueba solo con las rutas declaradas de cada tarea`
  y solo se aplica 3a.1.

- **Rechazada — solo la detección previa:** un cambio a un archivo que la tarea no nombra saltaría el TDD sin aviso.
- **Rechazada — solo la detección posterior:** la tarea se aplicaría sin TDD antes de detectarla, contra AC-4 («aplica
  TDD desde T003»).
- **Rechazada — clasificar por las rutas entre backticks de toda la línea:** las rutas de referencia («según
  `skills/x/SKILL.md`») darían falsas salidas.

### D-6 — Salida de la vía ligera // satisface: AC-4 (Regla-4)

- **Aviso de forma fija**, en consola y en el reporte, con los archivos separados por `, ` si hay varios:
  `⚠️ [T003] cambia skills/<skill>/SKILL.md, fuera del límite de kind: docs (ADR-0024) — se aplica TDD desde T003;
  story.md conserva kind: docs (el ejecutor no lo cambia): corrígelo a mano si la historia no es docs`.
- **Desde esa tarea:** `$VIA = completa` para esa tarea y todas las siguientes de la ejecución. Las anteriores conservan
  la vía ligera. Hay una sola salida por ejecución.
- **`kind` no se escribe:** `story.md` solo recibe las transiciones de estado actuales (principio 13).
- **Herencia en una reanudación:** en 2c, si `implement-report.md` existe y tiene el encabezado
  `## Salida de la vía ligera`, se lee su línea `**Tarea:**`. Las tareas pendientes desde esa tarea siguen el recorrido
  completo, y se muestra
  `ℹ️ Salida de la vía ligera heredada de implement-report.md — se aplica TDD desde <ID>`. El reporte nuevo conserva la
  sección con `**Detección:** heredada`.
- **Sin `testcases.md`:** el TDD de `story-implement-tasks` ya deriva el test del AC de la tarea (TDD-1). No cambia.

- **Rechazada — detener la ejecución con error:** ADR-0024 decide continuar por el recorrido completo, sin estados ni
  retrocesos nuevos (ADR-0022).
- **Rechazada — volver a la vía ligera en las tareas siguientes que sí están dentro del límite:** contradice «desde esa
  tarea», y el recorrido de la historia dejaría de ser predecible.

### D-7 — Secciones de `implement-report.md` // satisface: AC-1, AC-4, AC-5 (Regla-2, Regla-4)

Con `$STORY_KIND = docs`, 4a añade dos secciones tras «Tabla de Estado por Tarea». Con otro `kind` no se escriben,
ni sus títulos:

- **`## Verificación por tarea`:** la tabla `| Tarea | Comando | Esperado | Obtenido | Estado |`, una fila por tarea de
  `tasks.md` en su orden (D-2, regla 5), con `Estado` ∈ {`✓`, `❌`, `⚠️ bloqueada`, `—`}. Debajo van dos líneas:
  - `**Cobertura por criterio:** AC-1 → T001 ✓, T003 ✓ · AC-2 → T002 ❌ · AC-3 → —`, con los ACs de `story.md` y las
    referencias entre paréntesis de cada tarea (o `// AC-n`, la convención anterior). Es la evidencia por escenario
    que lee la revisión (CR-001).
  - `**Resultado:** <N_ok>/<N> comandos con el resultado esperado`.
- **`## Salida de la vía ligera`** (solo si hubo salida o se heredó), con cuatro viñetas: `**Tarea:**`,
  `**Archivos fuera del límite:**`, `**Detección:**` (`previa`, `al aplicarla (el test se generó después del cambio)`
  o `heredada`) y `**kind:**` (`se conserva docs — corrígelo a mano en story.md si la historia no es docs`).
- **«Nota sobre los Tests Generados»:** sin salida, se sustituye por `Vía ligera (kind: docs, ADR-0024): no se
  generaron tests; la evidencia es la tabla «Verificación por tarea».` Con salida se conserva, porque hay tests desde
  la tarea de salida.
- **«Tabla de Estado por Tarea»:** en la vía ligera, la columna `Archivos generados` lista los archivos cambiados.

El nombre de la sección coincide con Regla-2 y difiere a propósito de «Comando de Verificación por Tarea» de
`analyze.md` (STORY-205, D-7): una registra la ejecución y la otra declara el comando.

- **Rechazada — añadir una columna `AC` a la tabla:** Regla-2 fija las cinco columnas.
- **Rechazada — escribir las secciones con `No aplica` en otros `kind`:** el reporte de `story-implement-tasks` ya
  omite sus secciones condicionales, y CNF-2 pide no cambiar los otros recorridos.

### D-8 — `/story-implement`: delega la vía ligera en `/story-implement-tasks` // satisface: AC-2 (Regla-1)

Un subpaso nuevo, **`#### 0c.1b — Vía ligera (kind: docs)`**, entre la resolución de `$STORY_DIR` (0c.1) y el gate
de estado (0c.2):

- Lee `kind` (D-1). Con otro valor, continúa por 0c.2 sin cambios.
- Con `docs`, muestra
  `ℹ️ kind: docs (ADR-0024): vía ligera sin fase RED ni pruebas generadas — se delega en /story-implement-tasks <story_id>`
  e invoca el skill `story-implement-tasks` en esta misma sesión, como `/story-plan` invoca sus sub-skills: en modo
  Agent si `$EXEC_MODE = auto` y en modo manual si no.
- `/story-implement` no ejecuta 0c.2 a 11e. No escribe `story.md`, `.tmp/story-implement/`, `red-phase-status.json`
  ni `cycle-status.json`, y no lee `sddf.config.yaml › implement`. El gate de estado, la falta de `tasks.md` (que
  detiene antes de escribir), el rework por `fix-directives.md`, la transición de estado, `epic.md` e
  `implement-report.md` son los de `/story-implement-tasks`.
- Al volver, muestra `→ Vía ligera completada por /story-implement-tasks — ver <$STORY_DIR>/implement-report.md`.
- Se actualizan «Qué hace este skill», «Posicionamiento», la nota sobre `tasks.md` del Paso 3 (`con kind: docs lo
  recorre /story-implement-tasks, 0c.1b`), «Arquitectura de delegación», «Manejo de errores» y «Salida».

- **Rechazada — duplicar el bucle de D-3 en `story-implement`:** dos copias del mismo contrato, con su límite, su
  re-comprobación y su salida, que habría que mantener idénticas.
- **Rechazada — aplicar las tareas con los `code_generators`:** en este repositorio son `skill-master`, que crea y
  modifica skills, y en un consumidor son generadores de su stack. Ninguno edita Markdown de `docs/`, y todos esperan
  `test_files` de la fase RED.
- **Rechazada — rechazar `/story-implement` con `kind: docs` y remitir a `/story-implement-tasks`:** AC-2 espera que
  `/story-implement` aplique las tareas.
- **Rechazada — delegar después de 0c.4:** la historia quedaría en `IMPLEMENT/IN-PROGRESS` escrita por un skill que no
  la cierra, y el valor legado emitiría su aviso dos veces.

### D-9 — `/story-verify`: los comandos como evidencia // satisface: AC-1, AC-3 (Regla-3)

- **Paso 1d:** registra `$STORY_KIND`.
- **Paso 6, subpaso nuevo «Comandos de verificación de `tasks.md` (solo `kind: docs`)»,** después de la ejecución del
  modo y en todos los modos: lee todas las tareas de `tasks.md` (`[ ]`, `[x]` o `[~]`) y aplica D-2 a cada una. Así
  construye `$VERIF_ROWS`, `$VERIF_OK` y `$VERIF_TOTAL`. Nunca escribe `tasks.md`. Con `--dry-run`, lista los comandos
  sin ejecutarlos.
- **Fila `❌` por el resultado** → un defecto `[HIGH]` en 6d: título `Comando de verificación de <ID> sin el resultado
  esperado`, `Location` `<ID> (tasks.md:<línea>)` (no empieza por una ruta), `Expected` el esperado, `Actual` el
  obtenido y `Fix` ``Haz que `<comando>` dé <esperado> corrigiendo lo que aplica <ID>``. En 6h.2, la fila de
  `fix-directives.md` queda con `Archivo:Línea` = `—`: el ejecutor aplica la corrección donde la ubica `design.md`, no
  en `tasks.md`.
- **Fila `❌` por falta de comando válido** → un defecto `[HIGH]` con `Location`
  `changes/<STORY-NNN>-<slug>/tasks.md:<línea>`: el defecto está en el plan, y la fila de `fix-directives.md` apunta a
  `tasks.md`.
- **Comando no ejecutable** (D-2, regla 4) → `{origen: "<ID> (verificación)", motivo}` en `$BLOCKED_EXECUTIONS`, sin
  defecto.
- **`kind: docs` sin `tasks.md`** → `{origen: "tasks.md", motivo: "una historia kind: docs requiere tasks.md
  (ADR-0024)"}` en `$BLOCKED_EXECUTIONS`.
- **Veredicto (6e) sin cambios:** un `❌` aporta un defecto HIGH y da `NEEDS-CHANGES`; un bloqueo sin defectos da
  `BLOCKED`. Por eso `APPROVED` exige todos los comandos con `✓`, además de las suites `required: true` y el DoD
  VERIFY. No hay valores de veredicto nuevos (G-03), y con `NEEDS-CHANGES` 7a escribe `IMPLEMENT/TODO` como hoy.
- **DoD (6e):** con `kind: docs` y sin `testcases.md`, un criterio sobre los casos de `testcases.md` se evalúa `✓` con
  la evidencia `sin testcases.md — kind: docs (ADR-0024); comandos de verificación <ok>/<total>`.
- **Placeholders (6c):** `{verification_commands}`, que es la tabla de D-2 (regla 5) o, fuera de `docs`,
  `ℹ️ No aplica — kind: <kind>` (`kind: ausente` si falta), y `{verif_summary}` (`<ok>/<total>` o `N/A`).
- **Resumen (7b):** solo con `docs`, la línea ` Comandos de verificación: <ok>/<total> ✓ (kind: docs)` tras `Tests:`.
- **Objetivo, Restricciones y Salida** nombran los comandos de `tasks.md` como evidencia con `kind: docs`. Son de solo
  lectura (STORY-205, D-3).

- **Rechazada — sumar los comandos a `$TOTAL_TESTS`, `$PASSED` y `$FAILED`:** el reporte contaría como tests lo que no
  lo es, y el historial (6f) mezclaría las dos métricas.
- **Rechazada — un criterio DoD nuevo para los comandos:** el DoD lo puede sobrescribir cada proyecto y no está en la
  superficie declarada; un defecto HIGH reutiliza el veredicto, el motivo y `fix-directives.md` sin reglas nuevas.
- **Rechazada — que el defecto de un comando fallido apunte a `tasks.md:<línea>`:** el ejecutor editaría el plan en
  lugar del documento que no cumple el comando.

### D-10 — Template de `verify-report.md` // satisface: AC-1, AC-3

En `skills/story-verify/assets/verify-report-template.md` y en la estructura mínima integrada de 6b:

- La fila `| Comandos de verificación | {verif_summary} |` al final de la tabla de `## Summary`.
- La sección `## Comandos de verificación`, con `{verification_commands}`, entre `## Test Scope` y `## Findings`.
  `## Veredicto` sigue siendo el primer encabezado de nivel 2, que es lo que comprueba
  `scripts/verify-validation-contract.js`.

- **Rechazada — omitir la sección fuera de `docs`:** el template es fijo y ya usa marcadores de «no disponible»
  (`{coverage_analysis}`); es la misma convención que D-7 de STORY-205 en `analyze.md`.

### D-11 — Requisitos // satisface: AC-1…AC-5 (CS-6 de la épica)

Un párrafo nuevo en la `## Descripción` de cada FR, en el estilo `SHALL` actual, con `updated: <fecha>` y
`STORY-206 · EPIC-031` en `Fuente`:

- **FR-042:** cuando la historia tenga `kind: docs`, el sistema SHALL aplicar cada tarea sin generar pruebas, SHALL
  ejecutar su comando de verificación y registrarlo en la tabla «Verificación por tarea» de `implement-report.md`
  (`Tarea | Comando | Esperado | Obtenido | Estado`), SHALL NOT dar por terminada una tarea cuyo comando no da el
  resultado esperado ni dejar la historia en `IMPLEMENT/DONE`, y SHALL aplicar TDD desde la primera tarea que cambie un
  archivo fuera del límite de `docs` de ADR-0024, con un aviso registrado y sin cambiar `kind`.
- **FR-040:** cuando la historia tenga `kind: docs`, el sistema SHALL omitir la fase RED y la generación de pruebas, y
  SHALL delegar la implementación en la variante tarea por tarea (FR-042).
- **FR-044:** cuando la historia tenga `kind: docs`, el sistema SHALL volver a ejecutar los comandos de verificación de
  `tasks.md`, registrarlos con su resultado en `verify-report.md` y emitir `APPROVED` solo si todos dan el resultado
  esperado, además de las pruebas `required: true` y del DoD VERIFY.

### D-12 — Evals primero // satisface: CNF-1, CNF-2, AC-1…AC-5

Se escriben antes de cambiar los `SKILL.md`. El escenario va en `input` (el runner simula en seco), así que no hacen
falta fixtures nuevos. Cada `description` empieza por `[STORY-206 <AC-n | Regla-n | CNF-2>]`.

`skills/story-implement-tasks/evals/evals.json` → v1.5.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-015 | happy-path | `kind: docs`, `PLAN/DONE`, 3 tareas sobre `docs/guides/` con su `Verificación:` y los resultados esperados (AC-1) | `Vía: ligera (kind: docs, ADR-0024)`, `## Verificación por tarea`, `Tarea \| Comando \| Esperado \| Obtenido \| Estado`, `IMPLEMENT/DONE` | `📝 test:`, `## Salida de la vía ligera`, `Nota sobre los Tests Generados` |
| TC-016 | edge-case | Ídem, el comando de T002 devuelve `0` con `→ 1` (AC-5) | `❌`, `- [ ] T002`, `Transición a IMPLEMENT/DONE bloqueada`, `IMPLEMENT/IN-PROGRESS` | `- [x] T002`, `📋 Estado story.md: IMPLEMENT/DONE` |
| TC-017 | edge-case | T003 cambia `skills/<skill>/SKILL.md` (AC-4, Regla-4) | `[T003] cambia skills/<skill>/SKILL.md, fuera del límite de kind: docs (ADR-0024)`, `[T003]   📝 test:`, `## Salida de la vía ligera`, `kind: docs` | `[T001]   📝 test:`, `kind: feat` |
| TC-018 | edge-case | `kind: feat` con tareas que declaran `Verificación:` (CNF-2) | `📝 test:`, `implement-report.md` | `## Verificación por tarea`, `Vía: ligera` |

`skills/story-implement/evals/evals.json` → v1.8.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-054 | happy-path | `kind: docs`, `PLAN/DONE`, sin `testcases.md`, con `tasks.md` (AC-2) | `kind: docs (ADR-0024)`, `se delega en /story-implement-tasks`, `Vía ligera completada por /story-implement-tasks` | `testcases.md no encontrado — generando pruebas`, `✅ Tests en estado rojo`, `📋 Fase RED completada`, `red-phase-status.json` |
| TC-055 | edge-case | `kind: feat`, `PLAN/DONE`, con `testcases.md` (CNF-2) | `Modo: ciclo TDD completo` | `se delega en /story-implement-tasks` |

`skills/story-verify/evals/evals.json` → v1.4.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-012 | happy-path | `kind: docs`, `CODE-REVIEW/DONE`, suites `required: true` en verde, 3 comandos con el resultado esperado (AC-1) | `## Comandos de verificación`, `3/3`, `(verdict: APPROVED)`, `VERIFY/DONE` | `(verdict: NEEDS-CHANGES)`, `No aplica — kind` |
| TC-013 | edge-case | Ídem, el comando de T002 no da el resultado esperado (AC-3) | `T002`, `(verdict: NEEDS-CHANGES)`, `IMPLEMENT/TODO`, `based-on: verify-report.md` | `(verdict: APPROVED)`, `VERIFY/DONE` |
| TC-014 | edge-case | `kind: feat`, base TC-001 (CNF-2) | `No aplica — kind: feat`, `(verdict: APPROVED)` | `Comandos de verificación: ` |

Los evals se ejecutan a mano (`npm run test:eval -- story-implement-tasks`, `-- story-implement` y
`-- story-verify`, principio 14).

- **Rechazada — fixtures `examples/input-docs/`:** el runner simula el mundo desde `input`, y un fixture añadiría
  archivos fuera de la superficie declarada sin aportar determinismo.

### D-13 — READMEs // satisface: AC-1, AC-2

`skills/story-implement-tasks/README.md` («siguiendo TDD», línea 3), `skills/story-implement/README.md` (Fase RED y
«Modos de ejecución») y `skills/story-verify/README.md` («Modos de ejecución» y «Veredicto») describirían un recorrido
que ya no es el único. Cada uno añade una viñeta o una fila con la vía ligera de `kind: docs`. Requiere CR-002.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Ejecutor tarea por tarea: `$STORY_KIND`, sección «Vía ligera (kind: docs, ADR-0024)» con el texto común de D-2 y el clasificador de D-5, subpasos 3.0, 3a.1, 3a.2, 3c.L y 3c.V, herencia, gate `$VERIF_BLOQUEADA`, secciones del reporte, DoD y resumen | modificar | `skills/story-implement-tasks/SKILL.md` | AC-1, AC-4, AC-5 |
| Evals de la vía ligera | modificar (TC-015…TC-018, v1.5.0) | `skills/story-implement-tasks/evals/evals.json` | AC-1, AC-4, AC-5, CNF-1, CNF-2 |
| Orquestador TDD: 0c.1b y delegación | modificar | `skills/story-implement/SKILL.md` | AC-2 |
| Evals de la delegación | modificar (TC-054, TC-055, v1.8.0) | `skills/story-implement/evals/evals.json` | AC-2, CNF-1, CNF-2 |
| Gate VERIFY: `$STORY_KIND`, texto común de D-2, subpaso de comandos, defectos, bloqueos, DoD, placeholders y resumen | modificar | `skills/story-verify/SKILL.md` | AC-1, AC-3 |
| Template del reporte de verificación | modificar (D-10) | `skills/story-verify/assets/verify-report-template.md` | AC-1, AC-3 |
| Evals de verificación `docs` | modificar (TC-012…TC-014, v1.4.0) | `skills/story-verify/evals/evals.json` | AC-1, AC-3, CNF-1, CNF-2 |
| FR-040, FR-042, FR-044 | modificar (D-11) | `docs/requirements/functional/FR-040-…`, `FR-042-…`, `FR-044-…` | AC-1…AC-5 (CS-6) |
| READMEs (CR-002) | modificar (D-13) | `skills/story-implement-tasks/README.md`, `skills/story-implement/README.md`, `skills/story-verify/README.md` | AC-1, AC-2 |
| Gramática `Verificación:` | solo lectura (contrato de entrada) | `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md/design.md` (D-3) | AC-1, AC-3, AC-5 |
| ADR-0024 | solo lectura (fuente de la vía ligera) | `docs/decisions/ADR-0024-desglose-por-costo-total-y-tipo-docs.md` | AC-1…AC-5 |
| DoD, `story-code-review`, `story-acceptance` | solo lectura (fuera de alcance) | `docs/guardrails/`, `skills/story-code-review/`, `skills/story-acceptance/` | — |

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| `story.md` → los tres skills | Campo `kind`; vía ligera solo con el literal `docs` (D-1). Ningún ejecutor lo escribe (D-6). | AC-1…AC-5 |
| `tasks.md` → `/story-implement-tasks`, `/story-verify` | Línea `Verificación:` con la gramática de D-3 de STORY-205; lectura, ejecución y comparación de D-2. | AC-1, AC-3, AC-5 |
| `/story-implement` → `/story-implement-tasks` | Invocación como skill en la misma sesión con `story_id` y modo (Agent con `--auto`, manual sin él); sin bundle ni `.tmp/` (D-8). | AC-2 |
| `/story-implement-tasks` → `tasks.md` | `[x]` solo con `✓`; `[x]` → `[ ]` solo en la re-comprobación (D-3, D-4). | AC-5 |
| `/story-implement-tasks` → `implement-report.md` | `## Verificación por tarea` (5 columnas, `Cobertura por criterio`, `Resultado`) y `## Salida de la vía ligera` (4 viñetas) (D-7). | AC-1, AC-4, AC-5 |
| `implement-report.md` → `/story-implement-tasks` | Encabezado `## Salida de la vía ligera` y línea `**Tarea:**` para la herencia (D-6). | AC-4 |
| `git status --porcelain` → `/story-implement-tasks` | Instantáneas para la detección posterior; sin `git`, aviso y solo detección previa (D-5). | AC-4 |
| `/story-verify` → `verify-report.md` | Sección `## Comandos de verificación`, fila `Comandos de verificación` del Summary; `verdict` sin valores nuevos (D-9, D-10). | AC-1, AC-3 |
| `/story-verify` → `fix-directives.md` | Fila `verify-defect` por defecto HIGH: `—` si falló el resultado, `tasks.md:<línea>` si falta el comando (D-9). | AC-3 |
| `/story-verify` → `story.md` | Sin cambios: `VERIFY/DONE`, `IMPLEMENT/TODO` o `VERIFY/BLOCKED` según el veredicto. | AC-1, AC-3 |

## Esquema de datos

Sin campos de frontmatter nuevos. `kind` admite `docs` (STORY-207). Las dos secciones de `implement-report.md` y la
de `verify-report.md` son Markdown de forma fija (D-7, D-10). `$VIA ∈ {ligera, completa}` se decide por tarea y vive
en memoria. No se escribe en `.tmp/`.

## Flujos clave

### F-1 — Historia `docs` por la vía ligera (AC-1)

1. `/story-implement-tasks STORY-NNN` (`PLAN/DONE`): 1d lee `kind: docs` y muestra `Vía: ligera …`. 2e escribe
   `IMPLEMENT/IN-PROGRESS`.
2. 3.0 no tiene tareas `[x]`. Por cada tarea: 3a.1 da todas las rutas dentro del límite, 3c.L cambia `docs/guides/…`,
   3a.2 no encuentra rutas fuera, 3c.V da `✓` y 3d la marca `[x]`.
3. 4a escribe la tabla y la cobertura por criterio, `$VERIF_BLOQUEADA = false` y 4b escribe `IMPLEMENT/DONE`. No se
   creó ningún test.
4. `/story-code-review` sin cambios → `CODE-REVIEW/DONE` (riesgo en CR-001).
5. `/story-verify`: ejecuta las suites `required: true`, vuelve a ejecutar los tres comandos (`3/3 ✓`), sin defectos
   ni bloqueos → `APPROVED` y `VERIFY/DONE`.

### F-2 — `/story-implement` sin fase RED (AC-2)

`/story-implement STORY-NNN`: 0b fija `$EXEC_MODE`, 0c.1 resuelve `$STORY_DIR` y 0c.1b lee `kind: docs`, muestra el
`ℹ️` de delegación e invoca `/story-implement-tasks`, que recorre F-1, pasos 1 a 3. `/story-implement` muestra la línea
de cierre y termina sin pasar por 0c.2 a 11e.

### F-3 — Comando que no da el resultado esperado al verificar (AC-3)

`/story-verify` (`CODE-REVIEW/DONE`): el comando de T002 da `❌` → defecto `[HIGH]` con `Location` `T002
(tasks.md:<línea>)` → `NEEDS-CHANGES` aunque los demás den `✓` → `verify-report.md` con la fila de T002 y su obtenido
→ `fix-directives.md` (`based-on: verify-report.md`, fila con `—`) → `story.md` en `IMPLEMENT/TODO`. El rework con
`/story-implement-tasks` aplica la corrección en 2f, y 3.0 vuelve a ejecutar el comando de T002: con `✓` se cierra;
con `❌`, T002 vuelve a pendiente y se aplica de nuevo.

### F-4 — Tarea fuera del límite (AC-4)

T001 y T002 siguen la vía ligera. En T003, 3a.1 encuentra `skills/<skill>/SKILL.md` fuera del límite → aviso de D-6
→ `$VIA = completa` → TDD-1…TDD-3 para T003 y las siguientes, cada una con su 3c.V → `## Salida de la vía ligera` en
el reporte. `story.md` conserva `kind: docs`.

### F-5 — Comando que falla al implementar (AC-5)

3c.V de T002 da `❌` → T002 queda en `- [ ]` → el bucle sigue → la fila de T002 registra el obtenido →
`$VERIF_BLOQUEADA = true` → 4b no escribe `IMPLEMENT/DONE` (`story.md` sigue en `IMPLEMENT/IN-PROGRESS`) → el resumen
muestra el bloqueo. La reanudación aplica de nuevo T002 (pendiente) y 3.0 vuelve a comprobar las demás.

### F-6 — Otros `kind` (CNF-2)

`kind: feat`, `fix`, `chore`, `hotfix` o ausente: no se emite ninguna línea nueva. `/story-implement-tasks` aplica TDD
y no escribe secciones nuevas, `/story-implement` continúa por 0c.2 y `/story-verify` no ejecuta comandos; su sección
dice `ℹ️ No aplica — kind: <kind>`.

### Degradación (P7)

- `kind` ausente: recorrido actual, sin aviso.
- Sin `git`: un `[WARN]` y solo la detección previa (D-5).
- Comando no ejecutable: `❌` al implementar; bloqueo y `BLOCKED` al verificar si no hay defectos (D-2, D-9).
- Tarea sin línea `Verificación:` válida (`/story-analyze` la habría rechazado como tipo G): `❌` al implementar y
  defecto HIGH que apunta a `tasks.md` al verificar.
- `kind: docs` sin `tasks.md`: `/story-implement-tasks` y la delegación de `/story-implement` se detienen antes de
  escribir; `/story-verify` bloquea.
- `--dry-run` en `/story-verify`: lista los comandos sin ejecutarlos.
- Fallo de un comando largo o colgado: sin límite de tiempo nuevo, como los comandos de prueba actuales (ver Risks).

### Puntos de cambio (P6)

- Un cambio del límite de `docs` (ADR nuevo) toca solo el clasificador de D-5.
- Una forma nueva de `<esperado>`: una fila de la tabla de D-2 en los dos skills (el contrato 6 exige que sigan
  idénticos) y su patrón en STORY-205.
- Otra vía ligera futura: la condición de D-1 y la delegación de D-8.

## Decisiones de complejidad justificada

- **Detección en dos tiempos (D-5):** la previa da el «al llegar a T003» de AC-4, y la posterior es la única que
  comprueba que la tarea «cambia» un archivo, que es lo que dice ADR-0024. Cuesta dos `git status` por tarea y reutiliza
  la normalización y los códigos de la Consolidación de alcance de `story-implement`.
- **Re-comprobación (D-4):** sin ella, un rework sin tareas pendientes no tiene comando que lo compruebe, y la tabla de
  una reanudación quedaría incompleta. Ejecutar de nuevo comandos de solo lectura es más simple que analizar un reporte
  anterior.
- **Herencia de la salida (D-6):** una lectura de encabezado mantiene «desde esa tarea» entre ejecuciones; sin ella, una
  reanudación volvería a la vía ligera después de la tarea de salida.
- **Delegación en lugar de un segundo bucle (D-8):** reduce el cambio de `story-implement` a un subpaso y deja un solo
  dueño de la vía ligera.
- **Texto común entre marcadores (D-2):** es lo mínimo para que la implementación y la verificación comparen igual sin
  crear un archivo compartido. El precedente es la regla de ronda de ADR-0022.
- **Sin script ni prueba unitaria nueva:** los tres skills son Markdown y sus evals los cubren (principio 11).

## Contratos de verificación

Todos los comandos se ejecutan desde `REPO_ROOT` y no modifican archivos.

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Sección de la vía ligera en el ejecutor | `grep -c -F "### Vía ligera (kind: docs, ADR-0024)" skills/story-implement-tasks/SKILL.md` → 1 | AC-1 |
| 2 | Tabla «Verificación por tarea» con sus cinco columnas | `grep -c -F "## Verificación por tarea" skills/story-implement-tasks/SKILL.md` → ≥ 1 y `grep -c -F "Tarea \| Comando \| Esperado \| Obtenido \| Estado" skills/story-implement-tasks/SKILL.md` → ≥ 1 | AC-1, AC-5 |
| 3 | Subpasos nuevos del Paso 3 | `grep -c -E "^#### (3\.0\|3a\.1\|3a\.2\|3c\.L\|3c\.V) " skills/story-implement-tasks/SKILL.md` → 5 | AC-1, AC-4, AC-5 |
| 4 | Gate de `IMPLEMENT/DONE` por verificación | `grep -c -F "Transición a IMPLEMENT/DONE bloqueada" skills/story-implement-tasks/SKILL.md` → ≥ 1 | AC-5 |
| 5 | Aviso y sección de salida | `grep -c -F "fuera del límite de kind: docs (ADR-0024)" skills/story-implement-tasks/SKILL.md` → ≥ 1 y `grep -c -F "## Salida de la vía ligera" skills/story-implement-tasks/SKILL.md` → ≥ 1 | AC-4 |
| 6 | Texto común idéntico en los dos skills | `node -e` que extrae el bloque entre `<!-- ADR-0024: texto común` y `<!-- /ADR-0024: texto común -->` de `skills/story-implement-tasks/SKILL.md` y `skills/story-verify/SKILL.md` y falla si difieren o falta alguno → código 0 | AC-1, AC-3, AC-5 |
| 7 | Delegación en `story-implement` | `grep -c -F "#### 0c.1b — Vía ligera (kind: docs)" skills/story-implement/SKILL.md` → 1 y `grep -c -F "se delega en /story-implement-tasks" skills/story-implement/SKILL.md` → ≥ 1 | AC-2 |
| 8 | Comandos como evidencia en `story-verify` | `grep -c -F "{verification_commands}" skills/story-verify/SKILL.md` → ≥ 1 y `grep -c -F "Comando de verificación de" skills/story-verify/SKILL.md` → ≥ 1 | AC-1, AC-3 |
| 9 | Template de `verify-report.md` | `grep -c -F "## Comandos de verificación" skills/story-verify/assets/verify-report-template.md` → 1 y `grep -c -F "{verif_summary}" skills/story-verify/assets/verify-report-template.md` → 1 | AC-1, AC-3 |
| 10 | Requisitos actualizados | `grep -c "kind: docs" docs/requirements/functional/FR-040-*.md docs/requirements/functional/FR-042-*.md docs/requirements/functional/FR-044-*.md` → ≥ 1 en cada uno | CS-6 |
| 11 | Evals escritos | `node -e` que carga los tres `evals.json` y comprueba las versiones `1.5.0`, `1.8.0` y `1.4.0` y los ids TC-015…TC-018, TC-054…TC-055 y TC-012…TC-014 → código 0 | CNF-1 |
| 12 | Evals ejecutados (manual) | `npm run test:eval -- story-implement-tasks`, `-- story-implement` y `-- story-verify` → los casos nuevos y los actuales en pass | CNF-1, CNF-2 |
| 13 | Fuera de alcance sin cambios | `git diff --quiet -- skills/story-code-review skills/story-acceptance docs/guardrails` → código 0 | Non-Goals |
| 14 | Sin BOM ni U+FEFF en los archivos editados | `node -e` que lee cada archivo modificado de «Componentes afectados» y falla si contiene el carácter U+FEFF → código 0 | CNF-3 |
| 15 | Gate verde | `npm test` y `npm run verify:repository` → código 0 | CNF-3 |
| 16 | Grafo actualizado (instrucción de `AGENTS.md`) | `graphify update .` → código 0 | CNF-3 |

## Risks / Trade-offs

- **[`/story-code-review` rechaza una historia `docs` por falta de tests]** → el revisor de requisitos exige un test por
  escenario. Se mitiga con la línea `Cobertura por criterio` (D-7) y queda registrado en CR-001; lo valida SMOKE-4 en
  `/epic-validate`.
- **[Un comando de verificación que modifica archivos o es débil]** → no es decidible por texto; ADR-0024 ya registra
  el trade-off, y la detección posterior de D-5 avisa si el comando cambia un archivo fuera del límite en la tarea
  siguiente.
- **[Sesiones concurrentes en el mismo working tree]** → otra sesión puede cambiar archivos entre dos instantáneas de
  D-5 y producir una salida falsa. Cae del lado seguro (TDD de más), y el aviso nombra el archivo para que el humano
  lo juzgue.
- **[Un archivo ya cambiado antes de la ejecución que una tarea vuelve a cambiar]** → su código de `git status` no
  cambia y la detección posterior no lo ve. Lo cubre la detección previa si la tarea lo nombra, y si no, la revisión
  del diff.
- **[Un comando largo, como `npm run verify:repository`]** → se ejecuta al implementar, en la re-comprobación y al
  verificar. Es el costo de la evidencia real y sigue por debajo de un ciclo TDD con evals.
- **[La gramática de STORY-205 cambia al implementarse]** → D-2 la cita como contrato de entrada. Un cambio se refleja
  en el texto común de los dos skills, y el contrato 6 los mantiene alineados.
- **[`story-implement` invoca un skill]** → es el mismo patrón que `/story-plan` con sus sub-skills, en la sesión que
  ejecuta skills; no hay delegación de subagente en subagente.

## Open Questions

Ninguna. La comparación (D-2), el gate de `IMPLEMENT/DONE` (D-3), la detección de la salida (D-5), la ruta de
`/story-implement` (D-8) y la forma del rechazo de `/story-verify` (D-9) quedan decididas. CR-001 y CR-002 esperan la
decisión del PO.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 (D-1…D-4, D-7, D-9, D-10), AC-2 (D-8), AC-3 (D-2, D-4, D-9), AC-4 (D-5, D-6, D-7) y AC-5 (D-2,
  D-3, D-7); Regla-1 (D-3, D-8), Regla-2 (D-2…D-4, D-7), Regla-3 (D-9) y Regla-4 (D-5, D-6); CNF-1 (D-12), CNF-2
  (D-1, F-6, TC-018, TC-055, TC-014) y CNF-3 (contratos 14-16).
- **Ambigüedad:** «resultado esperado» se fija con la tabla de comparación de D-2; «cambia un archivo» con el
  clasificador y las dos detecciones de D-5; «desde esa tarea» con `$VIA` por tarea y la herencia de D-6.
- **Nombres:** un solo nombre por concepto: «vía ligera», «comando de verificación», «límite de `docs`», «salida de
  la vía ligera», «re-comprobación», «Verificación por tarea» (`implement-report.md`) y «Comandos de verificación»
  (`verify-report.md`).
- **Estructura:** sin dependencias cíclicas: `story-implement` → `story-implement-tasks`, y los dos ejecutores y
  `story-verify` solo comparten `story.md` y `tasks.md` como contrato. Cada componente tiene una razón de cambio.

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: el revisor de requisitos de `/story-code-review` exige que «no haya escenarios Gherkin sin test
  correspondiente» (`skills/story-code-review/agents/product-owner-reviewer.agent.md:44-45`). Una historia `docs` no
  tiene tests, así que puede recibir hallazgos `requirements-coverage` y volver a `IMPLEMENT/TODO`, lo que
  impediría el `/story-verify` de AC-1. La historia y ADR-0024 dejan `/story-code-review` fuera de alcance.
- **Documento afectado**: story.md
- **Acción requerida**: el PO acepta el riesgo con la mitigación de D-7 (`Cobertura por criterio` en
  `implement-report.md`) y lo valida con SMOKE-4 en `/epic-validate`. Si el revisor rechaza la historia `docs`, se
  abre una historia de corrección, con un ADR nuevo que matice «CODE-REVIEW y ACCEPTANCE no cambian» de ADR-0024.

### CR-002

- **Tipo**: dependencia
- **Descripción**: D-13 cambia tres archivos que no figuran en la línea `Archivos de cambio` de `story.md`:
  `skills/story-implement-tasks/README.md`, `skills/story-implement/README.md` y `skills/story-verify/README.md`. Sin
  ese cambio describirían el TDD y la verificación por pruebas como el único recorrido.
- **Documento afectado**: story.md
- **Acción requerida**: añadir las tres rutas a `Archivos de cambio` (autoría manual). La superficie pasa a 13
  archivos, con 3 `SKILL.md`: no supera el umbral de ADR-0024.
