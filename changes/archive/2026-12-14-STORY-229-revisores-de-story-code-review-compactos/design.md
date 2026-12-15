---
alwaysApply: false
type: design
id: STORY-229
slug: STORY-229-revisores-de-story-code-review-compactos-design
title: "Design: Revisores de story-code-review compactos"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-229
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-229-revisores-de-story-code-review-compactos
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo
---

<!-- Referencias -->
[[STORY-229-revisores-de-story-code-review-compactos]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo]]

## Context

Compacta los cuatro revisores de `skills/story-code-review/agents/` (AC-1). No cambia sus criterios, sus severidades ni las secciones del informe parcial que lee el árbitro (Regla-2, AC-2). Las secciones compartidas quedan idénticas, y la prueba que las compara sigue detectando cuál difiere (Regla-1, AC-3). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12, HEAD `f8020f2a`; último cambio de los agentes: `b17e4737`):

- Los cuatro están en LF (`i/lf w/lf`) y suman 40 960 B y 637 líneas: `integration` 10 235 B / 156 l, `product-owner` 9 736 / 150, `security` 12 136 / 207, `tech-lead` 8 853 / 124. Meta de AC-1: ≤ 28 672 B (−12 288).
- Las copias instaladas de `.claude/skills/story-code-review/agents/` son idénticas a la fuente (`cmp`).
- Bytes por bloque:
  - Frontmatter: 857-1 039 por agente. La `description` ocupa 4-5 líneas.
  - `## Guía de revisión (REVIEW.md)`: 1 024 en cada uno, idéntica.
  - `## Evidencia de hallazgos bloqueantes`: 1 065-1 070, idéntica.
  - Criterios y misión: tech-lead 2 800; product-owner 1 808; integration 2 121; security, Pasos 1-4, 5 117.
  - Notas posteriores al bloque del informe y reglas: 810-1 533.
- Repeticiones:
  - La misión enumera lecturas que el bloque de contexto ya nombra.
  - Las notas de `$TESTCASES_AVAILABLE = false` aparecen dos veces: como comentario dentro del bloque del informe y como párrafo después.
  - `max-severity: ninguna` se repite en Formato de severidad y en Reglas.
  - En security, «no invocar skills» y «no ejecutar comandos» aparecen en 2b, en el Paso 1 y en Reglas.
- Lo que el árbitro lee de cada informe (`SKILL.md` Pasos 4a y 5b):
  - el frontmatter (`status`, `max-severity` y, en security, `checklist-sources` y `rules-evaluated`);
  - las tablas de `## Hallazgos` y de las secciones `Hallazgos — Cobertura en testcases.md` y `Hallazgos — Trazabilidad de diseño en testcases.md`, con sus columnas;
  - la fila de vacío de cada tabla;
  - `## Fuentes de checklist`.
- STORY-228 compacta `SKILL.md` en paralelo y reinstala el skill completo, `agents/` incluidos, antes de su propia revisión (su D-07). Ver CR-002.

