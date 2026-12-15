---
type: epic-analyze
id: EPIC-034
slug: EPIC-034-compactar-skills-criticos-y-reportes-analyze-report
title: "Epic analyze: Compactar los skills críticos del pipeline y sus reportes"
epic: EPIC-034
verdict: APPROVED
errors: 0
warnings: 0
created: 2026-12-14
updated: 2026-12-14
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
---
<!-- Referencias -->
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# Análisis de épica: Compactar los skills críticos del pipeline y sus reportes

## Veredicto

**Veredicto:** `APPROVED` — sin hallazgos ERROR y 0 WARNING (umbral: 3)
Informativo: este análisis no cambia el estado de la épica.

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-034 (`changes/EPIC-034-compactar-skills-criticos-y-reportes/epic.md`) |
| Hallazgos ERROR | 0 |
| Hallazgos WARNING | 0 |
| Contrato de salida | Contrato de salida: 10/10 cubiertos |
| Madurez de historias hijas | Madurez de historias hijas: 9/9 listas |
| Fecha | 2026-12-14 |
| Template de épica | `docs/templates/epic-template.md` |
| Template de reporte | `.codex/skills/epic-analyze/assets/epic-analyze-report-template.md` |

## Índice de historias

| ID | Línea(s) en epic.md | En índice | story.md | parent | Estado |
|---|---|---|---|---|---|
| STORY-223 | 41 | sí | `changes/STORY-223-guia-de-redaccion-lean-de-skills-y-reportes/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-224 | 43 | sí | `changes/STORY-224-story-design-compacto-y-design-md-acotado/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-225 | 44 | sí | `changes/STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-226 | 46 | sí | `changes/STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-227 | 47 | sí | `changes/STORY-227-story-implement-compacto/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-228 | 49 | sí | `changes/STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-229 | 50 | sí | `changes/STORY-229-revisores-de-story-code-review-compactos/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-230 | 51 | sí | `changes/STORY-230-story-verify-compacto-y-verify-report-ejecutivo/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |
| STORY-231 | 52 | sí | `changes/STORY-231-story-delivery-compacto/story.md` | `EPIC-034-compactar-skills-criticos-y-reportes` | ✓ |

## Cobertura del contrato de salida

