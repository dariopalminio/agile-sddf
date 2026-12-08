---
type: epic
id: EPIC-032
slug: EPIC-032-agrupar-historias-por-feature
title: "Agrupar las historias de la épica por feature"
status: COMPLETED
substatus: DONE
parent: null
created: 2026-12-05
updated: 2026-12-08
completed: 2026-12-08
version: 6.2.0
related: []
---

# Épica: Agrupar las historias de la épica por feature

## Objetivo

Mejorar épicas logrando que el índice de historias de cada épica muestre qué features entrega, identificadas por su dominio y su capacidad, y qué historias implementan cada una, y que el pipeline de épicas escriba, valide y corrija ese agrupamiento; además de incluir la sección opcional «Fuera de alcance» para dejar explícito qué no aborda la épica.

## Alcance

- Plantilla y contrato: la sección de clave `historias` de la plantilla de épica pasa a «Features/Historias», con encabezados `### <Dominio>-<Capacidad>-<Feature>:` que agrupan las líneas F1/F2/F3; `domain-epic-lifecycle` describe esos encabezados y `/epic-format-validation` valida su forma y que ninguna feature quede vacía. La lista plana sigue siendo válida.
- Escritura y corrección: `/epic-creation` escribe las historias agrupadas por feature; `/epic-improve` corrige los defectos nuevos; `/epic-refine` no inserta historias huérfanas bajo una feature ajena; `/epic-generate-stories` y `/epic-generate-all-stories` solo proponen fusionar historias de una misma feature.
- Documentación del dominio: `domain-story-vs-feature`, `domain-work-item-hierarchy` y el `README.md` de la raíz adoptan la jerarquía dominio → capacidad → feature → historia del glosario.
- Fuera de alcance de la épica: la plantilla de épica declara la sección opcional «Fuera de alcance» (clave `fuera-de-alcance`) tras el alcance, y `/epic-creation` ofrece completarla (mejora-024, segunda parte).
- Requisitos y `evals.json` de los skills que cambian.

## Features/Historias

- [x] **STORY-208** — Agrupar las historias de la épica por feature: Como Product Owner que desglosa una épica en historias, quiero agrupar las historias de la épica bajo la feature que implementan, identificada por su dominio y su capacidad, para saber qué features entrega la épica y qué historias implementan cada una sin abrir cada `story.md`
- [x] **STORY-209** — Épica agrupada por feature desde su creación: Como Product Owner que crea una épica con `/epic-creation`, quiero que me pregunte el dominio, la capacidad y la feature de las historias y escriba cada historia planificada bajo el encabezado de su feature, para no tener que agrupar a mano el índice después de crear la épica
- [x] **STORY-210** — Corrección de épicas agrupadas: Como Product Owner que corrige una épica agrupada por feature, quiero que `/epic-improve` me proponga la corrección de un encabezado de feature mal formado o de una feature sin historias y que `/epic-refine` no inserte una historia huérfana bajo una feature que no le corresponde, para llevar la épica a APPROVED sin reordenar el índice a mano
- [x] **STORY-211** — Fusión de historias dentro de una misma feature: Como Product Owner que genera las historias de una épica agrupada, quiero que `/epic-generate-stories` y `/epic-generate-all-stories` solo me propongan fusionar historias planificadas de una misma feature y conserven los encabezados de feature al asignar IDs, para que ninguna feature quede vacía ni una historia acabe bajo una feature que no implementa
- [x] **STORY-212** — Modelo dominio-capacidad-feature en la documentación del dominio: Como Product Owner que lee la documentación del dominio, quiero que `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describan la jerarquía dominio → capacidad → feature → historia del glosario, para no encontrar la feature definida como «Capacidad del sistema» en un documento y como un comportamiento dentro de una capacidad en el glosario
- [x] **STORY-213** — Sección opcional «Fuera de alcance» en la épica: Como Product Owner que define una épica, quiero contar en la plantilla de épica con una sección opcional «Fuera de alcance» y que `/epic-creation` me ofrezca completarla, para dejar explícito qué no abordará la épica sin mezclarlo con las decisiones y acuerdos de las Notas
- [x] **STORY-214** El skill story-analyze debe analizar la sección "fuera de alcance" de la épica.  
- [x] **STORY-215** El skill epic-generate-stories debe tener en cuenta la sección "fuera de alcance" de la épica para generar "fuera de alcance" en historias correspondientes. 
- [x] **STORY-216** — Lanzamiento secuencial de revisores con `story-code-review --sequential`: Como desarrollador que ejecuta `story-code-review` con un LLM local o en un runtime con ventana de contexto limitada, quiero poder lanzar los cuatro revisores uno tras otro mediante el flag `--sequential`, para evitar errores de tamaño de contexto y lanzamientos duplicados sin alterar los informes, el árbitro ni el veredicto del gate del DoD.

## Criterios de salida

- [ ] **CS-1** — La plantilla de épica (`docs/templates/epic-template.md` y el seed `skills/epic-creation/assets/epic-template.md`) titula la sección de clave `historias` «Features/Historias» y agrupa sus historias de ejemplo bajo encabezados `### <Dominio>-<Capacidad>-<Feature>:`; la estructura de `epic.md` de `domain-epic-lifecycle` describe esos encabezados junto a los formatos F1/F2/F3.
- [ ] **CS-2** — `/epic-format-validation` reporta como defecto, con su número de línea, un encabezado de feature sin tres partes no vacías separadas por `-` y una feature sin historias, y no reporta defectos en una sección de historias plana, sin encabezados de feature.
- [ ] **CS-3** — `/epic-creation` escribe cada historia planificada (F1) bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature, y la épica que crea obtiene `APPROVED` de `/epic-format-validation`.
- [ ] **CS-4** — `/epic-improve` propone la corrección de los dos defectos de CS-2 y solo la aplica con confirmación; `/epic-refine` inserta una historia huérfana de una épica agrupada fuera de los encabezados de feature o bajo el que confirme el PO, nunca por posición tras la última línea de la sección.
- [ ] **CS-5** — `/epic-generate-stories` y `/epic-generate-all-stories` no proponen fusionar líneas F1 de features distintas, y al asignar IDs (F1 → F2) los encabezados de feature quedan byte a byte iguales.
- [ ] **CS-6** — `/epic-analyze`, `/epic-track-progress`, `/epic-validate`, `/story-implement` y `/story-implement-tasks` leen las mismas historias en una sección agrupada que en esa misma sección plana.
- [ ] **CS-8** — `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describen la jerarquía dominio → capacidad → feature → historia del glosario, que la feature no es un work item y que las historias de una épica implementan features; `git grep -n "Capacidad del sistema" -- docs README.md` no devuelve ninguna línea.
- [ ] **CS-9** — La plantilla de épica (central y seed) declara `## Fuera de alcance` como sección opcional con la clave `fuera-de-alcance`, inmediatamente después de la sección de clave `alcance`; `/epic-creation` ofrece completarla salvo con `--quick`, y una épica sin esa sección sigue obteniendo `APPROVED` de `/epic-format-validation`.

