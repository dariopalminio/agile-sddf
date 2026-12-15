---
alwaysApply: false
type: design
id: STORY-231
slug: STORY-231-story-delivery-compacto-design
title: "Design: story-delivery compacto"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-231
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-231-story-delivery-compacto
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
---

<!-- Referencias -->
[[STORY-231-story-delivery-compacto]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]]

## Context

Compacta `skills/story-delivery/SKILL.md` (AC-1) y reescribe su descripción (AC-2) sin cambiar estados, mensajes, flags ni la confirmación humana (AC-3, AC-4, Regla-2). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 528 líneas, 34 891 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 24 423 bytes (−10 468) y < 500 líneas. Último cambio: `0fb09069`. No tiene `triggers:`.
- `description`: 606 caracteres (normalizada a un espacio). Meta de AC-2: ≤ 350 con las siete frases de invocación.
- Bytes por bloque (los mayores): 1d 3 078; `## Restricciones / Reglas` 3 034; `## Salida` 2 712 (una tabla de 12 caminos que repite los mensajes de cada paso); 4b 2 468; 4a 2 432; Paso 2 1 709; Paso 5 1 613; 6b 1 498; Paso 7 1 467; `## Objetivo` 1 371; 2b 1 286; `## Posicionamiento` 1 192; `## Entrada`, `## Parámetros`, `## Dependencias` y `## Modos de ejecución` 2 395 en conjunto.
- Repeticiones: el alcance de `--force` se dice en Objetivo, Posicionamiento, Parámetros, Reglas, la prosa de 1d y la tabla de gates de 1d («el único lugar que decide»); los mensajes de bloqueo se repiten en sus pasos y en `## Salida`; la regla de no ejecutar despliegues, en Objetivo, Reglas y 2b.
- `assets/delivery-report-template.md`: fuera de alcance (story.md § Fuera de alcance); sus literales `Fecha del override:` y `Estado previo:` los mide TC-013 y no cambian.
- `scripts/run-evals.js:217` usa `skillsDir: 'skills'` por defecto: los evals de CNF-1 leen la fuente, sin reinstalar.
- Ningún test de `test/` lee `skills/story-delivery/SKILL.md`: E2E-002 (`test/dod-story.test.js:554`) no incluye este skill; lo cubre el gate de `memory-system`.

