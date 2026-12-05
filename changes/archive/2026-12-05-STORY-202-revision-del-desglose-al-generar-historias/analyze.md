---
type: analyze
id: STORY-202
slug: STORY-202-analyze-report
title: "Analyze: Revisión del desglose al generar historias"
story: STORY-202
design: STORY-202
tasks: STORY-202
verdict: APPROVED
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-202-revision-del-desglose-al-generar-historias
---

<!-- Referencias -->
[[STORY-202-revision-del-desglose-al-generar-historias]]

# Reporte de Coherencia: Revisión del desglose al generar historias

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ⚠️ | No evaluada: `testcases.md` no existe (`/story-plan --only-tasks`) |
| Alineación tareas → diseño | ✓ | 23/23 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 15/15 componentes con tarea o de solo lectura (ADR-0024, plantilla de historia) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ✓ | Listada (`epic.md:29`); cubre CS-2 y SMOKE-1, las dos líneas de `kind` de CS-1, FR-028 y FR-029 de CS-6, y CS-7 para sus dos skills |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

Se verificó contra el repositorio el 2026-11-29:

- Hoy el grep de CS-1, restringido a los dos `SKILL.md`, devuelve 2 líneas sin `docs` (`epic-generate-stories:261` y
  `epic-generate-all-stories:228`). Los contratos 1 y 2 (`design.md:455-475`) esperan 0 líneas sin `docs` y 2 en total
  después de T007 y T011.
- Los puntos de partida del diseño coinciden con el repositorio: los números de línea de los dos `SKILL.md`, las
  versiones de los `evals.json` (1.2.0 con TC-001…TC-008 y 1.1.0 con TC-001…TC-005), los campos `epic_content` y
  `user_responses` de los casos existentes, el protocolo de bloques `FILE` del runner simulado, `package.json › files`
  sin `docs/`, `story-template.md:16` y el límite de 500 líneas del checklist de skills.
- La línea `Archivos de cambio` que escribe esta historia tiene la forma que leen STORY-203 (D-3: `SKILL.md` y rutas
  que no son índice; sin la línea, el umbral no aplica) y STORY-204 (D-2: línea de nivel superior que empieza por
  `- **Archivos de cambio:**`, con las rutas entre backticks). Ninguno de sus `SKILL.md` aparece en la línea
  `Archivos de cambio` de STORY-203 a STORY-207.

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Fusión confirmada por C-1 en `/epic-generate-stories`: dos líneas F2 y un `story.md` por línea, con `Archivos de cambio` | ✓ | D-1, D-3, D-5 (C-1), D-6, D-7, D-9; F-1; TC-009 |
| AC-2 | Fusión propuesta sin confirmar en `/epic-generate-all-stories`, con C-1, C-3 y C-4: líneas F2 byte a byte y propuesta en el resumen | ✓ | D-5, D-6, D-10, D-11; F-2; TC-006 a TC-008 del lote |
| AC-3 | Sin fusiones: aviso de C-5 y `kind: docs` / `kind: feat` | ✓ | D-8, D-9, D-10; F-3; TC-010 |

