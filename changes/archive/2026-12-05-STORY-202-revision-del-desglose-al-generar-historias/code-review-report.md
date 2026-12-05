---
type: code-review-report
story: STORY-202
title: "Code Review Report: Revisión del desglose al generar historias"
verdict: APPROVED
date: 2026-11-29
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-202

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro revisores entregaron un informe válido con `status: approved` y solo hallazgos LOW, que no bloquean. El hueco del Paso 4e para las líneas F2/F3 lo señalan Tech-Lead-Reviewer (`:154`) e Integration-Reviewer (`:310`) desde líneas distintas, así que no se fusionaron (Paso 4a.4).

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-202 — Revisión del desglose al generar historias |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | ✓ clasificación aplicada (base: origin/main@e565d93) — sin hallazgos PREEXISTENTE |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-11-29 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/SKILL.md:154 | El Paso 2a se salta si no hay líneas F1 y solo revisa las F1. Sin embargo, el Paso 4e (`:310`, `:315`) toma `kind` y la línea `Archivos de cambio` de «la superficie inferida de la línea (Paso 2a)». Para una línea F2/F3 cuyo `story.md` todavía no existe (por ejemplo, en una épica de `/epic-from-project-plan`, que escribe F2), el texto no deja claro que la superficie se infiera igual. D-3 de `design.md` lo pide («el `story.md` nuevo de cualquier línea»), y también Regla-4 («cada `story.md` generado»). Ningún eval cubre el caso | En el Paso 4e, indicar que la superficie se calcula con la regla del Paso 2a para toda línea cuyo `story.md` se genera, aunque el Paso 2a se haya saltado. Opcionalmente, añadir un caso con una F2 sin `story.md` |
| LOW | skills/epic-generate-stories/SKILL.md:161 | La regla de ruta literal no dice qué hacer con el sufijo de línea `:NNN`, que las épicas de este repositorio usan a menudo entre backticks (`skills/story-split/SKILL.md:90` y otras diez citas en las Notas de EPIC-031). Leída al pie de la letra, escribe `…/SKILL.md:90` en `Archivos de cambio`, aunque ADR-0024 exige rutas literales. Además, esa ruta no coincide con el `skills/story-split/SKILL.md` que aporta `/story-split`, así que C-1 no se propone | Añadir al punto 2: «se descarta el sufijo `:<línea>` o `:<inicio>-<fin>` de la ruta» |
| LOW | skills/epic-generate-all-stories/SKILL.md:231 | La paráfrasis de `kind` del lote dice «`docs` si toda cae dentro del límite de `docs`», sin la condición «no está vacía» del Paso 4e. Leída sola, una superficie vacía cumple «toda» sin ningún archivo y daría `kind: docs`. TC-012 solo cubre el caso en el skill individual | Añadir «no vacía» a la paráfrasis. El grep de CS-1 sigue devolviendo una sola línea |
| LOW | skills/epic-generate-stories/SKILL.md:183 | La línea fusionada concatena todos los nombres, y el Paso 4a (`:244-251`) los convierte en slug sin límite de longitud. Con 3 o 4 líneas como las de EPIC-029, la ruta absoluta de `changes/STORY-NNN-<slug>/finvest-evaluation-report.md` se acerca a los 260 caracteres de Windows. `design.md` acepta el riesgo porque el usuario confirma la fusión, pero ninguna regla determinista lo acota | Considerar un tope determinista del slug (por ejemplo, truncar a 80 caracteres sin cortar palabras) o indicar en la propuesta que el usuario puede editar el nombre antes de confirmar |
| LOW | skills/epic-generate-stories/SKILL.md:65 | La restricción atribuye la fusión al «Paso 2a», que no escribe nada: la escritura la hace el Paso 2b. También afirma que los sub-ítems indentados quedan byte a byte iguales, aunque el Paso 2b (`:215-216`) mueve los sub-ítems de las líneas que se quitan bajo la línea fusionada | Alinear la redacción: «fusionar las líneas F1 confirmadas en el Paso 2a (se escriben en el Paso 2b)» y «sub-ítems byte a byte, reubicados bajo la línea fusionada si su línea se fusiona» |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/evals/evals.json:259-268 | TC-010 (AC-3) comprueba `kind: docs` y `kind: feat` como subcadenas sueltas, sin atarlas a su historia: si la guía sale con `kind: feat` y la regla de `/story-split` con `kind: docs`, el caso pasa igual. Además, el `Entonces` «sugiere separarla» no tiene aserción (la forma fija del Paso 5 es `Sugerencia: separarla en una épica por grupo`) | Atar cada `kind` a su `story.md`, p. ej. `"id: STORY-051\nkind: docs"` y `"id: STORY-052\nkind: feat"`, y añadir `Sugerencia: separarla` a `contains` |
| LOW | skills/epic-generate-all-stories/evals/evals.json:178-190 | TC-007 (AC-2 · C-3) comprueba el criterio con la subcadena suelta `C-3`, que también aparece en la fila «C-3 sin hermana» del resumen. Ni TC-007 ni TC-008 comprueban el paso «se genera un `story.md` por línea F2» (no tienen `Historias generadas`; TC-008 solo lo deduce de `kind: docs`). TC-006 sí cubre ese paso para la primera fila de `Ejemplos` | Usar `Fusión 1 · C-3 ·` en lugar de `C-3` y añadir `Historias generadas` a TC-007 y TC-008 |
| LOW | skills/epic-generate-stories/evals/evals.json:240-244 | TC-009 (AC-1) excluye `**STORY-052** — Corte por datos` y `STORY-053`, pero no una línea F1 sobrante `- Corte por datos:`. Si la fusión deja la segunda línea sin quitar, el caso pasa aunque el Paso 2b pida que «las demás líneas de la propuesta se quitan» | Añadir a `not_contains` la línea F1 sobrante (`- Corte por datos:`) |
| LOW | changes/STORY-202-revision-del-desglose-al-generar-historias/story.md:71 | Regla-5 («a cada épica que procesa»): TC-006, TC-007 y TC-008 del lote tienen una sola épica cada uno. Ninguno comprueba la pregunta con la épica (`¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)`) ni el bloque por épica (`### Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>`), que fija el Paso 5 del lote | Añadir el bloque por épica a `contains` de un caso del lote o, si se quiere cubrir «cada épica», un caso con dos épicas |
| LOW | skills/epic-generate-stories/SKILL.md:310 | Regla-1 («los `story.md` de las líneas F2 no cambian de `kind`»): la regla «al sobrescribir un `story.md` existente se conserva su `kind`» no tiene caso, porque TC-011 responde `n` a sobrescribir STORY-040 | Valorar un caso que sobrescriba una F2 con `kind: fix` y compruebe que se conserva. No bloquea |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/SKILL.md:310 | El Paso 4e deriva `kind` y la línea `Archivos de cambio` de «la superficie inferida de la línea (Paso 2a)». Pero el Paso 2a se salta si no hay líneas F1 (`:154`) y solo revisa las F1. D-3 fija que la regla también vale en el 4e para el `story.md` nuevo de cualquier línea. La anotación «regla común con el Paso 4e» (`:158`) ayuda, pero no cierra el caso de una épica con solo líneas F2 cuyo `story.md` falta o se sobrescribe: el agente podría no inferir la superficie y dejar `kind: feat` sin la línea | En el 4e, decir que la regla de superficie del Paso 2a se aplica a toda línea cuyo `story.md` se genera, también a las F2/F3 y aunque el Paso 2a se haya saltado |
| LOW | skills/epic-generate-stories/SKILL.md:404 | La fila «Template sin notas» es una séptima forma fija del resumen. D-10 enumera seis y T008 pide «las seis formas fijas». La decisión solo figura en `implement-report.md:116`, no como CR en `design.md`, que hoy tiene CR-001 a CR-003. Sin impacto funcional: F-5 ya pedía el aviso y el lote la reutiliza por referencia | Registrar la fila como CR-004 en `design.md`, dentro de D-10 |
| LOW | skills/epic-generate-stories/SKILL.md:399 | Una propuesta que une líneas por más de un criterio, por ejemplo C-1 y C-4 en el mismo grupo conectado, no tiene fijado cómo se separan los criterios en `<criterios>`, y `·` ya separa los campos de la línea (`:188` y `:399`). La laguna viene de D-6 y D-10, no de la implementación, y ningún eval la cubre | Fijar el separador de criterios en D-10 y en el Paso 5, por ejemplo `, ` |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-ai-security-checklist.md, docs/guardrails/gr-code-security-checklist.md, .claude/skills/security-audit/assets/security-checklist.md (38 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | skills/epic-generate-stories/SKILL.md:161 | docs/guardrails/gr-code-security-checklist.md:60 | La regla de «Ruta literal» acepta toda ruta entre backticks «relativa a `REPO_ROOT`» que contiene un directorio. No excluye un segmento `..`, un prefijo `./`, una ruta absoluta ni una letra de unidad. Esa ruta, copiada de `epic.md` (contenido no confiable), entra en la línea `Archivos de cambio` del `story.md` y en la derivación de `kind` de la línea 310. Esa derivación compara por prefijo con `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/`. Así, `../otro-repo/x.md` o `./skills/x/SKILL.md` podrían declararse como superficie y recibir `kind: docs`, que activa la vía ligera sin TDD. La salida de la vía ligera de ADR-0024 lo mitiga en IMPLEMENT, y el skill no lee ni escribe esas rutas: no hay exposición demostrable. | Excluir de forma explícita en el punto 2 las rutas con un segmento `..`, con prefijo `./` o `/`, o con letra de unidad, o normalizarlas antes de comparar con el límite de `docs`, y registrar las descartadas en el resumen. |

---

### Nota de Tamaño de Cambio

ℹ️ Nota informativa: tamaño de cambio aceptable (7 archivos modificados) — sin acción requerida.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecutar `/story-verify STORY-202`. Los LOW son mejoras opcionales y no bloquean. Los casos nuevos TC-009…TC-012 y TC-006…TC-008 solo se validaron con `--dry-run`: la ejecución real de `npm run test:eval` queda a criterio humano.

---

## Cumplimiento DoD — Fase CODE-REVIEW

`docs/guardrails/dod-story-code-review.md` (`enforcement: error`)

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: informe válido, sin hallazgos que cuenten por encima de LOW |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: informe válido, sin hallazgos que cuenten por encima de LOW |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: informe válido, sin hallazgos que cuenten por encima de LOW |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | `tasks.md` sin líneas `- [ ]` (23/23 `[x]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | `type`, `id`, `slug`, `title`, `status`, `substatus`, `parent`, `created` y `updated` presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