Alcance: AC-1 a AC-4, Regla-1, Regla-2 y CNF-1. Fuera: lo de story.md § Fuera de alcance, `README.md` y `evals/` del skill.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223). Las líneas de `evals.json` son las del inicio de cada caso; `{story_id}` sustituye al ID concreto del caso.

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que cita `dod-story-deliver`; ninguna mención a `dod-story-checklist` | Gate | `skills/memory-system/scripts/dod-story.js:37`, `:356-368` |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y su bloque con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/`; ninguna frase «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:17-18`, `:71-80` |
| Rutas de configuración entre comillas invertidas que existen en la plantilla (`defaults.delivery-model`, `guardrails.dod.story.deliver`) | Gate | `scripts/verify-config-contract.js:104-160` |
| Descripción con `"story-delivery"`, `"entregar historia"`, `"DELIVER"`, `"DoD de entrega"`, `"delivery-model continuous"`, `"dry-run de entrega"`, `"forzar entrega"` | Activación (Regla-1) | Catálogo de skills del runtime; AC-2 |
| Tabla de evaluación: `\| # \| Criterio \| Estado \| Evidencia \|`; estados `no aplica en batch`, `⏸ no evaluado (dry-run)`; evidencias `confirmación humana`, `confirmación humana (delivery-model: continuous)`, `delivery-model: batch (sddf.config.yaml)`, `se ejecutaría: {comando}` | Eval | `evals.json:7` (TC-001), `:77`, `:222`, `:292`, `:323` |
| Entrega: `¿Confirmas la entrega de {story_id} a DELIVER/DONE? (s/n)`; escritura `status: DELIVER`, `substatus: DONE`, `updated:`; bloque de resultado `✅ {story_id} entregada: DELIVER/DONE`, `📋 story.md: status: DELIVER · substatus: DONE · updated: {hoy}`, `→ Siguiente paso: /story-complete {story_id}` | Eval | `evals.json:7` (TC-001), `:222` (TC-008) |
| Estado: `❌ La historia {story_id} no está en VERIFY/DONE. Estado actual: {status}/{substatus}`, las dos líneas de orientación (`ACCEPTANCE es un valor retirado (ADR-0025)…`, `story-delivery solo entrega historias verificadas: ejecuta antes /story-verify {story_id}.`), `story.md no cambió.`; sin `/story-acceptance` | Eval | `evals.json:48` (TC-002), `:465` (TC-015) |
| DoD bloqueado: `❌ Entrega bloqueada: criterios incumplidos del DoD`, `   - {n}. {texto} — {evidencia}`, `Corrige los criterios y vuelve a ejecutar /story-delivery {story_id}.` | Eval / Guía | `evals.json:77` (TC-003), `:492` (TC-016); `docs/guides/best-practices-for-skills.md:151` |
| Sugerencia de override: `→ Para entregar igualmente: /story-delivery {story_id} --force (el override queda en delivery-report.md). Para previsualizar: --dry-run.`, solo en los bloqueos de estado (1d) y DoD (Paso 5) en `interactivo` | Eval / Consumidor | `evals.json:465`, `:492` (contains); `:110` (TC-004), `:433` (TC-014) (not_contains `--force`, `Para entregar igualmente`); `skills/story-delivery/README.md:40` |
| Cancelación: `Entrega cancelada por el usuario. story.md no cambió.` | Eval | `evals.json:110` (TC-004), `:433` (TC-014) |
| Modelo: `❌ Falta un delivery-model válido en sddf.config.yaml › defaults.delivery-model (valor leído: {valor \| ausente}). Valores válidos: batch, continuous.`; sin `solo soporta delivery-model: batch` | Eval | `evals.json:139` (TC-005), `:195` (TC-007) |
| DoD ausente: `❌ DoD de entrega no encontrado (probado: <rutas>) → crea docs/guardrails/dod-story-deliver.md` | Eval | `evals.json:168` (TC-006) |
| Continuous: `¿El incremento de {story_id} ya está desplegado en producción? (s/n)`, `❌ En delivery-model: continuous, DELIVER exige que el incremento ya esté desplegado. …` | Eval | `evals.json:222` (TC-008), `:262` (TC-009) |
| Dry-run: `🔍 Dry-run: se evalúa la entrega sin escribir ningún archivo.`, `🔍 Dry-run: escribiría status: DELIVER, substatus: DONE y updated: {hoy} en story.md (tras tu confirmación).`, `🔍 Dry-run: la entrega quedaría bloqueada por:`, `- estado actual {status}/{substatus}`, `→ --force permitiría seguir y registraría el override en delivery-report.md.`, `🔍 Dry-run (--force): escribiría DELIVER/DONE en story.md tras tu confirmación y registraría en delivery-report.md los gates omitidos:`, `- precondición VERIFY/DONE (estado actual {status}/{substatus})`, `🔍 Dry-run: no se creó, modificó ni borró ningún archivo.` y los dos avisos `ℹ️`/`⚠️` del Paso 7 | Eval | `evals.json:292` (TC-010), `:323` (TC-011), `:359` (TC-012) |
| Force: `⚠️ --force: se omite la precondición VERIFY/DONE (estado actual: {status}/{substatus})`, `⚠️ --force: se omiten {N} criterio(s) incumplidos del DoD`, `¿Confirmas la entrega FORZADA de {story_id} a DELIVER/DONE omitiendo {gates}? (s/n)`, `✅ {story_id} entregada (forzada): DELIVER/DONE — override registrado en {ruta}/delivery-report.md`, `ℹ️ --force no fue necesario: no se omitió ningún gate.` | Eval | `evals.json:391` (TC-013), `:433` (TC-014) |
| Contrato con la plantilla del reporte: lectura de `assets/delivery-report-template.md` en 5a; `type: delivery-report`; secciones `## Override {n} — {date}` append-only; los campos que rellena 6a (fecha, `$ESTADO_PREVIO`, gates omitidos, criterios ❌ o `Ninguno`, `no aplica en batch`) | Consumidor | `skills/story-delivery/assets/delivery-report-template.md`; `evals.json:391` (`Fecha del override:`, `Estado previo:`) |
| Los demás mensajes literales: `❌ Flag no reconocido: {flag}. Flags válidos: --dry-run, --force`, `❌ La ruta {story_path} no es una historia de changes/ …`, `❌ No se encontró la historia {story_id} en changes/` y su línea de archivadas, `❌ No se encontró story.md en: <ruta>`, `🚚 Iniciando entrega para: {story_id}` y su bloque, `📋 DoD de entrega: {N} criterios desde {$DOD_PATH} (enforcement: {$DOD_ENFORCEMENT})`, `⚠️ Criterios incumplidos del DoD (enforcement: warn, no bloquean):`, `¿Se cumple «{texto del criterio}»? (s/n)`, los `❌` de 5a, 6a y 6b, `Se deshizo delivery-report.md; el estado no cambió.` | Conducta (Regla-2) | Pasos del propio skill; story.md Regla-2 |
| Flags y modos: `--dry-run`, `--force`; `$MODO` = `interactivo`, `forzado`, `previsualización`, `previsualización forzada`; con los dos flags manda `--dry-run` | Consumidor / Conducta | `docs/guides/sddf-commands-pipeline.md:138`; Paso 0b |
| Transiciones: entrada única `VERIFY/DONE`; escritura única `DELIVER/DONE` + `updated:`; sin estado intermedio `DELIVER/IN-PROGRESS`; nunca `SHIP` ni `COMPLETED` | Consumidor / Conducta (AC-3) | `skills/story-complete/SKILL.md:25`, `:196`; `evals.json:7`, `:391` (not_contains `status: SHIP`, `status: COMPLETED`) |
| Numeración `Paso 0`, `0b`, `1a`-`1d`, `2`, `2b`, `3`, `4a`-`4c`, `5`, `5a`, `5b`, `6a`, `6b`, `7` | Consumidor | Remisiones internas; descripciones de `evals.json` («Paso 1», «Paso 2») |
| Variables de estado (`$MODO`, `$BLOQUEOS`, `$ESTADO_PREVIO`, `$DELIVERY_MODEL`, `$DESPLIEGUE_AFIRMADO`, `$DOD_PATH`, `$DOD_ENFORCEMENT`, `$DOD_CRITERIOS`, `$INCUMPLIDOS`) | Conducta (Regla-2) | Remisiones internas del skill |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Descripción del skill | modificar | `skills/story-delivery/SKILL.md` (frontmatter) | AC-2, Regla-1 |
| C-2 | Cuerpo del skill compactado | modificar | `skills/story-delivery/SKILL.md` | AC-1, AC-3, AC-4, Regla-2 |