Alcance: AC-1 a AC-3, Regla-1, Regla-2 y CNF-1. Fuera: lo de story.md § Fuera de alcance, `SKILL.md`, `README.md`, `examples/`, `evals/` y `test/`.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223). Búsqueda: `git grep -nF '<literal>' -- test scripts skills docs/guides`, sin contar los propios agentes.

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| Sección `## Evidencia de hallazgos bloqueantes` con cuerpo idéntico en los cuatro (cuerpo = hasta el siguiente `\n## `; un `---` final no cuenta), con `Fallo:` y `no verificado` | Test | `test/story-code-review-evidence-dedup.test.js:25`, `:31-44`, `:71-82` |
| Cada agente tiene al menos una fila de ejemplo que empieza por `\| HIGH \|` o `\| MEDIUM \|`, con `Fallo:` y un `Archivo:Línea` válido (sin `:0`). **Ninguna otra fila de tabla del agente puede empezar por `\| HIGH \|` o `\| MEDIUM \|`** | Test | `test/story-code-review-evidence-dedup.test.js:26`, `:46-48`, `:84-94` |
| Sección `## Guía de revisión (REVIEW.md)` con cuerpo idéntico en los cuatro (hasta la siguiente línea que empieza por `## `) | Test | `test/story-code-review-review-md.test.js:18`, `:41-48`, `:66-75` |
| `$REVIEW_PATH` en cada agente | Test | `test/story-code-review-review-md.test.js:59-64` |
| Ningún agente contiene `Principio 6`, `teléfono descompuesto` ni `un solo nivel de delegación` | Test | `test/story-code-review-review-md.test.js:52-57` |
| La regla de orden, literal y una sola vez por agente: «Ordena las filas de cada tabla de hallazgos por severidad (`HIGH`, `MEDIUM`, `LOW`) y, dentro de una misma severidad, de más a menos relevante: el árbitro conserva los primeros `LOW` hasta el tope.» | Test | `test/story-code-review-low-noise.test.js:25`, `:294-297` |
| Frontmatter con `output: .tmp/story-code-review/{story_id}/<rol>-report.md` (`tech-lead`, `product-owner`, `integration`, `security`); ninguna ruta `.tmp/story-code-review/<x>-report.md` sin `{story_id}/`; sin `docs/policies/*security-checklist` | Test | `test/story-code-review-paths.test.js:23-56` |
| `docs/guardrails/gr-*security*.md` en `security-reviewer` | Test | `test/story-code-review-paths.test.js:58-65` |
| `status: approved \| needs-changes` y `{approved \| needs-changes}` en el bloque del informe: los hits L-4 de los agentes están cubiertos por la excepción `STORY-141` (agentes y `examples/`) | Gate | `scripts/verify-validation-contract.js:25-31`, `:196-203`, `:316-318` |
| Bloque del informe de cada agente: frontmatter (`agent`, `dimension`, `status`, `max-severity`; security además `checklist-sources: [<rutas usadas> \| baseline-embebido]` y `rules-evaluated`), título `# Informe: …`, encabezados `## Hallazgos` (tech-lead, security), `## Hallazgos — Cobertura de escenarios en tests` y `## Hallazgos — Cobertura en testcases.md` (product-owner), `## Hallazgos — Conformidad estructural` y `## Hallazgos — Trazabilidad de diseño en testcases.md` (integration), `## Fuentes de checklist` (security), `## Veredicto` y las columnas de cada tabla | Contrato | `skills/story-code-review/SKILL.md:460-462`, `:497`, `:805-812` (4a, 4a.3, 5b) |
| Reglas de `status` (`approved` si `max-severity ∈ {LOW, ninguna}`; `needs-changes` si `∈ {HIGH, MEDIUM}`): «status conforme al contrato local del revisor» | Contrato | `skills/story-code-review/SKILL.md:460` |
| Filas de vacío: `Sin hallazgos de calidad de código`, `Todos los escenarios Gherkin cubiertos`, `Todos los ACs cubiertos en testcases.md`, `Arquitectura consistente con design.md`, `Trazabilidad de diseño correcta en testcases.md`, `Sin hallazgos de seguridad`; notas `ℹ️ testcases.md no encontrado — …`, `ℹ️ implement-report.md no encontrado — …`, `⏭️ Sin archivos fuente resueltos — auditoría de seguridad omitida.` y `- baseline embebido (checklist de seguridad no encontrado en el contexto de ejecución)` | Contrato / Eval | `SKILL.md:807` («fila de vacío del agente»); `examples/example-approved/code-review-report.md:40`, `:56`; `evals.json:284-317` (TC-008: `baseline`) |
| Encabezados `## Contexto recibido del orquestador` y `## Estándar de aprobación`, y las variables del bloque de contexto de cada agente (`$STORY_ID`, `$STORY_DIR`, `$CONSTITUTION_PATH`, `$DOD_PATH`, `$REVIEW_PATH`; product-owner e integration, `$IMPL_REPORT_AVAILABLE` y `$TESTCASES_AVAILABLE`; security, `$REPO_PATH`, `$IMPL_REPORT_AVAILABLE` e `$IMPL_FILES`) | Consumidor | `SKILL.md:378-391` (3b); `changes/STORY-228-…/design.md` (ancla «Contrato» de 3b) |
| Frontmatter del agente: `name`, `description` con «Invocado exclusivamente por el orquestador story-code-review», `role` (`Inspector de Código`, `Guardián de Requisitos`, `Inspector de Integración`, `Auditor de Seguridad`) y `dimension` (`code-quality`, `requirements-coverage`, `integration-architecture`, `security`) | Consumidor | `SKILL.md:5-6`, `:732`; `docs/guides/best-practices-for-skills.md:297-307` |
| Fuentes de reglas de security en su orden (2a glob más los enlazados desde `$CONSTITUTION_PATH`/`$DOD_PATH`, deduplicados; 2b `security-audit/assets/security-checklist.md` bajo `skills/`, `.claude/skills/`, `.agents/skills/` y `.github/skills/`, solo leído; 2c baseline), formato `- [ ] <regla> — <método>: \`<rule-id>\` (error\|warn)`, los ocho `BASE-0N` con su severidad y la tabla de normalización | Conducta (Regla-2) / Eval | `SKILL.md:410`; `evals.json:927-958` (TC-009), `:1018` (`BASE-01`) |
| Criterios de revisión, severidades y «Estándar de aprobación» de cada agente, con sus frases evaluadas: `N+1`, `Dependencia nueva '<paquete>' sin justificación de necesidad` | Conducta (Regla-2) / Eval | `evals.json:163-192` (TC-005), `:255-269` (TC-007) |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Secciones compartidas canónicas | modificar (×4) | `## Guía de revisión (REVIEW.md)` y `## Evidencia de hallazgos bloqueantes` de los cuatro agentes | AC-1, AC-3, Regla-1 |
| C-2 | Tech-Lead-Reviewer | modificar | `skills/story-code-review/agents/tech-lead-reviewer.agent.md` | AC-1, AC-2, Regla-2 |
| C-3 | Product-Owner-Reviewer | modificar | `skills/story-code-review/agents/product-owner-reviewer.agent.md` | AC-1, AC-2, Regla-2 |
| C-4 | Integration-Reviewer | modificar | `skills/story-code-review/agents/integration-reviewer.agent.md` | AC-1, AC-2, Regla-2 |
| C-5 | Security-Reviewer | modificar | `skills/story-code-review/agents/security-reviewer.agent.md` | AC-1, AC-2, Regla-2 |

