---
type: code-review-report
story: STORY-210
title: "Code Review Report: Corrección de épicas agrupadas"
verdict: NEEDS-CHANGES
date: 2026-12-06
max-severity: MEDIUM
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-210

## Veredicto

**Veredicto:** `NEEDS-CHANGES` — 2 hallazgo(s) bloqueante(s) (severidad máxima: MEDIUM).

Bloquean un defecto MEDIUM de calidad de código, reproducido por el Tech-Lead-Reviewer: los encabezados de feature repetidos se corrigen mal porque el mapa `renamed` se indexa por literal. También bloquea el criterio propio del DoD CODE-REVIEW «Sin tareas pendientes en `tasks.md`», porque T023 sigue en `- [ ]`. Hay además un hallazgo PREEXISTENTE en líneas que la historia no tocó, que no cuenta para el veredicto.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-210 — Corrección de épicas agrupadas |
| Severidad máxima detectada | MEDIUM |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | 🟣 1 hallazgo(s) PREEXISTENTE (base: origin/main@05976b9): skills/epic-improve/scripts/epic-improve.js:852 (Tech-Lead-Reviewer, LOW) — no cuentan para max-severity ni para fix-directives.md |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-12-06 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| MEDIUM | skills/epic-improve/scripts/epic-improve.js:372 | **[bloqueante]** El mapa `renamed` (declarado en la línea 419 y escrito en la 615) se indexa por el literal del encabezado, no por la línea. Si el literal se repite, que es justo el caso que `línea <n>` debe desambiguar, un segundo defecto con ese literal se redirige al encabezado que el primero ya corrigió. Reproducido con `planCorrections`. Fallo: sección con `### Compras - Pedidos - Cancelar` en las líneas 17 y 19, D-1 y D-2 `formato-feature` → D-1 corrige la línea 17, D-2 queda en «Ya resuelto» («ya tiene la forma») y la línea 19 sigue mal formada. Con respuestas del PO (`D-1=A-B-C`, `D-2=X-Y-Z` sobre dos `### Cancelar:`), el plan muestra `C-02 ### A-B-C: → ### X-Y-Z:`: pisa la corrección de D-1, deja la línea 19 sin cambios y `apply` termina en `VERIFY_FAILED` | Indexar las correcciones por índice de línea (p. ej. `Map<idx, heading>`, o seguir el literal solo si `línea <n>` coincide con la línea renombrada) y añadir una prueba con dos `formato-feature` del mismo literal |
| LOW | skills/epic-improve/scripts/epic-improve.js:384 | `línea <n>` se compara con el índice de `lines` después de que correcciones anteriores del mismo plan (`campo-faltante`, `seccion-faltante`) hayan insertado líneas. Con un literal repetido y un desplazamiento, un caso que se podía desambiguar pasa a ser decisión del PO | Resolver `línea <n>` contra las líneas originales de `epicText` (o llevar la cuenta del desplazamiento) antes de aplicar las inserciones |
| LOW | skills/epic-improve/scripts/epic-improve.js:355 | `canonicalFeatureHeading` acepta saltos de línea internos y un `###` inicial en la respuesta del PO (`D-1=A-B-C\nX`, `D-1=### A-B-C`). En el primer caso la relectura lo detecta y restaura el archivo; en el segundo se escribe `### ### A-B-C:` | Rechazar con exit 2 los valores con caracteres de control o con `#` al principio |
| 🟣 PREEXISTENTE (LOW) | skills/epic-improve/scripts/epic-improve.js:852 | La historia no tocó esta línea. `(afterFm.substatus \|\| null) === undefined` nunca es verdadero, así que la relectura no comprueba `substatus`, aunque `SKILL.md` y la cabecera dicen que sí | Comparar `(afterFm.substatus \|\| null) !== (beforeFm.substatus \|\| null)` como se hace con `status` |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | changes/STORY-210-correccion-de-epicas-agrupadas/story.md:49-56 | AC-3 (`/epic-refine`, sin script) y el diálogo del orquestador de AC-1 «Pero» y AC-2 solo tienen como evidencia los evals LLM TC-030 y TC-031 (`skills/epic-refine/evals/evals.json`) y TC-009…TC-012 (`skills/epic-improve/evals/evals.json`). Cubren cada Dado/Cuando/Entonces con agujas concretas, pero aún no se han ejecutado (T023 pendiente, a criterio humano). El motor está en verde (28/28 en `test/epic-improve.test.js`) | Ejecutar antes de ACCEPTANCE `npm run test:eval -- epic-improve` (TC-009…TC-012) y `npm run test:eval -- epic-refine` (TC-030, TC-031 y TC-001 como regresión de la épica plana) |
| LOW | test/epic-improve.test.js:286-287 | AC-1 exige que el resto de la sección de historias quede «byte a byte igual», pero la prueba compara la sección dividida con `/\r?\n/`, así que no detectaría un cambio de final de línea. La aguja de TC-009 lo compensa en parte | Si se quiere una aserción literal, comparar `epicAfter` con `epicBefore` sin la línea eliminada (y su `\n`), o comparar la sección sin dividir |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-improve/SKILL.md:100-105 | La sintaxis de `--feature-heading <D-n>=<D>-<C>-<F>` no indica que el valor va entre comillas, y las respuestas del PO suelen llevar espacios. Sin comillas, el shell parte el argumento y el motor sale con exit 2 | Mostrar el flag entre comillas en los Pasos 2 y 4 (`--feature-heading "D-1=Compras-Gestionar pedidos-Cancelar pedido"`) |
| LOW | skills/epic-improve/scripts/epic-improve.js:553-616 | Si el mismo encabezado tiene `formato-feature` y `feature-sin-historias`, el motor pregunta igualmente al PO el dominio y la capacidad de un encabezado que el mismo plan elimina; con la respuesta, primero lo modifica (C-01) y luego lo borra (C-02). El resultado es correcto, pero la pregunta sobra | Omitir la decisión `pide` cuando un `feature-sin-historias` del mismo plan elimina ese encabezado, o anotar el caso en §10 del catálogo |
| LOW | skills/epic-improve/SKILL.md:155-157 | El código `NO_OP` que introdujo CR-003 no aparece en el Paso 5 ni en «Manejo de errores» | Añadir una fila de `NO_OP` («No hay correcciones aplicables — no se modifica ningún archivo») |
| LOW | skills/epic-improve/SKILL.md:144 | Para `pide: ['encabezado']`, la pregunta del SKILL no coincide con la del motor, y `poDecisions` no trae el literal como campo: el orquestador tiene que sacarlo de `pregunta` | Usar la misma `pregunta` del motor o añadir el literal como campo opcional del JSON |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-code-security-checklist.md, docs/guardrails/gr-ai-security-checklist.md (40 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | skills/epic-improve/scripts/epic-improve.js:896 | gr-code-security-checklist.md (semántica: validar entradas externas por forma) | `--feature-heading` acepta saltos de línea y caracteres de control en el valor: `D-1=A-B\n## Inyectada-C` se acepta y `plan` mostraría un encabezado `## ` inyectado en `epicAfter`. En `apply` el efecto no persiste, porque `verifyEpic` (línea 871) restaura desde `.bak` | Rechazar en `parseArgs`/`canonicalFeatureHeading` los valores con `\r`, `\n` u otros caracteres de control (exit 2) y añadir un caso a la prueba |

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (18 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

1. Aplicar `fix-directives.md` (ronda 1) con `/story-implement STORY-210` o con `/story-implement-tasks STORY-210`.
2. Volver a ejecutar `/story-code-review STORY-210`.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ❌ | MEDIUM | Cubierto por Tech-Lead-Reviewer: skills/epic-improve/scripts/epic-improve.js:372 |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Product-Owner-Reviewer sin hallazgos bloqueantes |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Integration-Reviewer sin hallazgos bloqueantes |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ❌ | MEDIUM | tasks.md:64 (T023, validación manual de evals LLM) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 3/5 criterios ✓