## Smoke tests

### SMOKE-1 — Crear una épica agrupada y generar sus historias
```gherkin
Escenario: Crear una épica agrupada y generar sus historias
  Dado el PO crea con /epic-creation una épica con las features "Compras-Gestionar pedidos-Cancelar pedido" y "Compras-Gestionar pedidos-Consultar pedido" y tres historias planificadas
  Cuando ejecuta /epic-format-validation y después /epic-generate-stories sobre la épica
  Entonces epic-format-validation-report.md tiene verdict APPROVED y cada historia queda en F2 bajo el encabezado de su feature
```

### SMOKE-2 — Corregir una feature vacía
```gherkin
Escenario: Corregir una feature vacía
  Dado una épica agrupada con una feature sin historias y su epic-format-validation-report.md con verdict NEEDS-REFINEMENT
  Cuando el PO ejecuta /epic-improve sobre la épica y confirma el plan
  Entonces /epic-format-validation emite verdict APPROVED sobre la épica corregida
```

### SMOKE-3 — Una épica plana sigue aprobando
```gherkin
Escenario: Una épica plana sigue aprobando
  Dado una épica existente con la sección de historias en lista plana, sin encabezados de feature
  Cuando el PO ejecuta /epic-format-validation y /epic-analyze sobre la épica
  Entonces epic-format-validation-report.md tiene verdict APPROVED y epic-analyze-report.md no tiene hallazgos INT-01 a INT-04 ni INT-06
```

## Notas

- Origen: mejora-024 (plantilla de épica con features). Los términos dominio, capacidad y feature son los del glosario del dominio (`docs/domains/glossary.md`).
- Organización conceptual: **domain → capability → feature → story**.
- STORY-208 ya existía (creada con `/story-creation` el 2026-12-05) y se incorpora como F2; las demás historias están planificadas (F1) y las genera `/epic-generate-stories`.
- Fuera de alcance: `/epic-from-project-plan` y el roadmap siguen escribiendo la lista plana, que sigue siendo válida; no se migran las épicas existentes, activas o archivadas.
- Esta épica usa la lista plana porque la plantilla agrupada es su propio entregable.
- Decisión (2026-12-05, CR-002 de STORY-208): el título «Features/Historias» es compatible con la decisión 3 de ADR-0005, porque las líneas siguen siendo historias L1 y las features son encabezados con el significado del glosario; no se redacta ADR nuevo.
- La historia de documentación del dominio (STORY-212) cambia solo Markdown dentro del límite de `docs` (ADR-0024) y no depende de STORY-208: describe el modelo del glosario, ya vigente, y no el índice agrupado de `epic.md`, que documenta `domain-epic-lifecycle` (CS-1). Puede entregarse en cualquier orden sin describir algo que no existe (C-2).
- Decisión (2026-12-08): se aceptan los avisos DES-01 de `/epic-analyze` por archivos de cambio compartidos (STORY-209 y STORY-213 en `skills/epic-creation/`; STORY-211 y STORY-215 en `skills/epic-generate-stories/` y `skills/epic-generate-all-stories/`): las cuatro historias ya se entregaron por separado y no se reagrupan.