Sin cambios: `SKILL.md` (STORY-228), `assets/`, `scripts/`, `evals/`, `examples/`, `README.md` y `test/`. Se reutilizan `test/story-code-review-evidence-dedup.test.js` (AC-3), `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Estructura común de C-2 a C-5 // satisface: AC-1, AC-2, Regla-2

Orden de secciones en cada agente:

1. Frontmatter: `name`, `description` (una o dos líneas: qué revisa, que escribe su informe en `output:` y «Invocado exclusivamente por el orquestador story-code-review — no invocar directamente.»), `role`, `dimension`, `output`. Todos los valores sin cambios, salvo `description`.
2. `# Agente: <Nombre> (<rol>)` y una frase de rol.
3. `## Contexto recibido del orquestador`: una viñeta por variable, con su significado en ≤ 8 palabras y sin ejemplos.
4. `## Tu misión`: lecturas y criterios. Tech-lead, product-owner e integration usan una lista numerada de lecturas y, debajo, criterios agrupados en una línea por grupo. Security conserva sus Pasos 1-4 (I-4).
5. `## Estándar de aprobación`: ≤ 2 frases. Se conservan el umbral de aprobación, lo que no bloquea y el reparto `HIGH`/`MEDIUM`/`LOW` propio de la dimensión.
6. `## Guía de revisión (REVIEW.md)`: texto canónico de I-2.
7. `## Formato de severidad`: una viñeta por severidad y por tabla, con su texto actual recortado. No va en forma de tabla (D-04).
8. `## Evidencia de hallazgos bloqueantes`: texto canónico de I-3.
9. `## Output requerido`: una línea con la ruta. Debajo, el bloque del informe (I-5) y, después, la tabla `Caso · Qué escribir` con las filas de vacío y las notas `ℹ️`/`⏭️`.
10. `**Reglas:**`:
    - `status: approved` si `max-severity ∈ {LOW, ninguna}`; `status: needs-changes` si `max-severity ∈ {HIGH, MEDIUM}`;
    - la regla de orden, literal;
    - en product-owner e integration, que la severidad máxima considera las dos tablas;
    - no escribir fuera de la ruta de `output:`;
    - `$STORY_ID` vacío: no escribir nada, no crear el directorio y devolver el control;
    - no hablar con el usuario.

    Las reglas comunes llevan el mismo texto en los cuatro agentes.

