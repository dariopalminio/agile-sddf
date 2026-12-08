---
type: epic-analyze
id: EPIC-032
slug: EPIC-032-agrupar-historias-por-feature-analyze-report
title: "Epic analyze: Agrupar las historias de la épica por feature"
epic: EPIC-032
verdict: APPROVED
errors: 0
warnings: 6
created: 2026-12-08
updated: 2026-12-08
related:
  - EPIC-032-agrupar-historias-por-feature
---
<!-- Referencias -->
[[EPIC-032-agrupar-historias-por-feature]]

# Análisis de épica: Agrupar las historias de la épica por feature

## Veredicto
**Veredicto:** `APPROVED` — 6 hallazgos WARNING aceptados.
Informativo: este análisis no cambia el estado de la épica.

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-032 (`changes/EPIC-032-agrupar-historias-por-feature/epic.md`) |
| Hallazgos ERROR | 0 |
| Hallazgos WARNING | 6 |
| Contrato de salida | Contrato de salida: 11/11 cubiertos |
| Madurez de historias hijas | Madurez de historias hijas: 9/9 listas |
| Fecha | 2026-12-08 |
| Template de épica | `docs/templates/epic-template.md` |
| Template de reporte | `skills/epic-analyze/assets/epic-analyze-report-template.md` (seed) |

## Índice de historias

| ID | Línea(s) en epic.md | En índice | story.md | parent | Estado |
|---|---|---|---|---|---|
| STORY-208 | 30 | sí | `changes/STORY-208-agrupar-historias-de-epica-por-feature/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-209 | 31 | sí | `changes/STORY-209-epica-agrupada-por-feature-desde-su-creacion/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-210 | 32 | sí | `changes/STORY-210-correccion-de-epicas-agrupadas/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-211 | 33 | sí | `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-212 | 34 | sí | `changes/STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-213 | 35 | sí | `changes/STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-214 | 36 | sí | `changes/STORY-214-avisar-historia-fuera-de-alcance-epica/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-215 | 37 | sí | `changes/STORY-215-heredar-fuera-de-alcance-epica/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |
| STORY-216 | 38 | sí | `changes/STORY-216-story-code-review-secuential/story.md` | `EPIC-032-agrupar-historias-por-feature` | ✓ |

## Cobertura del contrato de salida

