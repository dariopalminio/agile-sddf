---
alwaysApply: false
type: tasks
id: STORY-212
slug: STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio-tasks
title: "Tasks: Modelo dominio-capacidad-feature en la documentación del dominio"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-212
design: STORY-212
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio
---

<!-- Referencias -->
[[STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio]]

Historia `kind: docs` (ADR-0024): cada tarea termina con su comando de verificación, de solo lectura y ejecutado desde
`REPO_ROOT`. Los textos literales que se escriben son los de `design.md` (D-1 a D-5). Ninguna tarea toca un archivo
fuera de los tres de `Archivos de cambio`, y ninguna depende de STORY-208 (D-6).

## 1. «Story vs Feature» (`docs/domains/domain-story-vs-feature.md`)

- [x] T001 Insertar entre los párrafos introductorios y el bloque Mermaid la sección `## Dominio, capacidad y feature` con una lista de tres viñetas que copia literalmente el glosario: `**Dominio:** un área funcional del producto, como compras.`, `**Capacidad:** una capacidad reconocible dentro de ese dominio, como gestionar pedidos.` y `**Feature:** describe un comportamiento dentro de una capacidad, como cancelar un pedido.`, una por línea (D-1, punto 1) (AC-1, Regla-1). Verificación: `grep -cE "un área funcional del producto, como compras|una capacidad reconocible dentro de ese dominio, como gestionar pedidos|un comportamiento dentro de una capacidad, como cancelar un pedido" docs/domains/domain-story-vs-feature.md` → 3
- [x] T002 En la misma sección, tras la lista, añadir el enlace relativo `[glosario del dominio](glossary.md)` (nunca `[[glossary]]`, D-4), la jerarquía `dominio → capacidad → feature → historia` y la frase «La feature no es un work item ni una capacidad: la historia es la unidad de trabajo que la implementa.» con el enlace relativo `[jerarquía de work items](domain-work-item-hierarchy.md)` (D-1, puntos 2 a 4). Depende de T001 (AC-1, Regla-1, Regla-2). Verificación: `grep -qF "](glossary.md)" docs/domains/domain-story-vs-feature.md && grep -qF "dominio → capacidad → feature → historia" docs/domains/domain-story-vs-feature.md && grep -qF "La feature no es un work item ni una capacidad" docs/domains/domain-story-vs-feature.md && grep -qF "](domain-work-item-hierarchy.md)" docs/domains/domain-story-vs-feature.md` → código 0
- [x] T003 En el subgrafo `DocumentacionSpecViva` del diagrama, cambiar `FEAT["Feature<br/>(Capacidad del sistema)"]` por `FEAT["Feature<br/>(Comportamiento dentro de una capacidad)"]`. Declarar al comienzo del subgrafo, antes de `FEAT`, los nodos `DOM["Dominio<br/>(Área funcional del producto)"]` y `CAP["Capacidad<br/>(Capacidad reconocible dentro de un dominio)"]` con las aristas `DOM -->|"agrupa (1 a N)"| CAP` y `CAP -->|"agrupa (1 a N)"| FEAT`, sin tocar las demás aristas, y terminar el archivo con un salto de línea (D-2, D-7). Depende de T002 (AC-1, Regla-2). Verificación: `grep -cE "DOM -->|CAP -->|Comportamiento dentro de una capacidad\)" docs/domains/domain-story-vs-feature.md` → 3

## 2. Jerarquía de work items (`docs/domains/domain-work-item-hierarchy.md`)

