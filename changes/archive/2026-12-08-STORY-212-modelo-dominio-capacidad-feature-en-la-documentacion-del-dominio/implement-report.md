---
type: implement-report
id: STORY-212
slug: STORY-212-implement-report
title: "Implement Report: Modelo dominio-capacidad-feature en la documentación del dominio"
story: STORY-212
created: 2026-12-05
updated: 2026-12-05
---

# Reporte de Implementación: Modelo dominio-capacidad-feature en la documentación del dominio

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-212 |
| Vía | ligera (`kind: docs`, ADR-0024), sin salida del límite |
| Total de tareas | 15 |
| Tareas completadas | 1 (T015) |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 14 (re-comprobadas en el paso 3.0: 14/14 ✓) |
| Fecha de implementación | 2026-12-05 (ejecución inicial y reanudación) |

**Estado:** ✅ Implementación completa. Reanudación: las 14 tareas previas superaron la re-comprobación y T015 obtuvo el resultado esperado.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Sección `## Dominio, capacidad y feature` con las tres definiciones del glosario | ✓ completado (ejecución anterior) | `docs/domains/domain-story-vs-feature.md` |
| T002 | Enlace al glosario, jerarquía `dominio → capacidad → feature → historia` y frase de no-work-item | ✓ completado (ejecución anterior) | `docs/domains/domain-story-vs-feature.md` |
| T003 | Diagrama: nodos `DOM` y `CAP`, sus aristas y nueva etiqueta de `FEAT`; salto de línea final | ✓ completado (ejecución anterior) | `docs/domains/domain-story-vs-feature.md` |
| T004 | §1 Visión General: las historias de una épica implementan features | ✓ completado (ejecución anterior) | `docs/domains/domain-work-item-hierarchy.md` |
| T005 | §2 Lenguaje Ubicuo: fila `Feature` | ✓ completado (ejecución anterior) | `docs/domains/domain-work-item-hierarchy.md` |
| T006 | §5: invariante 7 (dominio, capacidad y feature no son work items) | ✓ completado (ejecución anterior) | `docs/domains/domain-work-item-hierarchy.md` |
| T007 | §11: enlaces relativos al glosario y a «Story vs Feature» | ✓ completado (ejecución anterior) | `docs/domains/domain-work-item-hierarchy.md` |
| T008 | Fila «Épica (L2)» del README: «historias que implementan features» | ✓ completado (ejecución anterior) | `README.md` |
| T009 | Párrafo tras la tabla del README: oración con el enlace al glosario | ✓ completado (ejecución anterior) | `README.md` |
| T010 | Sin «Capacidad del sistema» en `docs/` ni `README.md` | ✓ completado (ejecución anterior) | — (solo verificación) |
| T011 | Tablas de niveles de la jerarquía sin cambios | ✓ completado (ejecución anterior) | — (solo verificación) |
| T012 | Sin wikilinks a archivos sin `slug:` | ✓ completado (ejecución anterior) | — (solo verificación) |
| T013 | Independencia de STORY-208 | ✓ completado (ejecución anterior) | — (solo verificación) |
| T014 | UTF-8 sin U+FEFF y salto de línea final | ✓ completado (ejecución anterior) | — (solo verificación) |
| T015 | Gate del repositorio | ✓ completado | — (solo verificación) |

---

## Verificación por tarea

| Tarea | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| T001 | `grep -cE "un área funcional del producto, como compras\|una capacidad reconocible dentro de ese dominio, como gestionar pedidos\|un comportamiento dentro de una capacidad, como cancelar un pedido" docs/domains/domain-story-vs-feature.md` | 3 | 3 | ✓ |
| T002 | `grep -qF "](glossary.md)" docs/domains/domain-story-vs-feature.md && grep -qF "dominio → capacidad → feature → historia" docs/domains/domain-story-vs-feature.md && grep -qF "La feature no es un work item ni una capacidad" docs/domains/domain-story-vs-feature.md && grep -qF "](domain-work-item-hierarchy.md)" docs/domains/domain-story-vs-feature.md` | código 0 | código 0 | ✓ |
| T003 | `grep -cE "DOM -->\|CAP -->\|Comportamiento dentro de una capacidad\)" docs/domains/domain-story-vs-feature.md` | 3 | 3 | ✓ |
| T004 | `grep -c "Las historias de una épica implementan features de la jerarquía dominio → capacidad → feature → historia" docs/domains/domain-work-item-hierarchy.md` | 1 | 1 | ✓ |
| T005 | `grep -c "^\| Feature \| Comportamiento dentro de una capacidad de un dominio (\[glosario\](glossary.md)); las historias la implementan. No es work item. \|$" docs/domains/domain-work-item-hierarchy.md` | 1 | 1 | ✓ |
| T006 | `grep -c "^7\. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en " docs/domains/domain-work-item-hierarchy.md` | 1 | 1 | ✓ |
| T007 | `grep -cE "^- \[(Glosario del dominio\]\(glossary\.md\|Story vs Feature\]\(domain-story-vs-feature\.md)\)$" docs/domains/domain-work-item-hierarchy.md` | 2 | 2 | ✓ |
| T008 | `grep -c "^\| Épica (L2) \| Agrupar una parte entregable del plan (historias que implementan features)\. \| " README.md` | 1 | 1 | ✓ |
| T009 | `grep -cF "Dominio, capacidad y feature, los términos del [glosario del dominio](docs/domains/glossary.md), describen lo que implementan las historias, pero no son work items." README.md` | 1 | 1 | ✓ |
| T010 | `git grep -n "Capacidad del sistema" -- docs README.md` | código 1 | código 1 | ✓ |
| T011 | `git diff -U0 -- docs/domains/domain-work-item-hierarchy.md \| grep -cE "^[-+]\\| (Epic\|Story\|Estratégico\|L1\|L2) "` | 0 | 0 | ✓ |
| T012 | `git grep -nE "\[\[(glossary\|domain-story-vs-feature)\]\]" -- docs/domains` | código 1 | código 1 | ✓ |
| T013 | `git grep -nE "<Dominio>-<Capacidad>-<Feature>\|Features/Historias" -- README.md docs/domains/domain-story-vs-feature.md docs/domains/domain-work-item-hierarchy.md` | código 1 | código 1 | ✓ |
| T014 | `node -e "const fs=require('fs');const bad=['README.md','docs/domains/domain-story-vs-feature.md','docs/domains/domain-work-item-hierarchy.md'].filter(f=>{const s=fs.readFileSync(f,'utf8');return s.split('').some(c=>c.charCodeAt(0)===65279)\|\|!s.endsWith('\n')});console.log(bad.length?bad.join(','):'ok')"` | "ok" | "ok" | ✓ |
| T015 | `npm run verify:repository` | código 0 | código 0 | ✓ |