`max-severity: ninguna` sin hallazgos se dice una sola vez por agente.

### I-2 — `## Guía de revisión (REVIEW.md)` canónica (C-1) // satisface: AC-1, AC-3, Regla-1, Regla-2

Mismo cuerpo, byte a byte, en los cuatro agentes. Conserva las cuatro reglas actuales:

1. Sin `$REVIEW_PATH`, se revisa con los criterios propios.
2. Con `$REVIEW_PATH`, se aplica solo en la propia dimensión:
   - «Qué es «Importante» aquí» decide `HIGH`/`MEDIUM`, eligiendo entre los dos con el criterio actual;
   - «Tope de Minor» limita los `LOW`;
   - lo que excluye «No reportar» no se reporta con ninguna severidad;
   - de «Verificar siempre», cada revisor comprueba los ítems de su dimensión; los que no son claramente de ninguna los comprueba el Tech-Lead-Reviewer.
3. Precedencia: `$CONSTITUTION_PATH` y `$DOD_PATH` > `REVIEW.md` > este archivo. Una línea que contradice una fuente superior no se aplica.
4. `REVIEW.md` no cambia el formato del informe ni los valores de severidad (`HIGH`, `MEDIUM`, `LOW`, `ninguna`). Si una regla pide otra categoría, se conserva la severidad del hallazgo.

Presupuesto: ≤ 700 B (hoy 1 024).

### I-3 — `## Evidencia de hallazgos bloqueantes` canónica (C-1) // satisface: AC-1, AC-3, Regla-1

Mismo cuerpo, byte a byte, en los cuatro agentes. Contiene `Fallo:` y `no verificado`:

1. Aplica a `HIGH` y `MEDIUM`. El árbitro lo comprueba antes del veredicto.
2. `Archivo:Línea` válido: ruta desde la raíz y línea o rango, con los ejemplos `src/auth.js:42` y `src/auth.js:40-45`. No valen la ruta sin línea, la línea `0`, «varios archivos» ni `—`.
3. En las tablas sin esa columna (`AC / Escenario`, `Test Case ID`), la ubicación va entre paréntesis en la primera celda, con el ejemplo `AC-1 (changes/STORY-NNN-<slug>/story.md:30)`. Un escenario sin test se ubica en su línea de `story.md`.
4. La `Descripción` termina con `Fallo: <entrada o estado de partida> → <resultado erróneo observable>`. «Podría fallar» o «riesgo de» no son un escenario.
5. Sin los dos, el árbitro lo marca `no verificado` y no bloquea: decide si es un `LOW`. Los `LOW` no necesitan escenario de fallo.

Presupuesto: ≤ 750 B (hoy 1 065-1 070). El siguiente encabezado tras la sección es `## Output requerido`, sin `---` intermedio.

### I-4 — Pasos de C-5 (Security-Reviewer) // satisface: AC-1, AC-2, Regla-2

Se conservan los títulos `## Paso 1` a `## Paso 4`, los separadores `---` se eliminan y cada paso se reescribe en una instrucción por línea:

