---
type: analyze
id: STORY-212
slug: STORY-212-analyze-report
title: "Analyze: Modelo dominio-capacidad-feature en la documentación del dominio"
story: STORY-212
design: STORY-212
tasks: STORY-212
verdict: APPROVED
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio
---

<!-- Referencias -->
[[STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio]]

# Reporte de Coherencia: Modelo dominio-capacidad-feature en la documentación del dominio

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 2/2 criterios cubiertos |
| Cobertura de ACs en testcases.md | ℹ️ | No aplica — kind: docs (ADR-0024) |
| Alineación tareas → diseño | ✓ | 15/15 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 18/18 elementos con tarea |
| Comando de verificación por tarea | ✓ | 15/15 tareas con comando |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ✓ | Listada en F1 (`epic.md:33`); cubre el alcance «Documentación del dominio» y CS-8 (`epic.md:44`) |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Los tres documentos usan el modelo del glosario; las historias de una épica implementan features; `git grep -n "Capacidad del sistema" -- docs README.md` sin salida | ✓ | D-1 (definiciones literales), D-2 (diagrama), D-3 puntos 1, 2 y 4 (jerarquía), D-4 (enlaces), D-5 (README), D-6 (guardia de independencia), D-7 (codificación); F-1; contratos 1-5, 8, 9 y 11 |
| AC-2 | La tabla de niveles sigue con solo Epic (L2) y Story (L1); dominio, capacidad y feature sin ID, estado ni directorio en `changes/` | ✓ | D-3 puntos 2 y 3, con las tablas §3, §5 y §6 intactas; F-2; contratos 6 y 7 |

Reglas: Regla-1 → D-1, D-5; Regla-2 → D-2 y contrato 1; Regla-3 → D-3 y contrato 7.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Sección `## Dominio, capacidad y feature` con las tres definiciones literales | D-1 punto 1, contrato 2 | ✓ |
| T002 | Enlace al glosario, jerarquía y frase de no-work-item con enlace a la jerarquía | D-1 puntos 2-4, D-4 | ✓ |
| T003 | Diagrama: etiqueta de `FEAT`, nodos `DOM` y `CAP`, aristas; salto de línea final | D-2, D-7, contrato 3 | ✓ |
| T004 | §1 de la jerarquía: las historias implementan features | D-3 punto 1, contrato 4 | ✓ |
| T005 | §2 de la jerarquía: fila `Feature` | D-3 punto 2 | ✓ |
| T006 | §5 de la jerarquía: invariante 7 | D-3 punto 3, contrato 6 | ✓ |
| T007 | §11 de la jerarquía: dos enlaces relativos | D-3 punto 4, D-4 | ✓ |
| T008 | README: columna «Objetivo» de la fila «Épica (L2)» | D-5, contrato 5 | ✓ |
| T009 | README: oración con enlace al glosario | D-5 | ✓ |
| T010 | Verificación de AC-1 / Regla-2 | Contrato 1 | ✓ |
| T011 | Verificación de AC-2 / Regla-3 (tablas sin cambios) | Contrato 7 | ✓ |
| T012 | Sin wikilinks a archivos sin `slug:` | D-4, contrato 8 | ✓ |
| T013 | Independencia de STORY-208 | D-6, contrato 9 | ✓ |
| T014 | UTF-8 sin BOM ni U+FEFF y salto de línea final | D-7, contrato 10 | ✓ |
| T015 | Gate del repositorio | Contrato 11 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Documento «Story vs Feature» | Componentes afectados; D-1, D-2 | T001, T002, T003 | ✓ |
| Jerarquía de work items | Componentes afectados; D-3 | T004, T005, T006, T007 | ✓ |
| Tabla de niveles del README | Componentes afectados; D-5 | T008, T009 | ✓ |
| Glosario del dominio (solo lectura) | Componentes afectados | T001 (fuente literal) | ✓ |
| Interfaz: texto literal del glosario | Interfaces | T001 | ✓ |
| Interfaz: enlaces entre documentos del dominio | Interfaces; D-4 | T002, T004, T005, T007, T012 | ✓ |
| Interfaz: enlace del README | Interfaces | T009, T015 | ✓ |
| Contratos de verificación 1-11 | Contratos de verificación | T010, T001, T003, T004, T008, T006, T011, T012, T013, T014, T015 (en orden de contrato) | ✓ |

Las decisiones D-1 a D-7 y los flujos F-1 a F-4 quedan cubiertos por las tareas de las filas anteriores.

---

## Comando de Verificación por Tarea