| Elemento | Texto o nombre | Línea en epic.md | Cubierto por | Evidencia | Estado |
|---|---|---|---|---|---|
| CS-1 | `` `docs/guides/best-practices-for-skills.md` tiene una sección de redacción lean para SKILL.md, agentes locales y reportes. Cubre las anclas que se conservan y cómo inventariarlas, lo que se elimina, cómo se reescribe, las reglas de reporte ejecutivo y la medición con `wc -c` y `wc -l`. `gr-skill-creation-checklist.md` tiene una regla semántica que remite a ella. `` | 56 | STORY-223 | STORY-223 · mención · `story.md:94` `- **Criterios de la épica:** CS-1.` | ✓ |
| CS-2 | `` Cada uno de los siete SKILL.md ocupa al menos un 30 % menos de bytes que en la línea base de Notas (`wc -c`), y la tabla final queda registrada en Notas. `story-design`, `story-delivery` y `story-verify` quedan por debajo de 500 líneas. `` | 57 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-230, STORY-231 | STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:98` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| CS-3 | `` Los cinco agentes locales (`story-code-review/agents/*.agent.md` y `story-verify/agents/qa-engineer.agent.md`) ocupan en conjunto al menos un 30 % menos de bytes. Las secciones que los tests exigen idénticas entre los cuatro revisores siguen idénticas. `` | 58 | STORY-229, STORY-230 | STORY-229 · mención · `story.md:28` `` En la línea base de la épica, los cuatro revisores suman 40 960 bytes: `integration-reviewer` 10 235, `product-owner-reviewer` 9 736, `security-reviewer` 12 136 y `tech-lead-reviewer` 8 853. Los cuatro se cargan en cada revisión. Las pruebas de `test/` exigen que las secciones `## Guía de revisión (REVIEW.md)` y `## Evidencia de hallazgos bloqueantes` sean idénticas en los cuatro y que cada uno nombre `$REVIEW_PATH`. CS-3 mide los cinco agentes locales en conjunto (31 962 bytes o menos): con un 30 % menos aquí y en `qa-engineer.agent.md` (STORY-230), se cumple. ``<br>STORY-230 · mención · `story.md:80` `- **Dependencia:** STORY-223 (guía de redacción lean). Con STORY-229 cumple CS-3: los cinco agentes locales quedan en 31 962 bytes o menos.` | ✓ |
| CS-4 | `` Ninguno de los siete SKILL.md tiene la clave `triggers:`, y ninguna de sus descripciones supera 350 caracteres. Las de `story-delivery` y `story-code-review` conservan sus frases de invocación. `` | 59 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-230, STORY-231 | STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:98` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| CS-5 | `` Las plantillas y reglas de `design.md`, `analyze.md`, `implement-report.md` (de sus dos escritores), `code-review-report.md` y `verify-report.md` cumplen esto: `` | 60 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-230 | STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:98` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| CS-6 | `Sin pérdida de funcionalidad:` | 66 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-229, STORY-230, STORY-231 | STORY-223 · AC-3 · `story.md:56` `Y npm run verify:repository pasa` (parcial)<br>STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:98` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-229 · mención · `story.md:77` `- **Criterios de la épica:** CS-3, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| CS-7 | `` Cada skill compactado pasa una corrida manual de sus evals con `--only` sobre los casos que elige el humano. Incluye al menos un camino feliz y un caso de error, y queda registrada en el verify-report.md de su historia. `` | 71 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-229, STORY-230, STORY-231 | STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:98` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-229 · mención · `story.md:77` `- **Criterios de la épica:** CS-3, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| SMOKE-1 | `Tests, gates y evals intactos` | 75 | STORY-224, STORY-225, STORY-226, STORY-227, STORY-228, STORY-229, STORY-230, STORY-231 | STORY-223 · AC-3 · `story.md:56` `Y npm run verify:repository pasa` (parcial)<br>STORY-224 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-225 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.`<br>STORY-226 · mención · `story.md:89` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.`<br>STORY-227 · mención · `story.md:96` `- **Orden:** última historia de la épica. Tras ella se pueden ejecutar SMOKE-1 y SMOKE-3 con los siete skills compactados.`<br>STORY-228 · mención · `story.md:91` `- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-229 · mención · `story.md:77` `- **Criterios de la épica:** CS-3, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |
| SMOKE-2 | `Planning más corto con el mismo análisis` | 84 | STORY-224, STORY-225 | STORY-224 · mención · `story.md:68` `` - **CNF-2 — Planning más corto:** sobre la historia de referencia de SMOKE-2, el `design.md` que genera el skill compactado ocupa al menos un 30 % menos de bytes que el de referencia. ``<br>STORY-225 · mención · `story.md:68` `` - **CNF-2 — Mismo análisis, más corto:** sobre la historia de referencia de SMOKE-2, el `analyze.md` que genera el skill compactado ocupa al menos un 30 % menos de bytes que el de referencia y no reporta más ERROR que él. `` | ✓ |
| SMOKE-3 | `Historia de punta a punta con reportes ejecutivos` | 93 | STORY-227, STORY-228, STORY-229, STORY-230, STORY-231 | STORY-226 · AC-2 · `story.md:47` `Entonces implement-report.md no supera el presupuesto de líneas declarado` (parcial)<br>STORY-227 · mención · `story.md:83` `` - **CNF-2 — Reporte más corto:** el `implement-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (11 047 bytes), como pide SMOKE-3. ``<br>STORY-228 · mención · `story.md:77` `` - **CNF-2 — Reporte más corto:** el `code-review-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (9 437 bytes), como pide SMOKE-3. ``<br>STORY-229 · mención · `story.md:77` `- **Criterios de la épica:** CS-3, CS-6, CS-7 · SMOKE-1, SMOKE-3.`<br>STORY-230 · mención · `story.md:69` `` - **CNF-2 — Reporte más corto:** el `verify-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (5 597 bytes), como pide SMOKE-3. ``<br>STORY-231 · mención · `story.md:82` `- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.` | ✓ |

## Hallazgos

Sin hallazgos.

## Notas del análisis

- `changes/archive/2026-05-30-STORY-084-skill-verify/story.md`: historia no evaluable (sin `parent`).
- `changes/archive/2026-05-30-STORY-085-integrar-config-sddf-init/story.md`: historia no evaluable (sin `parent`).
- `changes/archive/2026-11-28-STORY-201-template-historia-narrativa-contexto-reglas/story.md`: historia no evaluable (sin `parent`).
