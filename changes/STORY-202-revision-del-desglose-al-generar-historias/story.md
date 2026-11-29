---
alwaysApply: false
type: story
id: STORY-202
kind: feat
slug: STORY-202-revision-del-desglose-al-generar-historias
title: "Revisión del desglose al generar historias"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-204-aviso-de-sobre-desglose-en-epic-analyze
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Revisión del desglose al generar historias

## Narrativa
**Como** Solo Builder que genera las historias de una épica  
**Quiero** que `/epic-generate-stories` y `/epic-generate-all-stories` revisen las historias planificadas antes de asignarles ID, me propongan fusionar las que cambian los mismos archivos, las micro-historias y la documentación que se valida en conjunto, me avisen si la épica mezcla objetivos y generen con `kind: docs` las historias que solo cambian documentación  
**Para** corregir el desglose cuando todavía no hay ningún `story.md` que reagrupar

## Contexto y valor *(si aplica)*
Hoy `/epic-generate-stories` genera una historia por línea y «no realiza evaluación INVEST ni splitting» (`skills/epic-generate-stories/SKILL.md:69`). En EPIC-029, `/epic-generate-stories` y `/story-split` produjeron 14 historias que hubo que reagrupar a mano en 8, cancelando 6, y aun así cuatro de ellas cambiaron los mismos dos `SKILL.md`. Cada historia medida en `changes/archive/` suma entre 967 y 1.268 líneas de artefactos, sin importar su tamaño (ADR-0024). Antes de asignar IDs, fusionar dos líneas solo cambia `epic.md`; después, obliga a cancelar, renombrar y reevaluar historias.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Fusión confirmada de líneas que cambian el mismo skill
```gherkin
Dado una épica con tres historias planificadas (F1), dos de ellas con cambios de complejidad local en el mismo "skills/<skill>/SKILL.md"
Cuando el usuario ejecuta "/epic-generate-stories" sobre la épica y confirma la fusión que le propone según C-1 de ADR-0024
Entonces "epic.md" queda con dos líneas F2, una de ellas la fusión de las dos líneas que cambian ese "SKILL.md"
  Y se genera un "story.md" por línea F2, cada uno con su línea "Archivos de cambio"
```

### AC-2 - Escenario alternativo / error – Fusión propuesta sin confirmar en /epic-generate-all-stories
```gherkin
Escenario: Fusión propuesta sin confirmar, según el criterio que la motiva
  Dado una épica con tres historias planificadas (F1), dos de ellas <motivo>
  Cuando el usuario ejecuta "/epic-generate-all-stories" y no confirma la fusión propuesta para esa épica
  Entonces "epic.md" queda con tres líneas F2 cuyo nombre y descripción son byte a byte los de las líneas F1
    Y se genera un "story.md" por línea F2
    Pero el resumen lista la fusión propuesta con el criterio <criterio> de ADR-0024
Ejemplos:
  | motivo                                                                                                                        | criterio |
  | con cambios de complejidad local en el mismo "skills/<skill>/SKILL.md"                                                        | C-1      |
  | comparten un archivo de cambio y los cambios de una son solo mecánicos                                                        | C-3      |
  | cambian guías distintas de "docs/guides/", dos cada una y con cambios locales, que verifica el mismo grep de un criterio de salida | C-4      |
```

### AC-3 - Escenario alternativo – Revisión sin fusiones: objetivos mezclados y tipo docs
```gherkin
Dado una épica con dos historias planificadas (F1) que no cumplen C-1, C-3 ni C-4 de ADR-0024
  Y no comparten archivos de cambio, criterios de salida ni smoke tests
  Y una de ellas solo cambia Markdown de "docs/guides/" y la otra cambia "skills/<skill>/SKILL.md"
Cuando el usuario ejecuta "/epic-generate-stories" sobre la épica
Entonces ninguna línea se fusiona y se genera un "story.md" por línea F2
  Y el resumen avisa que la épica mezcla objetivos (C-5) y sugiere separarla
  Y el "story.md" de la primera tiene "kind: docs" y el de la segunda, "kind: feat"
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** la revisión MUST ejecutarse antes de asignar IDs y considerar solo las líneas F1; las líneas F2 y F3 y sus `story.md` no se fusionan ni cambian de `kind` → cubierta por [AC-1, AC-2]
- **Regla-2:** el skill MUST proponer las fusiones que piden C-1 (superficie de cambio), C-3 (micro-historia) y C-4 (documentación que se valida en conjunto) de ADR-0024, y avisar de C-5 (objetivos mezclados) sin fusionar ni bloquear la generación → cubierta por [AC-1, AC-2, AC-3]
- **Regla-3:** una fusión MUST escribirse en `epic.md` solo con confirmación humana; sin ella, las líneas F1 conservan byte a byte su nombre y su descripción, y la propuesta va al resumen → cubierta por [AC-1, AC-2]
- **Regla-4:** cada `story.md` generado MUST declarar la línea `Archivos de cambio` cuando infiere al menos un archivo, con la superficie que el skill infiere de la línea y de las notas de la épica, y MUST llevar `kind: docs` solo si toda esa superficie cae dentro del límite de `docs` de ADR-0024 → cubierta por [AC-1, AC-3]
- **Regla-5:** `/epic-generate-all-stories` MUST aplicar la misma revisión a cada épica que procesa → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos de la revisión del desglose se escriben en `skills/epic-generate-stories/evals/evals.json` y `skills/epic-generate-all-stories/evals/evals.json` antes de cambiar sus `SKILL.md` (principio 11 de la constitución); `npm run test:eval` de esos skills se ejecuta a mano (principio 14).

- **CNF-2 — Escritura acotada:** fuera de las líneas que se fusionan y de la asignación F1 → F2, `epic.md` queda byte a byte igual y solo cambia `updated:` del frontmatter, como hoy.

- **CNF-3 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Fusionar o reclasificar historias ya creadas (F2 o F3): tras asignar IDs, la reagrupación sigue siendo manual, como en EPIC-029.
- Cambiar `/epic-creation` y `/epic-from-project-plan`: la revisión ocurre en `/epic-generate-stories`.
- La conciliación del tamaño en `/story-evaluation`, `/story-split` y `/story-specify`: STORY-203.
- El aviso de sobre-desglose de `/epic-analyze` sobre las historias ya generadas: STORY-204.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** generada por `/epic-generate-stories` el 2026-11-28 desde `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, historia «Revisión del desglose al generar historias».
- Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`.
- **Dependencia:** STORY-207, que admite `docs` en la enumeración de `kind` de la plantilla de historia y de NFR-009 y añade a la plantilla la línea `Archivos de cambio`.
- **Supuesto:** la línea `Archivos de cambio` de los `story.md` generados la pide ADR-0024 («Unidad de costo»), aunque el criterio de salida no la nombre; es la superficie que leen el umbral de tamaño (STORY-203) y DES-01 (STORY-204).
- **Punto de partida:** `epic-generate-all-stories` aplica los Pasos 1b, 2 y 2b de `epic-generate-stories` por referencia (`skills/epic-generate-all-stories/SKILL.md:68`); la línea de `kind` de los dos skills la cambia esta historia (épica, «Orden y coordinación»).
- **Rúbrica FINVEST:** se especifica con la rúbrica actual; si obtiene `SPLIT` antes de que se entregue STORY-203, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `skills/epic-generate-stories/SKILL.md`, `skills/epic-generate-stories/evals/evals.json`, `skills/epic-generate-all-stories/SKILL.md`, `skills/epic-generate-all-stories/evals/evals.json`, `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md`, `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md`