- [x] T004 En §1 Visión General, añadir al final del párrafo la oración «Las historias de una épica implementan features de la jerarquía dominio → capacidad → feature → historia del [glosario](glossary.md); una misma feature puede evolucionar mediante varias historias.», sin tocar el blockquote del Bounded Context (D-3, punto 1) (AC-1). Verificación: `grep -c "Las historias de una épica implementan features de la jerarquía dominio → capacidad → feature → historia" docs/domains/domain-work-item-hierarchy.md` → 1
- [x] T005 En §2 Lenguaje Ubicuo, añadir al final de la tabla la fila literal `| Feature | Comportamiento dentro de una capacidad de un dominio ([glosario](glossary.md)); las historias la implementan. No es work item. |` (D-3, punto 2). Depende de T004 (AC-1, AC-2). Verificación: `grep -c "^| Feature | Comportamiento dentro de una capacidad de un dominio (\[glosario\](glossary.md)); las historias la implementan. No es work item. |$" docs/domains/domain-work-item-hierarchy.md` → 1
- [x] T006 En §5 Cardinalidad e Invariantes, añadir tras el invariante 6, en una sola línea, el invariante 7 de D-3 (punto 3): «7. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en `changes/`.», sin cambiar las tablas de §3, §5 y §6, el diagrama de §3 ni el árbol de §4. Depende de T005 (AC-2, Regla-3). Verificación: `grep -c "^7\. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en " docs/domains/domain-work-item-hierarchy.md` → 1
- [x] T007 En §11 Referencias Cruzadas, añadir dos viñetas con enlaces relativos, `- [Glosario del dominio](glossary.md)` y `- [Story vs Feature](domain-story-vs-feature.md)`, sin wikilinks porque esos archivos no tienen `slug:` (D-3 punto 4, D-4). Depende de T006 (AC-1). Verificación: `grep -cE "^- \[(Glosario del dominio\]\(glossary\.md|Story vs Feature\]\(domain-story-vs-feature\.md)\)$" docs/domains/domain-work-item-hierarchy.md` → 2

## 3. Tabla de niveles del `README.md`

- [x] T008 En la fila «Épica (L2)» de `README.md:207`, cambiar solo la columna «Objetivo», de `Agrupar una parte entregable del plan (conjunto de historias).` a `Agrupar una parte entregable del plan (historias que implementan features).`, sin tocar las otras tres columnas (D-5) (AC-1, Regla-1). Verificación: `grep -c "^| Épica (L2) | Agrupar una parte entregable del plan (historias que implementan features)\. | " README.md` → 1
- [x] T009 En el párrafo que sigue a la tabla (`README.md:210`), tras «…pero no tiene ciclo de work item.», añadir la oración «Dominio, capacidad y feature, los términos del [glosario del dominio](docs/domains/glossary.md), describen lo que implementan las historias, pero no son work items.», sin cambiar la frase que enlaza la jerarquía (D-5). Depende de T008 (AC-1, Regla-1). Verificación: `grep -cF "Dominio, capacidad y feature, los términos del [glosario del dominio](docs/domains/glossary.md), describen lo que implementan las historias, pero no son work items." README.md` → 1

## 4. Verificación de la historia

- [x] T010 [P] Comprobar que ningún documento activo llama «Capacidad del sistema» a la feature (contrato 1) (AC-1, Regla-2). Verificación: `git grep -n "Capacidad del sistema" -- docs README.md` → código 1
- [x] T011 [P] Comprobar que el diff de la jerarquía no añade, quita ni cambia filas de las tablas de niveles de work item, que siguen con solo Epic (L2) y Story (L1) (contrato 7) (AC-2, Regla-3). Verificación: `git diff -U0 -- docs/domains/domain-work-item-hierarchy.md | grep -cE "^[-+]\| (Epic|Story|Estratégico|L1|L2) "` → 0
- [x] T012 [P] Comprobar que ningún documento de `docs/domains/` enlaza con wikilink a los archivos sin `slug:` (D-4, contrato 8) (AC-1, AC-2). Verificación: `git grep -nE "\[\[(glossary|domain-story-vs-feature)\]\]" -- docs/domains` → código 1
- [x] T013 [P] Comprobar la independencia de STORY-208: ninguno de los tres archivos de cambio menciona los encabezados de feature de `epic.md` ni la sección «Features/Historias» (D-6, contrato 9) (AC-1). Verificación: `git grep -nE "<Dominio>-<Capacidad>-<Feature>|Features/Historias" -- README.md docs/domains/domain-story-vs-feature.md docs/domains/domain-work-item-hierarchy.md` → código 1
- [x] T014 [P] Comprobar que los tres archivos están en UTF-8 sin BOM ni U+FEFF y terminan en salto de línea (D-7, contrato 10) (AC-1). Verificación: `node -e "const fs=require('fs');const bad=['README.md','docs/domains/domain-story-vs-feature.md','docs/domains/domain-work-item-hierarchy.md'].filter(f=>{const s=fs.readFileSync(f,'utf8');return s.split('').some(c=>c.charCodeAt(0)===65279)||!s.endsWith('\n')});console.log(bad.length?bad.join(','):'ok')"` → "ok"
- [x] T015 [P] Ejecutar el gate del repositorio, que además valida con `enlaces activos` el enlace nuevo del `README.md` al glosario (contrato 11) (AC-1, AC-2). Verificación: `npm run verify:repository` → código 0