Sin cambios: `assets/delivery-report-template.md`, `evals/`, `README.md`, `scripts/` y `test/`. Se reutilizan `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Frontmatter (C-1) // satisface: AC-2, Regla-1

Solo `name: story-delivery` y `description: >-` con este texto (320 caracteres medidos con `node`, normalizado a un espacio):

> Verifica el DoD de entrega y, con confirmación humana, lleva una historia de VERIFY/DONE a DELIVER/DONE (batch o continuous; --dry-run, --force). Usar tras story-verify. Invocar para "story-delivery", "entregar historia", "DELIVER", "DoD de entrega", "delivery-model continuous", "dry-run de entrega" o "forzar entrega".

La lista de frases es literal y en el mismo orden que la actual.

### I-2 — Estructura del cuerpo (C-2) // satisface: AC-1, AC-3, AC-4, Regla-2

Orden: `# Skill: /story-delivery` → `## Objetivo` → `## Parámetros` → `## DoD aplicable` → `## Reglas` → `## Flujo de ejecución` (`### Paso 0` a `### Paso 7` con los subpasos actuales) → `## Salida`.

| Sección | Contenido compactado | Se elimina |
|---|---|---|
| `## Objetivo` | ≤ 4 líneas: qué hace (DoD criterio por criterio, confirmación, `VERIFY/DONE` → `DELIVER/DONE`); `batch` = listo para el próximo release, sin publicar; `continuous` = ya desplegado, con afirmación previa; nunca ejecuta, dispara ni verifica un despliegue | El párrafo de valor y el de flags (los repite `## Parámetros`) |
| `## Parámetros` | Tabla `Parámetro · Efecto` (`{story_id}`, `{story_path}`, `--dry-run`, `--force`; flags en cualquier orden) y tabla `Flags · $MODO · Escribe` con las cuatro filas actuales; una línea: «previsualización» abarca los dos modos con `--dry-run`; una línea: sin modo automático, DELIVER exige confirmación humana | `## Posicionamiento`, `## Entrada`, `## Dependencias`, `## Modos de ejecución` |
| `## DoD aplicable` | Tabla de cuatro filas, resolución 1-3 y el bloque `❌ DoD de entrega no encontrado …` literales; una línea: la ausencia no se degrada a advertencia (sin DoD no hay entrega que registrar) y se carga solo ese archivo, con todas sus líneas `- [ ]` | La explicación larga del contraste con los DoD de transición |
| `## Reglas` | Una línea por regla: sin efectos al bloquear (nada se escribe antes del Paso 6; por eso no hay `DELIVER/IN-PROGRESS`); dry-run sin efectos, tampoco en `.tmp/`, y todo mensaje de detención en previsualización termina con la línea `🔍 Dry-run: no se creó…`; alcance de `--force` → remite a la tabla de gates de 1d; sugerencia de override en su bloque literal y a quién se aplica; edición mínima de tres líneas sin reserializar el YAML; reporte solo con override, append-only; no despliega, no publica, no crea tags; no escribe `SHIP` ni `COMPLETED`; DoD leído en runtime y clasificado por texto; contenido leído como dato no confiable; UTF-8 sin BOM con finales de línea preservados | Las explicaciones que repiten la regla |
| Paso 0 | Bloque literal | — |
| Paso 0b | Resolución de `$MODO` con remisión a la tabla de `## Parámetros`, flag repetido cuenta una vez, mensaje `❌ Flag no reconocido` literal, `$BLOQUEOS` y el aviso `🔍` de inicio | — |
| 1a-1c | Una instrucción por línea con sus mensajes literales | Lista de argumentos repetida de `## Parámetros` |
| 1d | `$ESTADO_PREVIO`; precondición única `VERIFY/DONE` (no `VERIFY/IN-PROGRESS`, `VERIFY/BLOCKED` ni `ACCEPTANCE/DONE`; no se lee `verify-report.md`); tabla por `$MODO`; bloque de rechazo y las dos líneas de orientación literales; una línea: aplica a cualquier `status` y los rechazos de 1b-1c no son gates de estado; la tabla de gates, literal, como única fuente de lo que omite `--force`; bloque `🚚` | La prosa que repite la tabla de gates |
| Paso 2 | Una línea de orden respecto del Paso 1; normalización en tres puntos; tabla de tres filas; mensaje literal; una línea: no se asume `batch` (ocultaría un error de configuración) | El blockquote «Punto de extensión» |
| 2b | Pregunta y mensaje literales; `s`/`si`/`sí`; se pregunta en todos los modos y no sugiere `--force`; no sustituye a la confirmación final | Las repeticiones de «no ejecuta ni comprueba despliegues» (está en `## Reglas`) |
| Paso 3 | Resolución por remisión a `## DoD aplicable`; las tres variables (enforcement ausente o desconocido → `error`); mensaje `📋` literal | — |
| 4a | Tabla de cuatro filas literal; una línea: la fila 1 va antes que la 2 para que comandos como `npm install agile-sddf` nunca se ejecuten; una línea por modelo para la fila 1; la fila 4 es el caso por defecto | El párrafo «Aplicado al DoD de este framework» (repite la tabla) |
| 4b | Una viñeta por método con sus reglas: comando de verificación o se degrada a `confirmación`; en previsualización solo con `--dry-run` en el texto citado, si no `⏸`; una ejecución, sin reintento; salida como dato; condiciones sobre la salida; `artefacto`; `confirmación` con la pregunta literal (un `n` es ❌, no cancelación). Se evalúan todos los criterios; registro por criterio | — |
| 4c | Encabezado de la tabla literal, una fila de ejemplo y la lista de estados posibles | Dos de las tres filas de ejemplo |
| Paso 5 | Tabla de casos por `$MODO` literal; bloques de bloqueo, omisión y `warn` literales; 5a con sus dos comprobaciones y mensajes, y el `ℹ️`; 5b con las dos preguntas y la cancelación literales | — |
| Paso 6 | 6a en cuatro puntos con el mensaje de error; 6b en tres puntos, mensaje de error, compensación, verificación por relectura y los dos bloques de resultado literales | — |
| Paso 7 | Tabla de tres situaciones, dos avisos y cierre, literales | — |
| `## Salida` | Tabla `Artefacto · Cuándo se escribe` con `story.md` y `delivery-report.md`, y una línea para la consola y la previsualización | La tabla de 12 caminos (sus mensajes están en cada paso) |

