---
type: code-review-report
story: STORY-207
title: "Code Review Report: Tipo docs en la plantilla, el dominio y las guías"
verdict: APPROVED
date: 2026-11-29
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-207

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro informes son válidos y ninguno reporta hallazgos HIGH ni MEDIUM: los 15 hallazgos visibles son LOW, mejoras opcionales que no bloquean. 1 hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto. 1 hallazgo(s) reportado(s) por más de un revisor se fusionaron.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-207 — Tipo docs en la plantilla, el dominio y las guías |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ✓ analizado (17 casos — UT:0/CT:0/IT:5/API:0/E2E:5/EV:5; CON:2) |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | 🟣 1 hallazgo(s) PREEXISTENTE (base: origin/main@e565d93): skills/story-creation/SKILL.md:201 (Security-Reviewer, LOW) — no cuentan para max-severity ni para fix-directives.md |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-11-29 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | docs/domains/domain-story-lifecycle.md:133-134 | Las filas `PLAN` e `IMPLEMENT`, la viñeta Docs (`docs/guides/flight-leves-model.md:48`) y el párrafo «Límite de `docs`» de `skills/story-creation/SKILL.md:273` describen como vigente una vía ligera que todavía no implementa ningún skill del pipeline. `git grep "kind: docs"` no devuelve nada en `story-plan`, `story-tasking`, `story-analyze`, `story-implement-tasks`, `story-implement` ni `story-verify`, y STORY-205 y STORY-206 siguen en `PLAN/DONE`. Es el riesgo aceptado en el Supuesto de `story.md:99` y lo exige AC-1, así que no bloquea. Aun así, desde este cambio `/story-creation` ya propone `kind: docs` en la rama de la épica, y una historia `docs` creada aquí seguiría el recorrido completo (`testcases.md` y TDD), al revés de lo que dicen esos documentos | No crear historias `kind: docs` en la rama de la épica hasta entregar STORY-205 y STORY-206 (`/epic-validate` ya exige que todas las historias estén terminadas antes de liberar) |
| LOW | skills/story-creation/SKILL.md:270 | La fila 2 decide el límite por un prefijo literal (`skills/`, `docs/templates/`…) sobre rutas «relativas a `REPO_ROOT`» (l. 155). No dice cómo tratar una ruta citada con separador de Windows (`skills\story-split\SKILL.md`), con `./` o absoluta bajo `REPO_ROOT`. Un ejecutor que aplique la regla al pie de la letra no reconocería el prefijo y caería en la fila 3. En modo automático (`/story-specify`) esa propuesta se aplica sin confirmación humana. Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Security-Reviewer (security, LOW). | Añadir al Paso 3 que cada ruta se normaliza antes de aplicar la tabla: separador `/`, sin `./` y relativa a `REPO_ROOT` |
| LOW | skills/story-creation/SKILL.md:130 | La señal del Tipo B («contiene `/` o `\`, o termina en `.md`») no se tocó, pero el Paso 3 nuevo (l. 155) invita a que la necesidad cite rutas. Los inputs de TC-006…TC-008 son prosa con `/` y `.md`, y los de TC-007 y TC-008 terminan en `SKILL.md.` y `validation-contract-policy.md.`. Un ejecutor que aplique la señal al pie de la letra leería ese archivo como base de la historia en lugar de tratar el input como texto libre | Precisar en la señal del Tipo B que el input completo es una sola ruta, no prosa que cita rutas |
| LOW | skills/story-creation/SKILL.md:273 | El límite de `docs` (`*.md` fuera de los cuatro directorios) aparece dos veces: en la condición de la fila 2 (l. 270) y en el párrafo «Límite de `docs`» (l. 273). `design.md` (F-6) dice que un cambio del límite solo toca la fila 2 y la viñeta de «Tipos de Story», así que este párrafo es un tercer punto de cambio que el diseño no prevé | Dejar el límite solo en la fila 2 y que el párrafo remita a ella, o registrar el párrafo como punto de cambio en F-6 |
| LOW | skills/story-creation/SKILL.md:269 | «como hoy» en la fila 1 es una referencia temporal. En el `SKILL.md` instalado no se sabe a qué estado remite, y la regla se entiende completa sin ella | Quitar «, como hoy» |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/story-creation/evals/evals.json:130 | Las aserciones de los evals de AC-3/AC-4 son más débiles que sus casos. TC-006 solo comprueba una de las dos rutas de `Archivos de cambio` (E2E-003 pide las dos) y no comprueba la propuesta (`propuesto: docs`). TC-007 y TC-008 (líneas 151 y 171) comprueban `sale del límite de docs`, pero no el `<archivo>` que nombra el motivo («porque `<archivo>` sale del límite», AC-4) | Añadir a TC-006 la ruta `docs/guides/branching-strategy-sddf-git-flow.md`, y a TC-007/TC-008 la ruta de cada caso dentro del motivo |
| LOW | skills/story-creation/SKILL.md:158 | El `Dado` de AC-3 («una necesidad que solo cambia Markdown de `docs/guides/`», `story.md:54`) admite una necesidad que solo nombra el directorio. Según D-4, un directorio no identifica archivos, y esa necesidad recibe la propuesta `feat`. Los casos (E2E-003, TC-006) usan rutas literales, que es lo que pide Regla-4, así que la cobertura es correcta, pero el ejemplo del AC es ambiguo para la validación manual | En `/story-acceptance`, ejercitar AC-3 con una necesidad que cite rutas literales de `docs/guides/`, como E2E-003 |
| LOW | changes/STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias/story.md:81 | CNF-1 (evals antes que los `SKILL.md`) no se puede comprobar en el historial de git porque no hay commits: `implement-report.md:139` lo deja pendiente | Al commitear, poner primero los dos `evals.json` y el fixture, como recomienda `implement-report.md:165-166` |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | docs/templates/story-template.md:82 | El placeholder de `Archivos de cambio` va entre backticks (`` `<ruta/relativa/a/REPO_ROOT>` ``, `` `<otra/ruta>` ``). Así tiene la misma forma que una ruta literal en la regla de lectura de ADR-0024 («rutas entre backticks»). Hoy no hay ningún lector: el umbral de STORY-203 y DES-01 de STORY-204 aún no existen. Pero si un escritor que todavía no conoce la línea, como `epic-generate-stories` antes de STORY-202, la copiara tal cual, esos lectores contarían rutas falsas. La forma la fija D-2, así que no es una desviación de la implementación. | Que STORY-202, STORY-203 y STORY-204 ignoren las rutas `<…>` al leer la línea, o lo registren en su diseño |
| LOW | skills/header-aggregation/evals/evals.json:151 | La `description` de TC-006, igual que D-10, dice que al fixture «le faltan id, substatus, parent, created y updated». El fixture creado tampoco tiene `alwaysApply` (`skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md:1-7`), y su propio cuerpo sí lo nombra. Las expectativas `contains`/`not_contains` no dependen de esto. | Añadir `alwaysApply` a la lista de campos que faltan en la `description` de TC-006 (y, si se quiere, en D-10) |
| LOW | changes/STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias/design.md:401-402 | La autoevaluación dice que «`story-creation` solo lee la plantilla y ADR-0024». La implementación incorpora el límite de `docs` en el propio skill (`skills/story-creation/SKILL.md:273`) y no lee ADR-0024: `## Dependencias` solo lista la plantilla. Es la opción correcta, porque un proyecto instalado no tiene ADR-0024, pero el texto del diseño no la refleja. | Ajustar la frase de la autoevaluación: el skill incorpora el límite de ADR-0024 y solo lee la plantilla |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** [docs/guardrails/gr-ai-security-checklist.md, docs/guardrails/gr-code-security-checklist.md] (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | docs/domains/domain-story-lifecycle.md:133-134 | docs/guardrails/gr-ai-security-checklist.md:65 | Las filas `PLAN` e `IMPLEMENT` dicen que cada tarea `kind: docs` declara un comando de verificación y que IMPLEMENT lo ejecuta. Omiten la restricción de ADR-0024 (`docs/decisions/ADR-0024-desglose-por-costo-total-y-tipo-docs.md:173`): el comando no modifica archivos y se ejecuta desde `REPO_ROOT`. Un lector del dominio no ve el límite de lo que el agente puede ejecutar. | Añadir «de solo lectura, ejecutado desde `REPO_ROOT`» a la fila `PLAN`, o remitir a ADR-0024. Que STORY-205 y STORY-206 lo exijan en los skills que ejecutan esos comandos. |
| 🟣 PREEXISTENTE (LOW) | skills/story-creation/SKILL.md:201 | sec-no-personal-data | PREEXISTENTE (línea que la historia no tocó). El ejemplo Gherkin usa `ana@ejemplo.com`, que no es un dominio reservado (`example.com`, `.test`, `.invalid`). La regla `(warn)` lo marca en los archivos del alcance. | Usar `ana@example.com` en la historia que vuelva a tocar esa sección. |

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (17 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

**Cobertura en testcases.md (Product-Owner-Reviewer)**

| Severidad | AC / Escenario | Descripción | Recomendación |
|-----------|----------------|-------------|---------------|
| LOW | Test Cases Progress (changes/STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias/testcases.md:70-86) | Las 17 entradas siguen en `[ ]` (ninguna `[!]`), aunque `implement-report.md` ya ejecutó los contratos de E2E-001, E2E-002 e IT-001…IT-005. Las ejecuciones reales de EV-001…EV-005 (TC-006…TC-009 y TC-006 de `header-aggregation`), las únicas que prueban de forma observable AC-3 y AC-4, siguen pendientes por decisión humana (principio 14) | Marcar los casos ya verificados y ejecutar a mano `npm run test:eval -- story-creation --only TC-006,TC-007,TC-008,TC-009` y `npm run test:eval -- header-aggregation --only TC-006` antes de ACCEPTANCE |

**Trazabilidad de diseño en testcases.md (Integration-Reviewer)**

| Severidad | Test Case ID | Descripción | Recomendación |
|-----------|--------------|-------------|---------------|
| LOW | IT-003, IT-004, IT-005 (changes/STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias/testcases.md:46-48) | Estos tres casos IT no referencian ninguna decisión D-N: solo citan CNF y tareas (`CNF-3, T023`; `CNF-2, T022`; `AC-2, CNF-3, T021`). Se espera al menos una referencia de diseño en los casos IT. | Añadir la decisión relacionada: D-12 o el contrato 13 en IT-004, D-3 (riesgo de U+FEFF) en IT-005, y el contrato 12 en IT-003 |

---

## Siguiente acción

Historia lista para la fase VERIFY → ejecuta `/story-verify STORY-207`. Antes de ACCEPTANCE, ejecuta a mano los evals nuevos (principio 14): `npm run test:eval -- story-creation --only TC-006,TC-007,TC-008,TC-009` y `npm run test:eval -- header-aggregation --only TC-006`.

---

## Cumplimiento DoD — Fase CODE-REVIEW

`docs/guardrails/dod-story-code-review.md` (`enforcement: error`).

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: informe válido sin hallazgos bloqueantes |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: informe válido sin hallazgos bloqueantes |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: informe válido sin hallazgos bloqueantes |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | `tasks.md`: 0 líneas `- [ ]` (25/25 `[x]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | `type`, `id`, `slug`, `title`, `status`, `substatus`, `parent`, `created` y `updated` presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