| Elemento | Texto o nombre | Línea en epic.md | Cubierto por | Evidencia | Estado |
|---|---|---|---|---|---|
| CS-1 | `` La plantilla de épica (`docs/templates/epic-template.md` y el seed `skills/epic-creation/assets/epic-template.md`) titula la sección de clave `historias` «Features/Historias» y agrupa sus historias de ejemplo bajo encabezados `### <Dominio>-<Capacidad>-<Feature>:`; la estructura de `epic.md` de `domain-epic-lifecycle` describe esos encabezados junto a los formatos F1/F2/F3. `` | 42 | STORY-208 | STORY-208 › AC-1 · story.md:34 `Entonces la sección de clave "historias" se titula "Features/Historias"` | ✓ |
| CS-2 | `` `/epic-format-validation` reporta como defecto, con su número de línea, un encabezado de feature sin tres partes no vacías separadas por `-` y una feature sin historias, y no reporta defectos en una sección de historias plana, sin encabezados de feature. `` | 43 | STORY-208 | STORY-208 › mención · story.md:88 `- Cubre **CS-2** de la épica EPIC-032.` | ✓ |
| CS-3 | `` `/epic-creation` escribe cada historia planificada (F1) bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature, y la épica que crea obtiene `APPROVED` de `/epic-format-validation`. `` | 44 | STORY-209 | STORY-209 › AC-1 · story.md:36 `Entonces la sección "Features/Historias" de su "epic.md" tiene los encabezados "### Compras-Gestionar pedidos-Cancelar pedido:" y "### Compras-Gestionar pedidos-Consultar pedido:", en ese orden y cada uno una sola vez` | ✓ |
| CS-4 | `` `/epic-improve` propone la corrección de los dos defectos de CS-2 y solo la aplica con confirmación; `/epic-refine` inserta una historia huérfana de una épica agrupada fuera de los encabezados de feature o bajo el que confirme el PO, nunca por posición tras la última línea de la sección. `` | 45 | STORY-210 | STORY-210 › mención · story.md:71 `- Cubre **CS-4** de la épica EPIC-032.` | ✓ |
| CS-5 | `` `/epic-generate-stories` y `/epic-generate-all-stories` no proponen fusionar líneas F1 de features distintas, y al asignar IDs (F1 → F2) los encabezados de feature quedan byte a byte iguales. `` | 46 | STORY-211 | STORY-211 › mención · story.md:72 `- Cubre **CS-5** de la épica EPIC-032.` | ✓ |
| CS-6 | `` `/epic-analyze`, `/epic-track-progress`, `/epic-validate`, `/story-implement` y `/story-implement-tasks` leen las mismas historias en una sección agrupada que en esa misma sección plana. `` | 47 | STORY-208 | STORY-208 › mención · story.md:89 `- Cubre **CS-6** de la épica EPIC-032.` | ✓ |
| CS-8 | `` `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describen la jerarquía dominio → capacidad → feature → historia del glosario, que la feature no es un work item y que las historias de una épica implementan features; `git grep -n "Capacidad del sistema" -- docs README.md` no devuelve ninguna línea. `` | 48 | STORY-212 | STORY-212 › mención · story.md:65 `- Cubre **CS-8** de la épica EPIC-032.` | ✓ |
| CS-9 | `` La plantilla de épica (central y seed) declara `## Fuera de alcance` como sección opcional con la clave `fuera-de-alcance`, inmediatamente después de la sección de clave `alcance`; `/epic-creation` ofrece completarla salvo con `--quick`, y una épica sin esa sección sigue obteniendo `APPROVED` de `/epic-format-validation`. `` | 49 | STORY-213 | STORY-213 › mención · story.md:67 `- Cubre **CS-9** de la épica EPIC-032.` | ✓ |
| SMOKE-1 | `Crear una épica agrupada y generar sus historias` | 53 | STORY-211 | STORY-211 › AC-1 · story.md:35 `Entonces cada historia pasa a formato F2 bajo el mismo encabezado de feature` | ✓ |
| SMOKE-2 | `Corregir una feature vacía` | 61 | STORY-210 | STORY-210 › AC-1 · story.md:36 `Y "/epic-format-validation" emite el veredicto APPROVED sobre la épica` | ✓ |
| SMOKE-3 | `Una épica plana sigue aprobando` | 69 | STORY-208 | STORY-208 › mención · story.md:90 `- Cubre **SMOKE-3** de la épica EPIC-032.` | ✓ |

## Hallazgos

### H-001 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-creation/SKILL.md`
- **Evidencia:** `changes/STORY-209-epica-agrupada-por-feature-desde-su-creacion/story.md:73` · `changes/STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica/story.md:66`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

### H-002 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-creation/evals/evals.json`
- **Evidencia:** `changes/STORY-209-epica-agrupada-por-feature-desde-su-creacion/story.md:73` · `changes/STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica/story.md:66`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

### H-003 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-generate-all-stories/SKILL.md`
- **Evidencia:** `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md:71` · `changes/STORY-215-heredar-fuera-de-alcance-epica/story.md:73`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

### H-004 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-generate-all-stories/evals/evals.json`
- **Evidencia:** `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md:71` · `changes/STORY-215-heredar-fuera-de-alcance-epica/story.md:73`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

### H-005 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-generate-stories/SKILL.md`
- **Evidencia:** `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md:71` · `changes/STORY-215-heredar-fuera-de-alcance-epica/story.md:73`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

### H-006 [WARNING] — DES-01: Archivo de cambio compartido

- **Elemento:** `skills/epic-generate-stories/evals/evals.json`
- **Evidencia:** `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md:71` · `changes/STORY-215-heredar-fuera-de-alcance-epica/story.md:73`
- **Acción sugerida:** Reagrupar las historias antes de planificar (C-1 de ADR-0024)

## Notas del análisis

Aprobado con warnings.