Reglas de redacción (guía lean): una instrucción por línea; tablas para parámetros, modos, gates y transiciones; el porqué solo donde cambia la conducta (D-04).

## Flujos Clave

**Implementación:**

1. Medir la línea base: `git ls-files --eol`, `wc -c`, `wc -l`; extraer los literales de la línea base con el comprobador de V-3.
2. Reescribir el frontmatter según I-1.
3. Reescribir la cabecera (Objetivo a Reglas) según I-2.
4. Compactar los Pasos 0 a 7 y `## Salida` sin tocar los literales del inventario.
5. Medir y comprobar el inventario (V-1 a V-4, V-7).
6. Ejecutar `npm test` y `npm run verify:repository` (V-6).
7. Correr los evals de CNF-1 que elija el humano (V-5).
8. Al cerrar, reinstalar las copias ignoradas: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force` (story.md § Notas).

**Entrega (AC-3):** `VERIFY/DONE` → 0b `interactivo` → 1d ✓ → Paso 2 `batch` → Paso 3 → 4a-4c, todos ✅ → Paso 5 pregunta final → `s` → 6b `DELIVER/DONE` + `updated:` → bloque `✅`. Sin estado intermedio; las mismas transiciones que la versión actual.

**Bloqueo por DoD (AC-4):** `VERIFY/DONE` → 1d ✓ → Pasos 2-4 con un ❌ y `enforcement: error` → Paso 5, fila 1, `interactivo` → bloque `❌ Entrega bloqueada…` con la sugerencia de override → detener sin pregunta final; `story.md` byte a byte igual.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| C-2 queda por encima de 24 423 bytes | Recortar prosa fuera del inventario (4b, 1d, `## Reglas`); nunca un literal | AC-1 |
| Un literal del inventario cambia por error al reescribir | V-3 lo detecta contra la línea base; se restaura byte a byte | AC-3, AC-4, Regla-2 |
| La descripción nueva no activa el skill con alguna frase | Las siete frases son literales (V-2); la corrida de V-5 invoca el skill por nombre | AC-2, Regla-1 |
| Un DoD de otro proyecto con más criterios | El skill sigue leyendo los criterios en runtime (regla de `## Reglas`); la compactación no fija ningún criterio | Regla-2 |
| Un eval falla por un literal no inventariado | Se restaura el literal de la línea base y se añade al inventario | AC-3, AC-4 |

