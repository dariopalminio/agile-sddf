---
type: epic
id: EPIC-034
slug: EPIC-034-compactar-skills-criticos-y-reportes
title: "Compactar los skills críticos del pipeline y sus reportes"
status: COMPLETED
substatus: DONE
parent: null
created: 2026-12-12
updated: 2026-12-14
completed: 2026-12-14
version: 7.1.0
related: []
---

# Épica: Compactar los skills críticos del pipeline y sus reportes

## Objetivo

Reducir los tokens y la cuota que consume cada historia recortando el texto redundante y verboso de los siete skills críticos del pipeline y de los reportes que escriben, sin cambiar su comportamiento ni sus contratos.

## Alcance

Solo compresión de texto, en cuatro frentes:

- **Guía de redacción lean** para SKILL.md, agentes locales y reportes: qué se conserva, qué se elimina y cómo se reescribe.
- **Siete skills compactados:** `story-implement`, `story-code-review` y sus cuatro revisores, `story-implement-tasks`, `story-verify` y su agente, `story-analyze`, `story-delivery` y `story-design`. Cada SKILL.md ocupa al menos un 30 % menos de bytes, sin la clave muerta `triggers:` y con la descripción en 350 caracteres o menos.
- **Reportes ejecutivos:** `design.md`, `analyze.md`, `implement-report.md`, `code-review-report.md` y `verify-report.md` con presupuesto de líneas. Remiten por ID en lugar de copiar y solo detallan los hallazgos.
- **Sin regresión:** los tests, gates y evals existentes no cambian y siguen pasando.

## Fuera de alcance

- Un CLI determinista (la épica siguiente) y la optimización determinista con scripts: resolución de raíz, medición del presupuesto de contexto, linters de tamaño o de duplicación y gates de WIP y de ADR inmutables.
- Dividir un SKILL.md en núcleo y `references/`. El límite de 500 líneas de `story-implement`, `story-implement-tasks`, `story-code-review` y `story-analyze` queda para esa épica.
- Cambiar la delegación: invocación de subagentes por ruta (reemplazo de ADR-0002), retorno compacto de subagentes, consolidador de `story-code-review` y orquestadores con subagentes.
- Cambiar estados, mensajes, flags, la plantilla de `fix-directives.md` o la conducta de cualquier skill.
- Modificar tests o casos existentes de los evals.
- Otros skills, `tasks.md` y `testcases.md`, el catálogo (alias `story-improve`), `docs/index.md`, `README.md`, AGENTS.md y el traslado de `agents/` a `assets/agents/`.

## Features/Historias

### Pipeline-Consumo de contexto-Redacción lean:
- [x] **STORY-223** — Guía de redacción lean de skills y reportes: sección en `docs/guides/best-practices-for-skills.md` y regla semántica en `docs/guardrails/gr-skill-creation-checklist.md`, con las anclas que se conservan y cómo inventariarlas, qué se elimina, cómo se reescribe (una instrucción por línea; tablas para parámetros, errores y transiciones; el porqué solo cuando cambia la conducta), las reglas de reporte ejecutivo y la medición con `wc -c` y `wc -l` (docs)
### Pipeline-Consumo de contexto-Planning compacto:
- [x] **STORY-224** — story-design compacto y design.md acotado: SKILL.md comprimido y design.md con presupuesto de líneas, sin repetir story.md ni el template, conservando las secciones que leen los skills posteriores
- [x] **STORY-225** — story-analyze compacto y analyze.md ejecutivo: SKILL.md comprimido; analyze.md detalla hallazgos y criterios incumplidos y resume las comprobaciones superadas, conservando lo que leen `story-fix-plan`, `story-plan`, `story-refine` y `epic-analyze`
### Pipeline-Consumo de contexto-Implementación compacta:
- [x] **STORY-226** — story-implement-tasks compacto e implement-report ejecutivo: SKILL.md comprimido; implement-report.md lista las tareas por ID y estado sin copiar tasks.md, conservando lo que leen `story-code-review` y `story-verify`
- [x] **STORY-227** — story-implement compacto: SKILL.md comprimido (hoy 1355 líneas) y su implement-report.md de la vía TDD con el mismo criterio; conserva el rework y los contratos con los subagentes (`results.json`, `red-phase-status.json` y `cycle-status.json`)
### Pipeline-Consumo de contexto-Revisión, verificación y entrega compactas:
- [x] **STORY-228** — story-code-review compacto y code-review-report ejecutivo: SKILL.md comprimido y con la descripción en 350 caracteres o menos; code-review-report.md con una línea por hallazgo; conserva el árbitro, el rework y las anclas de sus siete archivos de test
- [x] **STORY-229** — Revisores de story-code-review compactos: los cuatro `agents/*.agent.md` comprimidos, con sus secciones compartidas idénticas entre sí
- [x] **STORY-230** — story-verify compacto y verify-report ejecutivo: SKILL.md y `agents/qa-engineer.agent.md` comprimidos; verify-report.md con el exit code y una línea de resumen por comando, sin pegar su salida
- [x] **STORY-231** — story-delivery compacto: SKILL.md comprimido y la descripción de 606 a 350 caracteres o menos, conservando sus frases de invocación