- **Paso 1:** se conservan los tres casos de alcance (`$IMPL_FILES`; `[x]` de `tasks.md`; `scope: no-resuelto` → Paso 4 con la nota `⏭️`) y `$SCOPE_FILES`. «No ejecutar `git diff` ni comandos para resolver el alcance» queda solo aquí.
- **Paso 2:** 2a, 2b y 2c con el orden y la acumulación de fuentes. En 2a, el formato de línea `- [ ] <regla> — <método>: \`<rule-id>\` (error|warn)` en una línea y la regla semántica con id `<archivo>:<línea>` y severidad `LOW`. En 2b, el bloque `### SEC-NNN` pasa a una línea que nombra sus campos (`**Condición:**`, `**Requerimiento:**`, `**Severidad:**`, `**Patrones de detección:**`, `**Referencia:**`), junto con la regla «evaluar solo las condiciones plausibles; ante duda, evaluar». «Solo se lee el checklist; nunca se invoca el skill de seguridad» queda solo aquí. Se conserva `$CHECKLIST_SOURCES`.
- **Paso 3:** la tabla de los ocho `BASE-0N`, sin cambios de regla ni de severidad.
- **Paso 4:** primer hallazgo por regla con archivo, línea y fragmento; la tabla de normalización; el principio de cautela en una línea.
- Se mantiene la frase «Nunca ejecutas el código auditado: solo análisis estático por búsqueda de patrones.». En `**Reglas:**` no se repiten las prohibiciones de los Pasos 1 y 2b.

### I-5 — Bloque del informe parcial // satisface: AC-2, Regla-2

El bloque `markdown` de cada agente conserva frontmatter, título, encabezados, columnas, filas de ejemplo `HIGH`/`MEDIUM` y `## Veredicto` (inventario, familia Contrato). Solo se eliminan:

- los comentarios `<!-- … -->` de product-owner e integration, porque su regla queda en la tabla `Caso · Qué escribir`;
- la fila placeholder `| LOW | path/file.ts:10 | descripción | acción concreta |` de tech-lead.

Tabla `Caso · Qué escribir`, después del bloque:

| Agente | Caso → texto literal |
|---|---|
| tech-lead | Sin hallazgos → `\| — \| — \| Sin hallazgos de calidad de código \| — \|` |
| product-owner | Escenarios cubiertos → `\| — \| — \| Todos los escenarios Gherkin cubiertos \| — \|`; ACs cubiertos → `\| — \| — \| Todos los ACs cubiertos en testcases.md \| — \|`; `$TESTCASES_AVAILABLE = false` → la segunda sección se sustituye por `ℹ️ testcases.md no encontrado — análisis de cobertura de test cases omitido.`; `$IMPL_REPORT_AVAILABLE = false` → nota al inicio de la primera tabla `ℹ️ implement-report.md no encontrado — análisis de archivos de test omitido. Se verificó cobertura solo desde los escenarios Gherkin de story.md.` |
| integration | Arquitectura consistente → `\| — \| — \| Arquitectura consistente con design.md \| — \|`; D-N válidas → `\| — \| — \| Trazabilidad de diseño correcta en testcases.md \| — \|`; `$TESTCASES_AVAILABLE = false` → `ℹ️ testcases.md no encontrado — análisis de trazabilidad de diseño omitido.`; `$IMPL_REPORT_AVAILABLE = false` → `ℹ️ implement-report.md no encontrado — conformidad verificada desde design.md y código fuente directamente.` |
| security | Sin hallazgos → `\| — \| — \| — \| Sin hallazgos de seguridad \| — \|`; sin checklist → `- baseline embebido (checklist de seguridad no encontrado en el contexto de ejecución)` en `## Fuentes de checklist`; alcance sin resolver → la tabla se sustituye por `⏭️ Sin archivos fuente resueltos — auditoría de seguridad omitida.`, con `max-severity: ninguna` y `rules-evaluated: 0` |

Dentro de la tabla `Caso · Qué escribir`, ninguna fila empieza por `| HIGH |` ni por `| MEDIUM |` (inventario, fila 2).

## Esquema de Datos