## Decisions

### D-01 — Eliminar la tabla de caminos de `## Salida` // satisface: AC-1

Elegida: `## Salida` queda en una tabla de dos artefactos y una línea; los mensajes viven solo en su paso.
- Alternativa: conservar la tabla de 12 caminos — Descartada porque repite ~2 000 bytes de mensajes ya escritos en los pasos y es una `## Salida` que repite el flujo (guía lean).
- Alternativa: moverla a `references/` — Descartada porque dividir SKILL.md queda fuera de EPIC-034.

### D-02 — Fusionar Entrada, Dependencias y Modos en `## Parámetros` // satisface: AC-1

Elegida: una tabla de parámetros y la tabla `Flags · $MODO · Escribe`; 0b remite a ella.
- Alternativa: conservar las cuatro secciones — Descartada porque repiten parámetros y rutas que el flujo ya nombra.
- Alternativa: eliminar la tabla de modos y dejar el mapeo en 0b — Descartada porque la columna `Escribe` es la referencia rápida de qué escribe cada modo.

### D-03 — La tabla de gates de 1d es la única fuente de `--force` // satisface: AC-1, AC-4, Regla-2

Elegida: se conserva literal; `## Reglas`, Paso 2, 2b y Paso 3 remiten a ella en una línea.
- Alternativa: conservar también la prosa de Objetivo, Posicionamiento, Parámetros y Reglas — Descartada porque dice lo mismo cinco veces.
- Alternativa: solo prosa — Descartada porque la tabla separa los tres modos en un vistazo y ya se declara «único lugar».