| Tarea | Línea | Comando | Esperado | Estado |
|---|---|---|---|---|
| T001 | 27 | `grep -cE "un área funcional del producto, como compras\|una capacidad reconocible dentro de ese dominio, como gestionar pedidos\|un comportamiento dentro de una capacidad, como cancelar un pedido" docs/domains/domain-story-vs-feature.md` | 3 | ✓ |
| T002 | 28 | `grep -qF "](glossary.md)" docs/domains/domain-story-vs-feature.md && grep -qF "dominio → capacidad → feature → historia" docs/domains/domain-story-vs-feature.md && grep -qF "La feature no es un work item ni una capacidad" docs/domains/domain-story-vs-feature.md && grep -qF "](domain-work-item-hierarchy.md)" docs/domains/domain-story-vs-feature.md` | código 0 | ✓ |
| T003 | 29 | `grep -cE "DOM -->\|CAP -->\|Comportamiento dentro de una capacidad\)" docs/domains/domain-story-vs-feature.md` | 3 | ✓ |
| T004 | 33 | `grep -c "Las historias de una épica implementan features de la jerarquía dominio → capacidad → feature → historia" docs/domains/domain-work-item-hierarchy.md` | 1 | ✓ |
| T005 | 34 | `grep -c "^\| Feature \| Comportamiento dentro de una capacidad de un dominio (\[glosario\](glossary.md)); las historias la implementan. No es work item. \|$" docs/domains/domain-work-item-hierarchy.md` | 1 | ✓ |
| T006 | 35 | `grep -c "^7\. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en " docs/domains/domain-work-item-hierarchy.md` | 1 | ✓ |
| T007 | 36 | `grep -cE "^- \[(Glosario del dominio\]\(glossary\.md\|Story vs Feature\]\(domain-story-vs-feature\.md)\)$" docs/domains/domain-work-item-hierarchy.md` | 2 | ✓ |
| T008 | 40 | `grep -c "^\| Épica (L2) \| Agrupar una parte entregable del plan (historias que implementan features)\. \| " README.md` | 1 | ✓ |
| T009 | 41 | `grep -cF "Dominio, capacidad y feature, los términos del [glosario del dominio](docs/domains/glossary.md), describen lo que implementan las historias, pero no son work items." README.md` | 1 | ✓ |
| T010 | 45 | `git grep -n "Capacidad del sistema" -- docs README.md` | código 1 | ✓ |
| T011 | 46 | `git diff -U0 -- docs/domains/domain-work-item-hierarchy.md \| grep -cE "^[-+]\\| (Epic\|Story\|Estratégico\|L1\|L2) "` | 0 | ✓ |
| T012 | 47 | `git grep -nE "\[\[(glossary\|domain-story-vs-feature)\]\]" -- docs/domains` | código 1 | ✓ |
| T013 | 48 | `git grep -nE "<Dominio>-<Capacidad>-<Feature>\|Features/Historias" -- README.md docs/domains/domain-story-vs-feature.md docs/domains/domain-work-item-hierarchy.md` | código 1 | ✓ |
| T014 | 49 | `node -e "const fs=require('fs');const bad=['README.md','docs/domains/domain-story-vs-feature.md','docs/domains/domain-work-item-hierarchy.md'].filter(f=>{const s=fs.readFileSync(f,'utf8');return s.split('').some(c=>c.charCodeAt(0)===65279)\|\|!s.endsWith('\n')});console.log(bad.length?bad.join(','):'ok')"` | "ok" | ✓ |
| T015 | 50 | `npm run verify:repository` | código 0 | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md:33`, en formato F1, con la misma narrativa que `story.md` |
| Objetivo de la historia alineado con la épica | ✓ | Implementa el punto «Documentación del dominio» del Alcance (`epic.md:24`) y CS-8 (`epic.md:44`): jerarquía del glosario, feature que no es work item e historias que implementan features (D-1, D-3, D-5) |
| Restricciones de la épica respetadas | ✓ | Solo Markdown dentro del límite de `docs`. Sin dependencia de STORY-208 (`epic.md:78`): la guardia D-6 / T013 impide describir el índice agrupado de `epic.md` |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

1. Sin acciones bloqueantes. `finvest-evaluation-report.md` evalúa la versión anterior de la historia (I = 2 por la
   dependencia de STORY-208, ya eliminada; CR-001 de `design.md`). Volver a ejecutar `/story-evaluation STORY-212` si
   se quiere el score vigente.

---

## Cobertura de ACs en Testcases

ℹ️ No aplica — kind: docs (ADR-0024). `testcases.md` no existe en el directorio de la historia.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-212`: no aplica a la vía ligera |
| tasks.md | ✓ | `/story-implement-tasks STORY-212` |

kind: docs — la evidencia son los comandos de tasks.md (ADR-0024).

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 (principal) y AC-2 (alternativo) en bloques `gherkin` de `story.md` |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | AC-1 → D-1, D-2, D-3, D-5, D-6; AC-2 → D-3 |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | `// satisface:` en los Goals, en D-1 a D-7 y en los puntos 1-4 de D-3; columna «AC que satisface» en Componentes e Interfaces; `// AC-n` en F-1 y F-2; AC de origen en cada contrato |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; el cambio de alcance por la independencia está registrado en CR-001 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (15 tareas) |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | Una edición o una comprobación por tarea; AC-1 → T001-T005, T007-T010, T012-T015; AC-2 → T005, T006, T011 |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: `testcases.md` no existe (kind: docs, ADR-0024) |