**Cobertura por criterio:** AC-1 → T001 ✓, T002 ✓, T003 ✓, T004 ✓, T005 ✓, T007 ✓, T008 ✓, T009 ✓, T010 ✓, T012 ✓, T013 ✓, T014 ✓, T015 ✓ · AC-2 → T005 ✓, T006 ✓, T011 ✓, T012 ✓, T015 ✓
**Resultado:** 15/15 comandos con el resultado esperado

**Historial de T015.** En la ejecución inicial, `npm run verify:repository` salió con código 1 en «smoke del tarball»: con npm 12.2.3, `npm pack --json` devuelve un objeto indexado por nombre de paquete y `scripts/smoke-package-install.js` esperaba un arreglo. La corrección del script se hizo fuera de esta historia (fuera del límite de `kind: docs`). En la reanudación, el gate pasó completo: pruebas deterministas `pass 583`, `fail 0`; «enlaces activos» `Checked 59 active Markdown files; local links and anchors resolve.`, que valida el enlace nuevo del `README.md` al glosario; y «smoke del tarball» `Smoke del tarball aprobó 4 runtime(s) declarados.`

---

Vía ligera (kind: docs, ADR-0024): no se generaron tests; la evidencia es la tabla «Verificación por tarea».

---

## Cumplimiento DoD — Fase IMPLEMENT

DoD: `docs/guardrails/dod-story-implement.md` (`enforcement: error`).

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ✓ | `kind: docs`: las 15 filas de «Verificación por tarea» son ✓; AC-1 y AC-2 cubiertos |
| 2 | Los criterios no funcionales de `story.md` están verificados | ⚠️ | La sección de criterios no funcionales de `story.md` está en «[Por completar]»: no hay criterios que verificar |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | Los textos de D-1 a D-5 están en las ubicaciones que fija el diseño; T001–T009 ✓ |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `npm run verify:repository` → código 0: pruebas deterministas `pass 583`, `fail 0`, y enlaces activos OK |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | Español, solo Markdown, enlaces relativos y sin wikilinks a archivos sin `slug:` (T012 ✓) |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | El diff de los tres archivos no añade `TODO` ni comentarios |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | No se modificó código: solo Markdown |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ⚠️ | El gate no incluye un linter de Markdown; no evaluable desde los artefactos |
| 9 | No se introducen dependencias nuevas sin aprobación del equipo | ✓ | `package.json` sin cambios |
| 10 | Se usó el skill `skill-master` para crear skills nuevos | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 11 | Ruta de un skill nuevo en `files` de `package.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | Ningún carácter oculto o de control bidireccional en los tres archivos (recorrido de U+200B–U+200F, U+2060–U+2064, U+FEFF, U+202A–U+202E, U+2066–U+2069, bloque de etiquetas y ESC: 0); sin URLs ni comandos nuevos |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | Sin secretos, datos personales, rutas absolutas ni código ejecutable en el cambio |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ⚠️ | no aplica — kind: docs (ADR-0024): no se crean ni modifican skills |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 16 | Se ejecutaron y evalúan los casos de prueba de `skill-master` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 17 | El `tasks.md` de la historia tiene todas las tareas marcadas como `[x]` | ✓ | 15/15 tareas en `[x]` |
| 18 | Si la historia modifica APIs públicas o contratos, el README o docs están actualizados | ✓ | La historia no modifica APIs ni contratos; su cambio es la documentación misma |
| 19 | Las decisiones de diseño no previstas se documentan en `design.md` | ✓ | Ninguna decisión fuera del diseño: los finales CRLF de la copia de trabajo de `domain-story-vs-feature.md` se conservan, como permite D-7 (Git normaliza a LF al indexar) |
| 20 | El CHANGELOG se actualiza si aplica | ✓ | No aplica a la historia: el bloque de `CHANGELOG.md` lo escribe `/epic-ship` (design.md, Non-Goals) |
| 21 | El build de CI pasa sin errores | ⚠️ | En local, `verify:repository` (el mismo gate que corre `quality.yml`) sale con código 0; el pipeline de CI no se ejecutó. Requiere ejecución de CI |
| 22 | No hay secrets ni credenciales expuestos | ✓ | El cambio solo añade texto de documentación |
| 23 | Las variables de entorno necesarias están documentadas | ✓ | No se introducen variables de entorno |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Solo Markdown; se revierte con git |

**Resumen:** 16/24 criterios ✓ · 8 ⚠️ · 0 ❌