### D-04 — Conservar solo los porqués que cambian la conducta // satisface: AC-3, AC-4, Regla-2

Elegida: se conservan, en una línea cada uno: sin `DELIVER/IN-PROGRESS` (habría que revertirlo al bloquear); la fila 1 de 4a antes que la 2 (no ejecutar `npm install`); en previsualización solo comandos con `--dry-run` (un DoD ajeno podría escribir); `n` en un criterio es ❌, no cancelación; no asumir `batch`; la afirmación de despliegue no da por cumplido el criterio de instalación.
- Alternativa: eliminar todos los porqués — Descartada porque sin ellos el modelo podría reordenar la clasificación o cancelar ante un `n`.
- Alternativa: conservarlos todos — Descartada porque la mayoría repite la regla o cuenta su historia.

### D-05 — Descripción de 320 caracteres // satisface: AC-2, Regla-1

Elegida: el texto de I-1: qué hace, transición, modelos y flags en una frase, cuándo usarlo y las siete frases literales.
- Alternativa: solo frases de invocación — Descartada porque el catálogo pierde qué hace el skill y cuándo va en el pipeline.
- Alternativa: conservar «registrando el override en delivery-report.md» y los dos significados de DELIVER — Descartada porque supera 350 caracteres.

### D-06 — Conservar la numeración de pasos // satisface: AC-1, Regla-2

Elegida: se conservan `Paso 0b`, `1a`-`1d`, `2b`, `4a`-`4c`, `5a`, `5b`, `6a`, `6b` y `7`.
- Alternativa: renumerar — Descartada porque las remisiones internas y las descripciones de los evals citan esos pasos.
- Alternativa: quitar los subencabezados `####` — Descartada porque las remisiones («el Paso 5», «5a») necesitan destino.

### D-07 — Comprobación efímera de literales contra la línea base // satisface: AC-1, AC-3, AC-4

