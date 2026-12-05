---
type: wiki
slug: product-index
title: "Producto"
status: IN-PROGRESS
substatus: TODO
parent: null
created: 2026-09-22
updated: 2026-11-28
---

# Producto (`product/`)

**Propósito:** contexto del negocio — responde *¿por qué existe el producto?* Es la capa de vida
más larga (años) y su audiencia son el Product Owner y negocio.

**Convención de nombres:** cuatro documentos fijos, `vision.md`, `stakeholders.md`,
`objectives.md` y `roadmap.md`; cualquier otro documento de contexto en kebab-case (`<tema>.md`).

**Regla:** aquí se describe el *por qué* y el *para quién*; el comportamiento que el producto debe
cumplir siempre va en `requirements/`. `roadmap.md` es el plan de épicas, mientras
`changes/` (raíz del repo) contiene las épicas materializadas y las historias del incremento que se construye ahora.

**En este repositorio:** el discovery y la planificación del MVP (`roadmap.md`, `stakeholders.md`, `story-map.md`
y la redirección `PROJ-01-agile-sddf.md`) están archivados en `discovery/` como registro histórico.
`/memory-system scaffold`, y `/memory-system` sin argumentos (`ensure`), vuelven a crear `roadmap.md` y
`stakeholders.md` como semillas vacías en esta capa; para regenerar solo el índice usa `/memory-system index`.

Volver al mapa: [[index]].