## Criterios de salida

- [ ] **CS-1** — `docs/guides/best-practices-for-skills.md` tiene una sección de redacción lean para SKILL.md, agentes locales y reportes. Cubre las anclas que se conservan y cómo inventariarlas, lo que se elimina, cómo se reescribe, las reglas de reporte ejecutivo y la medición con `wc -c` y `wc -l`. `gr-skill-creation-checklist.md` tiene una regla semántica que remite a ella.
- [ ] **CS-2** — Cada uno de los siete SKILL.md ocupa al menos un 30 % menos de bytes que en la línea base de Notas (`wc -c`), y la tabla final queda registrada en Notas. `story-design`, `story-delivery` y `story-verify` quedan por debajo de 500 líneas.
- [ ] **CS-3** — Los cinco agentes locales (`story-code-review/agents/*.agent.md` y `story-verify/agents/qa-engineer.agent.md`) ocupan en conjunto al menos un 30 % menos de bytes. Las secciones que los tests exigen idénticas entre los cuatro revisores siguen idénticas.
- [ ] **CS-4** — Ninguno de los siete SKILL.md tiene la clave `triggers:`, y ninguna de sus descripciones supera 350 caracteres. Las de `story-delivery` y `story-code-review` conservan sus frases de invocación.
- [ ] **CS-5** — Las plantillas y reglas de `design.md`, `analyze.md`, `implement-report.md` (de sus dos escritores), `code-review-report.md` y `verify-report.md` cumplen esto:
  - declaran un presupuesto de líneas;
  - remiten por ID a lo que ya está en story.md, design.md o tasks.md en lugar de copiarlo;
  - detallan solo hallazgos, bloqueos y criterios incumplidos, y resumen lo que pasa;
  - no pegan la salida de los comandos;
  - conservan las secciones y claves que leen sus consumidores y el contrato de validación (`## Veredicto` como primera sección).
- [ ] **CS-6** — Sin pérdida de funcionalidad:
  - ningún archivo de `test/` cambia;
  - ningún caso existente de los `evals.json` de los siete skills cambia ni se elimina;
  - se conservan las anclas inventariadas en el design.md de cada historia;
  - `npm test` y `npm run verify:repository` pasan.
- [ ] **CS-7** — Cada skill compactado pasa una corrida manual de sus evals con `--only` sobre los casos que elige el humano. Incluye al menos un camino feliz y un caso de error, y queda registrada en el verify-report.md de su historia.

## Smoke tests

### SMOKE-1 — Tests, gates y evals intactos
```gherkin
Escenario: Los skills compactados no rompen ninguna prueba existente
  Dado los siete skills críticos compactados
  Cuando se ejecutan npm test y npm run verify:repository
  Entonces ambos pasan
  Y el diff de la épica no modifica archivos de test/ ni casos existentes de los evals.json de los siete skills
```

### SMOKE-2 — Planning más corto con el mismo análisis
```gherkin
Escenario: story-plan produce un planning más corto sin perder hallazgos
  Dado una copia en changes/ de una historia en SPECIFY/DONE cuyo planning con los skills originales se guardó como referencia
  Cuando se ejecuta /story-plan sobre la copia con los skills compactados
  Entonces design.md y analyze.md ocupan al menos un 30 % menos de bytes que los de referencia
  Y analyze.md no reporta más ERROR que el de referencia
```

### SMOKE-3 — Historia de punta a punta con reportes ejecutivos
```gherkin
Escenario: Una historia recorre el pipeline con los skills compactados
  Dado una historia en PLAN/DONE y los siete skills compactados reinstalados
  Cuando se ejecutan /story-implement, /story-code-review, /story-verify y /story-delivery
  Entonces la historia llega a DELIVER/DONE por las mismas transiciones de estado
  Y implement-report.md, code-review-report.md y verify-report.md cumplen su presupuesto de líneas y ocupan menos bytes que la mediana de la línea base
```

## Notas

- **Origen:** propuestas no versionadas de `.temp/propuestas-de-mejoras/EPIC-NN-optimizacion-consumo-de-contexto/`:
  - el informe de optimización del consumo de contexto, en `context-optimization-report.md` y su copia `optimization-report.md`;
  - el borrador de épica EPIC-26, que nunca se creó;
  - `optimizar-texto-para-contexto-skills-of-implements.md`;
  - la mejora 001 (`story-plan` con subagentes), la 007 (consolidador de `story-code-review`) y la 009 (orquestadores en suscripción frente a local).

  De todo eso, esta épica toma solo la compresión de texto.
