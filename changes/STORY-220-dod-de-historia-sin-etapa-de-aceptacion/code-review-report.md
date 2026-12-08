---
type: code-review-report
story: STORY-220
title: "Code Review Report: DoD de historia sin etapa de aceptación"
verdict: APPROVED
date: 2026-12-08
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-220

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro revisores aprobaron: retiro quirúrgico de la etapa `acceptance` consistente con `design.md` (seis etapas sin `acceptance` en `DOD_STAGES`, configuraciones, plantillas, fixtures y pruebas), ACs principales verificados con tests automatizados y NFR-1 comprobado, y 49 reglas de seguridad evaluadas sin HIGH ni MEDIUM. 4 hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-220 — DoD de historia sin etapa de aceptación |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | 🟣 4 hallazgo(s) PREEXISTENTE (base: origin/main@c4e10ee): changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/story.md:41 (Product-Owner-Reviewer, LOW), changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/story.md:49 (Product-Owner-Reviewer, LOW), .gitignore:1-62 (Security-Reviewer, LOW), skills/memory-system/scripts/dod-story.js:269 (Security-Reviewer, LOW) — no cuentan para max-severity ni para fix-directives.md |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-12-08 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | docs/index.md:475 | La entrada del índice que esta historia añadió al regenerar `docs/index.md` (T017) renderiza el valor de `title:` del template archivado con su comentario YAML inline incluido: `— "<primer # heading del documento>"   # escritor: story-creation · epic-generate-stories · epic-generate-all-stories`. El generador del índice no retira los comentarios de los valores de frontmatter; esta misma historia ya aplicó el tratamiento inverso a la línea `slug:` de ese template (retiró el comentario que rompía el detector `PLACEHOLDER_SLUG`), pero el comentario de `title:` queda visible en el índice. Sin impacto funcional: el enlace y la marca `⚠️ slug placeholder` funcionan | Retirar el comentario inline de la línea `title:` del template archivado (igual tratamiento que el aplicado a `slug:` en esta historia) o, como causa raíz, que el generador del índice de `memory-system` recorte comentarios inline de los valores de frontmatter al extraer el título; y regenerar `docs/index.md` |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| 🟣 PREEXISTENTE (LOW) | changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/story.md:41 | AC-2/AC-4 (escenario alternativo y cierre del contrato de salida): ningún test automatizado ni eval existente ejecuta el escenario específico «criterio del PO en dod-story-deliver.md + /story-delivery con respuesta n → entrega bloqueada y story.md no cambia». Lo cubre el mecanismo general «DoD incumplido con `enforcement: error` → el skill se detiene» (skills/story-delivery/evals/evals.json TC-011/TC-014/TC-016, evals LLM manuales), la clasificación del criterio en la fila 4 de la tabla 4a → `confirmación` y «n → ❌, no cancelación» (skills/story-delivery/SKILL.md:318, skills/story-delivery/SKILL.md:334-338), la traza D-05 (implement-report.md:60-91) y la SMOKE-3 de EPIC-033 prevista en VERIFY (story.md:83-84, aún no ejecutada). El comportamiento esperado no queda comprometido, pero un cambio futuro en la tabla 4a o el Paso 5 de story-delivery dejaría el bloqueo sin ejecución automática: `node --test` seguiría pasando igual. | Agregar un caso LLM en skills/story-delivery/evals/evals.json con el criterio literal del PO, respuesta n, verificación de bloqueo y de que story.md no cambia; en su defecto, registrar la SMOKE-3 de EPIC-033 en `/story-verify` antes de `epic-ship` como evidencia de cierre |
| 🟣 PREEXISTENTE (LOW) | changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/story.md:49 | AC-3/Regla-1: el estado esperado se verifica observable en el filesystem — el criterio literal aparece en docs/guardrails/README.md:140-142 y skills/story-delivery/README.md:103-105, y docs/guardrails/dod-story-deliver.md no contiene la nota como línea `- [ ]` ni comentada (grep sin coincidencias) — pero ningún test de `node --test` fija este contrato (verificado solo por greps manuales T015/T018/T020 del implement-report); volver a escribir la nota como línea de checklist dentro de dod-story-deliver.md regresaría silenciosamente, porque `story-delivery` leería toda línea `- [ ]` como criterio | Agregar un test de contrato de documentación (literal presente en ambos README y ausente en dod-story-deliver.md) o incluirlo en la SMOKE de EPIC-033 |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | changes/STORY-220-dod-de-historia-sin-etapa-de-aceptacion/design.md:89 | `design.md` declara que «cinco» aparece en `skills/sddf-constitution/SKILL.md` líneas 43, 55, 280 y 284, pero las ocurrencias reales están en las líneas 43, 55, 279 y 283 (dos referencias con un desplazamiento de una línea); las cuatro ocurrencias exigidas y la tabla del Paso 3 con exactamente cinco filas están presentes, sin impacto funcional | Opcional: alinear las referencias de línea de `design.md` o dejarlas como registro del estado esperado |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-code-security-checklist.md, docs/guardrails/gr-ai-security-checklist.md (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| 🟣 PREEXISTENTE (LOW) | .gitignore:1-62 | sec-gitignore-coverage (gr-code-security-checklist.md:35, peso error) | `__pycache__/` figura en la estructura mínima esperada (gr-code-security-checklist.md:78) pero no aparece en `.gitignore`, que sí cubre `.env`, `.claude`, `.agents`, `.temp` y `node_modules`. El repo contiene código Python (`.graphify-tmp/*.py`, `skills/story-verify/examples/no-tests-project/src/auth.py`), así que la brecha es real aunque no la introduzca esta historia. Fallo: ejecutar cualquier script Python del repo genera `__pycache__/` en el árbol → `git add -A` lo versiona porque no está ignorado, exponiendo bytecode local en el histórico de git | Añadir `__pycache__/` a `.gitignore` |
| 🟣 PREEXISTENTE (LOW) | skills/memory-system/scripts/dod-story.js:269 | gr-code-security-checklist.md:61 (regla semántica: "Script output and error messages diagnose the problem without echoing a token, a full environment, or an absolute host path") | La línea de salida de `migrate` interpola `displayRoot`, que es `toPosix(args.root)` sin normalizar (memory-system.js:1059); cuando el usuario invoca `--root` con ruta absoluta, la ruta absoluta del host se imprime en stdout (y en cualquier log o reporte que capture la salida). El resto del código usa `displayPath` (memory-system.js:178-180, "Ruta corta para mensajes: relativa al cwd") precisamente para evitarlo. Fallo: `memory-system migrate --root /home/usuario/proyecto --from dod-monolithic` → stdout emite `── memory-system migrate ── from: dod-monolithic · root: /home/usuario/proyecto` → la ruta absoluta del host queda filtrada en la salida capturada | Emitir `displayPath(specsBase)` (relativa al cwd) en lugar de `toPosix(args.root)` en el encabezado de la salida de `migrateDod` |

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (22 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

La revisión quedó aprobada: `story.md` → `CODE-REVIEW/DONE`. Próximo gate: ejecuta `/story-verify STORY-220` para la verificación final.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer (sin hallazgos bloqueantes) |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer (sin hallazgos bloqueantes) |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer (sin hallazgos bloqueantes) |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | `tasks.md` sin líneas de tarea pendientes (`- [ ]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` (STORY-220) y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