Reglas y CNF: Regla-1 (D-1, D-9, TC-011), Regla-2 (D-5, D-8), Regla-3 (D-6, D-7), Regla-4 (D-3, D-9, CR-001,
TC-012), Regla-5 (D-11), CNF-1 (D-13, contratos 9 y 10), CNF-2 (D-7), CNF-3 (contratos 8, 12, 14 y 15).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Evals TC-009…TC-012 de `epic-generate-stories`, v1.3.0 | D-13; componente «Evals de la revisión» | ✓ |
| T002 | Evals TC-006…TC-008 de `epic-generate-all-stories`, v1.2.0 | D-13; componente «Evals del lote» | ✓ |
| T003 | Paso 2a: alcance, cláusula untrusted, superficie y complejidad | D-1, D-3, D-4; componente «Revisión del desglose» | ✓ |
| T004 | Paso 2a: criterios C-1, C-3 y C-4, umbral y C-5 | D-5, D-8 | ✓ |
| T005 | Paso 2a: propuestas, línea fusionada, pregunta y modo automático | D-6 | ✓ |
| T006 | Paso 2b: IDs tras las fusiones y una sola escritura | D-7; componente «Asignación de IDs» | ✓ |
| T007 | Pasos 4d y 4e, y fallback: `kind`, línea `Archivos de cambio` y nota `Origen` | D-7, D-9 | ✓ |
| T008 | Paso 5: bloque del resumen | D-10 | ✓ |
| T009 | Encabezado del skill individual | D-1, D-6; componente «Encabezado del skill» | ✓ |
| T010 | Lote: restricción `:68` y 4a por referencia | D-11 | ✓ |
| T011 | Lote: 4b.5 y fallback | D-9 | ✓ |
| T012 | Lote: bloque por épica en el Paso 5 | D-10 | ✓ |
| T013 | Encabezado del lote (`:27`, `:60`) | D-11 | ✓ |
| T014 | FR-028 | D-12 | ✓ |
| T015 | FR-029 | D-12 | ✓ |
| T016 | Proponer al PO precisar Regla-4 | CR-001 | ✓ |
| T017 | Grep de CS-1 | Contratos 1 y 2 | ✓ |
| T018 | Menos de 500 líneas por `SKILL.md` | Contrato 8 | ✓ |
| T019 | Superficie acotada | Contrato 13 | ✓ |
| T020 | Sin BOM ni U+FEFF | Contrato 12 | ✓ |
| T021 | `npm test` y `verify:repository` | Contrato 14 | ✓ |
| T022 | Evals manuales | Contrato 10 | ✓ |
| T023 | `graphify update .` | Contrato 15 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Revisión del desglose (Paso 2a) | Componentes afectados | T003, T004, T005 | ✓ |
| Asignación de IDs con las fusiones (Paso 2b) | Componentes afectados | T006 | ✓ |
| `kind` y línea `Archivos de cambio` (Pasos 4d y 4e, y fallback) | Componentes afectados | T007 | ✓ |
| Resumen (Paso 5) | Componentes afectados | T008 | ✓ |
| Encabezado del skill | Componentes afectados | T009 | ✓ |
| Revisión por épica (4a) | Componentes afectados | T010 | ✓ |
| `kind` y línea en el lote | Componentes afectados | T011 | ✓ |
| Resumen consolidado | Componentes afectados | T012 | ✓ |
| Encabezado del lote | Componentes afectados | T013 | ✓ |
| Evals de la revisión | Componentes afectados | T001 | ✓ |
| Evals del lote | Componentes afectados | T002 | ✓ |
| FR-028 | Componentes afectados | T014 | ✓ |
| FR-029 | Componentes afectados | T015 | ✓ |
| ADR-0024 (solo lectura) | Componentes afectados | — (no requiere tarea) | ✓ |
| Plantilla de historia (solo lectura) | Componentes afectados | — (no requiere tarea) | ✓ |
| Interfaces (`epic.md` → 2a, 2a → usuario, 2a → 2b, 2b → `epic.md`, 4e → `story.md`, Paso 5, lote, lectores de la línea) | Interfaces | T003–T013 | ✓ |
| Contratos 1 a 15 | Contratos de verificación | T001–T005, T007, T008, T010, T012, T014, T015, T017–T023 | ✓ |
| CR-001 | Registro de Cambios | T016 | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:29` |
| Objetivo de la historia alineado con la épica | ✓ | El «Para» (corregir el desglose antes de que exista un `story.md` que reagrupar) sirve al objetivo de buscar «el tamaño de lote óptimo y no la historia más pequeña posible» (`epic.md:18`) |
| Restricciones de la épica respetadas | ✓ | Cubre CS-2 (`epic.md:38`) y SMOKE-1 (`epic.md:47`, TC-009). Cambia la línea de `kind` de los dos generadores, como pide «Orden y coordinación» (`epic.md:99`), y no cambia `/epic-creation` ni `/epic-from-project-plan` (fuera de alcance de la épica). Escribe los evals antes que los `SKILL.md` (T001 y T002 preceden a T003 y T010) y no edita `CHANGELOG.md`. Su planificación sigue a la de STORY-207, de la que depende (D-9 degrada si la plantilla todavía no tiene la línea de ejemplo) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

Son observaciones sin tipo: no son hallazgos A–F y no afectan al veredicto.

1. **Riesgo de falso fallo en TC-009, TC-006 y TC-007: el comando de skill no tiene límite de token.** El punto 3 de
   D-3 (`design.md:126`) y la regla de «nombrar» de D-8 (`design.md:225-236`) toman cada `/<skill>`, pero no dicen que
   tiene que ser un token propio. La guía de esos tres casos, `docs/guides/story-splitting-guide.md`, contiene la
   subcadena `/story-split`. Si el modelo la lee como comando, «Guía de corte» suma los archivos de `story-split`:
   pasa a `kind: feat`, entra en la fusión por C-1 y TC-009 falla aunque la regla sea correcta. **Acción:** en D-3
   (punto 3) y en D-8, exigir que el comando esté precedido por el inicio de la línea, un espacio, un backtick o un
   paréntesis, y que no lo siga una letra, un dígito ni un guion. Además, renombrar la guía de los tres casos a una ruta
   sin ese prefijo, como `docs/guides/corte-de-historias.md`.
2. **Dónde va la frase «Pasos 1b, 2, 2a y 2b».** D-11 (`design.md:278`) dice que la añaden la restricción `:68` y el
   4a, pero el contrato 4 (`design.md:464`) espera `1` aparición. T010 ya la pone solo en `:68` y añade al 4a una
   viñeta. **Acción:** decir en D-11 que la frase va en `:68` y que el 4a añade la viñeta del Paso 2a.
3. **Rango de casos ambiguo en D-13.** «En TC-006 a TC-010» (`design.md:340`) mezcla los dos `evals.json`: en
   `epic-generate-stories`, TC-006 a TC-008 son casos existentes (EV-011, EV-015 y el de archivadas). **Acción:**
   escribir «En TC-009 y TC-010 de `epic-generate-stories` y en TC-006 a TC-008 del lote».

Si se aplican con `/story-fix-plan STORY-202`, volver a ejecutar `/story-analyze STORY-202`.

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada. La historia se planificó con `--only-tasks`: los evals
de D-13 (T001 y T002) y los contratos de verificación cubren AC-1 a AC-3.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-202` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-202` |

---

## Cumplimiento DoD — Fase PLAN

`docs/guardrails/dod-story-plan.md` (`enforcement: error`), 7 criterios.

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1…AC-3 en bloques `gherkin`; AC-2 es un Esquema del escenario con 3 filas (C-1, C-3 y C-4) |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 3/3; ver «Cobertura de Criterios de Aceptación» |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | D-1…D-13 con `// satisface: AC-N`; las tablas de componentes, interfaces y contratos tienen columna de AC. F-4 traza a Regla-4 y CR-001, y F-5 y F-6, a los principios P7 y P6 |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; CR-001 (superficie vacía, T016) y CR-002 (C-3 sobre F1, TC-007) registrados |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | Existe `tasks.md` |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | 23 tareas, cada una sobre una sección de un archivo o sobre un comando, con su verificación; el Paso 2a se reparte en T003 a T005; AC-1…AC-3 trazados |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: `testcases.md` no existe (`--only-tasks`) |