N/A: no cambia el esquema de ningún archivo. El informe parcial conserva el contrato de I-5.

## Flujos Clave

**Implementación:**

1. Medir la línea base: `git ls-files --eol`, `wc -c` y `wc -l` de los cuatro agentes. Copiar los originales a `.tmp/story-229/baseline/` (no versionado), para la referencia de AC-2 y el control de AC-3.
2. Redactar los textos canónicos de I-2 e I-3 y pegarlos en los cuatro agentes.
3. Reescribir C-2 a C-5 según I-1, I-4 e I-5, sin tocar los literales del inventario.
4. Medir y comprobar el inventario (V-1 a V-4).
5. Ejecutar `npm test` y `npm run verify:repository` (V-5).
6. Probar la divergencia de AC-3 con una mutación temporal (V-6).
7. Correr los evals de CNF-1 que elija el humano (V-8).

**Revisión con referencia (AC-2, D-03),** después de `IMPLEMENT/DONE`. No son tareas del ejecutor: tasks.md las lista aparte como procedimiento para quien lance la revisión.

1. Comprobar que `.claude/skills/story-code-review/agents/` es idéntico a `.tmp/story-229/baseline/`. Si no lo es, porque STORY-228 reinstaló, copiar los originales sobre la copia instalada.
2. Ejecutar `/story-code-review STORY-229` con los revisores originales.
3. Mover `code-review-report.md`, `fix-directives.md` y `code-review-lows.json` (si existen) y los cuatro informes de `.tmp/story-code-review/STORY-229/` a `.tmp/story-229/reference/`.
4. Devolver `story.md` a `IMPLEMENT/DONE`.
5. Reinstalar con `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`.
6. Ejecutar `/story-code-review STORY-229`. Esta es la revisión oficial de la historia, con los revisores compactados.
7. Comparar la revisión oficial con la referencia según V-7.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Un agente queda con su sección compartida distinta de las demás | `npm test` falla y la prueba nombra el archivo que difiere (`<agente> difiere de tech-lead-reviewer.agent.md`); se vuelve a copiar el texto canónico | AC-3, Regla-1 |
| La suma queda por encima de 28 672 B | Se recorta la prosa fuera del inventario (frases de rol, criterios redundantes con el formato de severidad), nunca un ancla | AC-1 |
| Un recorte convierte `Formato de severidad` o la tabla de casos en filas que empiezan por `\| HIGH \|` o `\| MEDIUM \|` | La prueba de filas de ejemplo falla (filas sin `Fallo:`); se vuelve a escribir en viñetas (D-04) | AC-1 |
| STORY-228 reinstala el skill mientras esta historia edita `agents/` | Su revisión usa los revisores que haya en ese momento en `skills/`. La referencia de AC-2 se restaura desde `.tmp/story-229/baseline/` (CR-002) | AC-2 |
| La revisión oficial y la referencia dan veredictos distintos | Se compara cada hallazgo que cambia el veredicto con el criterio del agente. Si el criterio se perdió en el recorte, se restaura y se repite la revisión oficial. Si el criterio sigue igual, se repite una vez para descartar la variación del modelo; si persiste, se registra en verify-report.md | AC-2, Regla-2 |
| `node` o la instalación fallan | Sin reinstalación no hay revisión con revisores compactados: AC-2 queda pendiente y se informa, sin marcar la tarea | AC-2 |

## Decisions

### D-01 — Textos canónicos para las secciones compartidas // satisface: AC-1, AC-3, Regla-1

Elegida: un único texto por sección (I-2, I-3), escrito una vez y pegado en los cuatro agentes. La prueba exige igualdad byte a byte.
- Alternativa: un archivo común incluido por referencia. Descartada: el subagente recibe solo el contenido de su `.agent.md` (contrato de invocación de la guía) y las pruebas buscan la sección dentro de cada agente.
- Alternativa: compactar cada agente por separado y después igualar. Descartada: produce cuatro variantes y obliga a elegir una.

### D-02 — Contrato del informe intacto, notas en una tabla // satisface: AC-2, Regla-2