Elegida: un script de `node` en el scratchpad (V-3) que extrae de `git show HEAD:skills/story-delivery/SKILL.md` las líneas de bloques de código y los spans entre comillas invertidas que empiezan por `❌`, `⚠️`, `✅`, `🔍`, `ℹ️`, `🚚`, `📋`, `¿`, `→`, `Entrega cancelada` o `El estado de la historia`, y comprueba que cada uno, sin la sangría inicial, sigue en el archivo nuevo.
- Alternativa: un test en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: solo `grep -F` manual del inventario — Descartada porque son más de 40 literales y un error de transcripción pasaría.

### D-08 — Evals desde la fuente, reinstalación al cerrar // satisface: CNF-1

Elegida: los evals de CNF-1 corren sobre `skills/` (`scripts/run-evals.js:217`); la reinstalación de `.claude/skills/` y `.github/skills/` va al final, como dice story.md § Notas.
- Alternativa: reinstalar antes de los evals — Descartada porque los evals no leen las copias instaladas.
- Alternativa: no reinstalar — Descartada porque el resto de la épica y SMOKE-3 usarían el skill sin compactar.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: un archivo Markdown. Estimación de AC-1: frontmatter −300 B; Objetivo −900; Posicionamiento −1 190; Entrada, Parámetros, Dependencias y Modos −1 100; DoD aplicable −190; Reglas −1 000; 0b −190; 1a-1c −400; 1d −950; Paso 2 −700; 2b −480; Paso 3 −120; 4a −930; 4b −770; 4c −300; Paso 5 −700; Paso 6 −600; Paso 7 −270; Salida −2 100 ⇒ −13 190 B, ~21 700 B y ~330 líneas (meta: ≤ 24 423 y < 500). El margen de ~2 700 B cubre que algún recorte rinda menos de lo estimado.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaños | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 24 423 y `wc -l` < 500; tabla antes / después / variación | AC-1 |
| V-2 | Descripción | `node`: longitud normalizada ≤ 350 y las siete frases presentes por `includes`; `grep -c '^triggers:'` = 0 | AC-2, Regla-1 |
| V-3 | Literales | Comprobador de D-07 sin ausencias; `grep -F` de las anclas de Gate del inventario | AC-1, AC-3, AC-4, Regla-2 |
| V-4 | Conducta | `git diff` revisado: tabla por `$MODO` de 1d, tabla de gates, tabla de casos del Paso 5, tabla de 4a, 6a y 6b sin cambio de regla | AC-3, AC-4, Regla-2 |
| V-5 | Evals | `npm run test:eval -- story-delivery --only <casos>` con un camino feliz (p. ej. TC-001) y un error (p. ej. TC-016 o TC-003), a elección del humano; resultado en verify-report.md | AC-3, AC-4, CNF-1 |
| V-6 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-delivery/evals/ skills/story-delivery/assets/` vacío | AC-1 |
| V-7 | Codificación | UTF-8 sin BOM ni U+FEFF, comprobado por bytes con `node` | — |
| V-8 | Reinstalación | `git diff --no-index --quiet skills/story-delivery/SKILL.md .claude/skills/story-delivery/SKILL.md` → código 0 tras reinstalar | — |

## Risks / Trade-offs

- [Un recorte cambia un literal no inventariado] → V-3 compara contra la línea base y V-5 lo detecta en los evals; se restaura.
- [Sin la tabla de `## Salida`, el modelo pierde el resumen de caminos] → cada paso conserva su mensaje y su condición; la tabla de gates de 1d y la de casos del Paso 5 resumen las decisiones.
- [La descripción más corta activa peor el skill] → las siete frases quedan literales; la frase inicial conserva «DoD de entrega» y la transición.
- [Eliminar porqués lleva a otra conducta] → D-04 fija los que se conservan.

## Registro de Cambios (CR)

Sin CRs detectados.