- **Decisiones del usuario (2026-12-12):**
  - Solo se recorta texto redundante o verboso. El CLI determinista es la épica siguiente, y los scripts deterministas quedan fuera.
  - Skills: los siete del pipeline de historia, que se cargan en cada historia y escriben los reportes. `memory-system` y `epic-generate-stories` también superan 500 líneas, pero quedan fuera porque se usan poco.
  - Reportes: `design.md`, `analyze.md`, `implement-report.md`, `code-review-report.md` y `verify-report.md`.
  - Meta: al menos un 30 % menos de bytes por skill. Las 500 líneas solo se exigen a `story-design`, `story-delivery` y `story-verify`: para llegar a 500 solo comprimiendo, `story-implement` tendría que perder el 63 % de sus líneas.
  - Regresión: tests y gates intactos, más evals selectivos con `--only` por skill.
- **Línea base (2026-12-12, LF):**

  | Skill | Líneas | Bytes | Meta (bytes) |
  |---|---|---|---|
  | story-implement | 1355 | 93 374 | ≤ 65 361 |
  | story-code-review | 980 | 84 243 | ≤ 58 970 |
  | story-implement-tasks | 994 | 58 509 | ≤ 40 956 |
  | story-verify | 735 | 46 789 | ≤ 32 752 |
  | story-analyze | 784 | 39 246 | ≤ 27 472 |
  | story-delivery | 528 | 34 891 | ≤ 24 423 |
  | story-design | 561 | 24 324 | ≤ 17 026 |
  | Cinco agentes locales | 749 | 45 660 | ≤ 31 962 |

  Los siete SKILL.md suman 381 KB, el 38 % de los bytes de los 42 SKILL.md del repositorio. Con los agentes llegan a 427 KB, unos 115K tokens a 3,7 bytes por token.
- **Roadmap**:
  | ID | Story | Depends on |
  |----|-------|------------|
  | R1 | STORY-223 | — |
  | R2 | STORY-224 | R1 |
  | R3 | STORY-225 | R1 |
  | R4 | STORY-226 | R1 |
  | R5 | STORY-228 | R1 |
  | R6 | STORY-229 | R1 |
  | R7 | STORY-230 | R1 |
  | R8 | STORY-231 | R1 |
  | R9 | STORY-227 | R1, R4 |
- **Medianas de los reportes** (83 historias archivadas desde el 2026-11-01): `design.md` 29 640 B, `implement-report.md` 11 047 B, `analyze.md` 10 483 B, `code-review-report.md` 9 437 B y `verify-report.md` 5 597 B. `design.md` es la salida más grande y la nombran 12 skills. Dentro de una misma historia, la releen hasta seis skills posteriores.
- **Anclas de contrato que la compresión conserva.** Cada historia las inventaría en su design.md:
  - Tests: `## DoD aplicable` con solo el DoD de su etapa (`dod-story.test.js`). En `story-code-review`: los encabezados `#### 4a.3.` y `#### 4a.4.`, `$REVIEW_PATH`, los mensajes de lanzamiento con `[n/4]` y las secciones idénticas de los cuatro revisores.
  - Gates: el marcador `<!-- SDDF-FIXED-LAYOUT: v1 -->` y su bloque, `APPROVED` en los skills validadores y `## Veredicto` como primera sección de sus plantillas (`verify-validation-contract.js`).
  - Evals: los literales de `contains`, `not_contains` y `output_contains`.
  - Consumidores: las secciones y claves que leen otros skills, como `### Archivos fuera de lista blanca` de implement-report.md, y la numeración de pasos a la que remiten otros skills y las guías.
- **Patrones de recorte observados:**
  - secciones que repiten el flujo: «Qué hace este skill», «Arquitectura de delegación» y una `## Salida` que repite los pasos;
  - diagramas de posicionamiento;
  - trazabilidad histórica que no cambia la conducta: STORY-NNN, D-N y hashes de commit;
  - filosofía genérica;
  - la clave `triggers:`, que el guardrail declara metadato muerto.

  En los reportes sobran las copias: el implement-report.md de STORY-219 repite en 29 filas la descripción de cada tarea de tasks.md.
- **Orden sugerido:**
  1. La guía.
  2. `story-design` y `story-analyze`, porque las historias siguientes de esta misma épica leen sus salidas.
  3. `story-implement-tasks`, que es la vía de implementación de estas historias (no /story-implement).
  4. `story-code-review` y sus revisores.
  5. `story-verify`.
  6. `story-delivery`.
  7. `story-implement`, el más grande, al final y con los patrones ya probados.
- **SMOKE-2:** antes de compactar `story-design` y `story-analyze`, guardar como referencia el planning de una historia hecho con los skills originales.
- **Instalaciones locales:** `.claude/skills/` y `.github/skills/` son copias ignoradas por git. Para que la propia épica aproveche cada skill compactado, hay que reinstalarlas al cerrarlo.
- **Hallazgos colaterales (fuera de alcance):**
  - otros 18 SKILL.md conservan `triggers:`;
  - la descripción de `epic-validate`, con 509 caracteres, supera el presupuesto de 500;
  - `memory-system` (557 líneas) y `epic-generate-stories` (501) superan las 500 líneas;
  - `epic-validate` (58 KB) y `epic-analyze` (45 KB) son los SKILL.md de épica con más bytes;
  - el alias `story-improve` debía retirarse en 5.0.0 y sigue presente en 7.0.0.
