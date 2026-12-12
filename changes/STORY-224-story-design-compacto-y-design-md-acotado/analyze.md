---
type: analyze
id: STORY-224
slug: STORY-224-analyze-report
title: "Analyze: story-design compacto y design.md acotado"
story: STORY-224
design: STORY-224
testcases: STORY-224
tasks: STORY-224
verdict: APPROVED
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-224-story-design-compacto-y-design-md-acotado
---

<!-- Referencias -->
[[STORY-224-story-design-compacto-y-design-md-acotado]]

# Reporte de Coherencia: story-design compacto y design.md acotado

## Veredicto
<!-- Línea según la regla de Veredicto del Paso 6. -->

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo E

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ✓ | 3/3 ACs con caso de prueba |
| Alineación tareas → diseño | ✓ | 20/20 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 9/9 elementos con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: chore |
| Alineación con la épica EPIC-034-compactar-skills-criticos-y-reportes | ✓ | Listada (Planning compacto); objetivo y restricciones alineados |
| Cumplimiento DoD — Fase PLAN | ⚠️ | 6/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | SKILL.md compactado sin perder anclas | ✓ | C-1, I-1, I-2, D-03, Inventario de anclas, V-1 a V-4 |
| AC-2 | design.md acotado y sin copias | ✓ | C-2, C-3, I-3, I-4, D-01, D-02, D-04, D-05, D-07, V-5 a V-7 |
| AC-3 | Rechazo sin cambios | ✓ | I-2 (mensajes literales), Flujos Clave › Rechazo, V-8, V-9 |

Reglas: Regla-1 → I-2, D-03, D-04 e inventario; Regla-2 → I-3, I-4, D-05 y V-7; Regla-3 → I-3, D-02 y V-6. CNF-1 → V-8 (CR-001); CNF-2 → C-4, I-5, D-06 y V-5.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Precondición: guía lean de STORY-223 | Context (dependencia) | ✓ |
| T002 | Línea base de SKILL.md y plantilla | V-1, Flujos Clave 1 | ✓ |
| T003 | Crear smoke-2-reference.md | C-4, I-5, D-06 | ✓ |
| T004 | Reescribir la plantilla | C-2, I-3, D-01, D-02, D-05 | ✓ |
| T005 | Corregir assets/README.md | C-3 | ✓ |
| T006 | Frontmatter sin triggers | I-1 | ✓ |
| T007 | Objetivo, Parámetros, DoD, Reglas | I-2, I-4 | ✓ |
| T008 | Pasos 0-5 y 3b con mensajes literales | I-2, I-4, Inventario | ✓ |
| T009 | Tabla P1–P12 | D-03 | ✓ |
| T010 | Pasos 7-9, errores y Salida | I-2, I-4, D-04 | ✓ |
| T011 | Fallback = encabezados de C-2 | D-04 | ✓ |
| T012 | Recorrido del inventario | V-3 | ✓ |
| T013 | Medición de bytes, líneas y descripción | V-1, V-2 | ✓ |
| T014 | Sin cambios en test/ ni evals | V-4 | ✓ |
| T015 | Codificación | V-10 | ✓ |
| T016 | Gate y pruebas | V-4 | ✓ |
| T017 | Reinstalación local | Flujos Clave 6 | ✓ |
| T018 | Copia de STORY-219 y medición | V-5, V-6, V-7, D-06 | ✓ |
| T019 | Evals de CNF-1 | V-8, CR-001 | ✓ |
| T020 | Fila de error idéntica | V-9 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 SKILL.md | Componentes Afectados (l. 67) | T006-T011 | ✓ |
| C-2 design-template.md | Componentes Afectados (l. 68) | T004 | ✓ |
| C-3 assets/README.md | Componentes Afectados (l. 69) | T005 | ✓ |
| C-4 smoke-2-reference.md | Componentes Afectados (l. 70) | T003 | ✓ |
| I-1 Frontmatter | Interfaces (l. 76) | T006, T013 | ✓ |
| I-2 Estructura | Interfaces (l. 80) | T007, T008, T010, T012 | ✓ |
| I-3 Contrato de design.md | Interfaces (l. 88) | T004, T011, T018 | ✓ |
| I-4 Reglas de redacción | Interfaces (l. 109) | T007, T008, T010 | ✓ |
| I-5 Referencia SMOKE-2 | Interfaces (l. 120) | T003 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: chore