Elegida: se mantiene el bloque del informe (I-5) y las reglas de casos especiales pasan a una tabla `Caso · Qué escribir`. Se eliminan los comentarios duplicados dentro del bloque y la fila placeholder `LOW`.
- Alternativa: acortar las filas de ejemplo `HIGH`/`MEDIUM`. Descartada: la prueba exige `Fallo:` y un `Archivo:Línea` válido, y el ejemplo enseña el formato que comprueba 4a.3.
- Alternativa: describir el informe en prosa. Descartada: el árbitro lee encabezados y columnas exactos.

### D-03 — Referencia de AC-2 con la propia historia // satisface: AC-2, CNF-1

Elegida: dos revisiones de STORY-229 sobre el mismo árbol, primero con los revisores originales y después con los compactados (Flujos Clave). La segunda es la revisión oficial. Así cambian solo los revisores: el código revisado y el `SKILL.md` instalado son los mismos.
- Alternativa: una historia archivada. Descartada: `/story-code-review` rechaza los estados `COMPLETED` y su código ya cambió.
- Alternativa: lanzar los cuatro subagentes a mano y deducir el veredicto. Descartada: AC-2 pide ejecutar `/story-code-review`, y el árbitro aplica verificación, fusión y PREEXISTENTE.
- Alternativa: los evals. Descartada: simulan los resultados de los revisores (`agent_results`) y no ejercitan sus `.agent.md`.

### D-04 — `Formato de severidad` en viñetas, no en tabla // satisface: AC-1

Elegida: una viñeta por severidad. Una tabla con filas `| HIGH | … |` haría fallar la prueba que exige `Fallo:` en toda fila de ese tipo.
- Alternativa: una tabla con la severidad en la segunda columna. Descartada: más bytes que las viñetas y frágil ante una reordenación.
- Alternativa: fundir el formato de severidad con `Estándar de aprobación`. Descartada: mezcla el umbral de aprobación con la clasificación y dificulta comprobar Regla-2.

### D-05 — AC-3 con una mutación temporal, sin test nuevo // satisface: AC-3

Elegida: la prueba existente ya compara las secciones y nombra el archivo (`${AGENT_FILES[i]} difiere de ${AGENT_FILES[0]}`). Se comprueba con una mutación temporal de una línea en un agente, respaldado en el scratchpad, y después se restaura y se compara con `cmp`.
- Alternativa: un test nuevo con fixture. Descartada: AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: no ejecutar la mutación. Descartada: AC-3 pide observar el fallo y el código de salida.

### D-06 — Comprobaciones efímeras // satisface: AC-1

Elegida: `wc`, `cmp`, `grep -F`, `git diff` y líneas de `node`. Los resultados de V-1 a V-6 y V-9 van en implement-report.md, y los de V-7 y V-8 en verify-report.md.
- Alternativa: un script en `scripts/`. Descartada: los scripts deterministas quedan para la épica del CLI.
- Alternativa: un test en `test/`. Descartada: CS-6.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: cuatro archivos Markdown y dos textos canónicos. Estimación de AC-1:

| Recorte | Bytes |
|---|---|
| Descripciones del frontmatter | −2 000 |
| Frases de rol y bloques de contexto | −1 400 |
| Guía de revisión (×4) | −1 300 |
| Evidencia (×4) | −1 300 |
| Misión y criterios de tech-lead, product-owner e integration | −2 300 |
| Pasos 1-4 de security | −1 700 |
| Estándar de aprobación y formato de severidad | −1 000 |
| Notas posteriores al bloque y reglas | −1 600 |
| **Total** | **≈ −12 600** |