---

## Alineación con la Épica

**Épica padre:** EPIC-034-compactar-skills-criticos-y-reportes

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md:43`, feature «Pipeline-Consumo de contexto-Planning compacto» |
| Objetivo de la historia alineado con la épica | ✓ | Menos tokens al cargar el skill y al releer design.md: CS-2, CS-4, CS-5 y SMOKE-2 |
| Restricciones de la épica respetadas | ✓ | Sin `references/` (D-03), sin cambios en tests ni evals (V-4), sin scripts nuevos (D-07). El presupuesto del Paso 8 (I-4) es el que exige CS-5, no un cambio de conducta fuera de alcance. |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** E: criterio DoD PLAN no cumplido
- **Descripción:** el criterio «Todos los elementos de diseño tienen trazabilidad explícita al AC que satisfacen» se cumple solo en parte. C-4, I-5 y D-06 trazan a CNF-2, no a un AC, y V-10 tiene «—» en la columna AC. La trazabilidad existe, pero no apunta a un AC.
- **Archivo afectado:** design.md — secciones «Componentes Afectados» (l. 70), «Interfaces › I-5» (l. 120), «Decisions › D-06» (l. 188) y «Contratos de Verificación › V-10»
- **Acción requerida:** aceptar CNF-n como destino de trazabilidad válido para elementos no funcionales, o anotar en C-4, I-5 y D-06 el AC que apoyan (AC-2, porque miden el design.md acotado) y en V-10 «AC-1, AC-2».

---

## Recomendaciones

1. INC-001: en `design.md`, añadir `AC-2` junto a `CNF-2` en C-4 (l. 70), I-5 (l. 120) y D-06 (l. 188), y poner `AC-1, AC-2` en la columna AC de V-10.
2. Observación, sin INC: la comprobación de T013 (`tasks.md:80`) solo lee una descripción en bloque `>-`. I-1 no fija ese formato: si el implementador escribe la descripción en una sola línea, la comprobación falla aunque la descripción cumpla. Conviene fijar en I-1 el formato `>-` actual o generalizar la expresión.
3. Observación, sin INC: la comprobación de T017 (`tasks.md:84`) solo cubre la copia de `.claude/`, mientras IT-005 exige también `.github/skills/story-design/SKILL.md`. Conviene añadir `&& git diff --no-index --quiet skills/story-design/SKILL.md .github/skills/story-design/SKILL.md`.
4. CR-001 (design.md l. 230) queda para el humano antes de T019: elegir el camino feliz de CNF-1 (TC-004 o TC-001 con su fallo previo).

---

## Cobertura de ACs en Testcases

| AC | Descripción | Cubierto en testcases.md | Escenario |
|---|---|---|---|
| AC-1 | SKILL.md compactado sin perder anclas | ✓ | E2E-001, IT-001 |
| AC-2 | design.md acotado y sin copias | ✓ | E2E-002, IT-002, IT-005 |
| AC-3 | Rechazo sin cambios | ✓ | E2E-003, EV-002 |

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ✓ | `/story-implement STORY-224` |
| tasks.md | ✓ | `/story-implement-tasks STORY-224` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene AC en Gherkin que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 en bloques `gherkin` |
| design.md existe y cubre todos los ACs | ✓ | — | 3/3 (tabla de cobertura) |
| Todos los elementos de diseño trazan al AC (`// satisface: AC-N`) | ⚠️ | WARNING | C-4, I-5, D-06 y V-10 trazan a CNF-2 o a «—» (INC-001) |
| Sin decisiones de arquitectura aplazadas: resueltas o registradas como CR | ✓ | — | D-01 a D-07; la elección de los casos de evals queda como CR-001 |
| Existe tasks.md o testcases.md | ✓ | — | Existen los dos |
| tasks.md contiene solo tareas atómicas para los escenarios principales | ✓ | — | T001-T020, una sesión cada una; AC-1 → T006-T013, AC-2 → T004, T018, AC-3 → T010, T020 |
| testcases.md define pruebas para los escenarios principales | ✓ | — | E2E-001 a E2E-003, 1 a 1 con los AC |