Resultado previsto: ≈ 28 300 B (meta: ≤ 28 672). El margen es corto. Si V-1 no se cumple, se sigue recortando prosa fuera del inventario (Puntos de Variación).

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño | `git ls-files --eol` = `i/lf w/lf` en los cuatro; `wc -c` total ≤ 28 672. Tabla antes / después / variación de bytes y líneas por agente y del total, con su aporte a CS-3 (≤ 31 962 junto con `qa-engineer.agent.md`) | AC-1 |
| V-2 | Secciones compartidas y anclas de test | `node --test test/story-code-review-evidence-dedup.test.js test/story-code-review-review-md.test.js test/story-code-review-low-noise.test.js test/story-code-review-paths.test.js` con exit 0 | AC-1, AC-3, Regla-1 |
| V-3 | Contrato del informe | `grep -F` en cada agente de los encabezados, las columnas, las claves de frontmatter y las filas de vacío del inventario; tabla `Caso · Qué escribir` presente; `output:`, `role` y `dimension` sin cambios frente a la línea base | AC-2, Regla-2 |
| V-4 | Criterios sin cambios | Lista de criterios y severidades de la línea base contra la de cada agente compactado: cada criterio, regla `BASE-0N`, fila de normalización y umbral de `Estándar de aprobación` sigue presente (registrado en verify-report.md) | AC-2, Regla-2 |
| V-5 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-code-review/evals/evals.json` vacío | AC-1 |
| V-6 | Divergencia detectada | Se respalda `integration-reviewer.agent.md` en el scratchpad y se cambia una palabra de su `## Evidencia de hallazgos bloqueantes`. `node --test test/story-code-review-evidence-dedup.test.js` sale ≠ 0 y su salida contiene `integration-reviewer.agent.md difiere`. Se restaura el archivo y `cmp` lo confirma | AC-3 |
| V-7 | Misma revisión | Los cuatro informes de la revisión oficial tienen las mismas claves de frontmatter y los mismos encabezados `##` que los de `.tmp/story-229/reference/`; el `verdict` de `code-review-report.md` coincide con el de la referencia (D-03) | AC-2 |
| V-8 | Evals | `npm run test:eval -- story-code-review --only <casos>` con un camino feliz (p. ej. TC-008 o TC-009), un error (p. ej. TC-003 o TC-016) y un rework (p. ej. TC-005). El resultado queda en verify-report.md | CNF-1 |
| V-9 | Codificación | Los cuatro agentes en UTF-8 sin BOM ni U+FEFF y sin CR, comprobado por bytes con `node` | — |

## Risks / Trade-offs

- [El recorte borra un criterio sin que ninguna prueba lo note] → V-4 compara la lista de criterios con la línea base, y V-7 compara el veredicto.
- [Las dos revisiones de AC-2 difieren por la variación del modelo] → se repite una vez y se analiza hallazgo a hallazgo (Puntos de Variación). AC-2 se cumple si coincide el veredicto, no el texto.
- [Las revisiones de AC-2 cuestan dos ejecuciones de cuatro subagentes] → la segunda es la revisión oficial de la historia, así que el coste extra es una sola revisión.
- [Un margen de ≈ 370 B sobre la meta] → el inventario deja libre la prosa de criterios y misión. Si falta espacio, se recorta ahí.
- [STORY-228 reinstala a mitad de esta historia] → CR-002.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: AC-2 necesita los revisores compactados instalados antes de la revisión oficial de esta historia. Por eso la reinstalación de `.claude/skills/` y `.github/skills/` va antes de `/story-code-review` (Flujos Clave, paso 5 de la revisión), no al cerrar la historia como dice story.md § Notas.
- **Documento afectado**: story.md (Notas)
- **Acción requerida**: tasks.md ordena la referencia, la reinstalación y la revisión oficial; verify-report.md registra V-7.

### CR-002
- **Tipo**: dependencia
- **Descripción**: STORY-228 reinstala el skill completo (`agents/` incluidos) antes de su propia revisión. Si lo hace mientras esta historia ya editó `agents/`, su revisión usa los revisores compactados y la copia instalada deja de servir como referencia de AC-2.
- **Documento afectado**: design.md (Flujos Clave)
- **Acción requerida**: la referencia restaura los originales desde `.tmp/story-229/baseline/` si la copia instalada difiere. Avisar a quien ejecute STORY-228 de que su revisión puede usar revisores compactados.
