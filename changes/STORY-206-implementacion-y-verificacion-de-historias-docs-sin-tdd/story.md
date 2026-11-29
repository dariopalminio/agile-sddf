---
alwaysApply: false
type: story
id: STORY-206
kind: feat
slug: STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
title: "Implementación y verificación de historias docs sin TDD"
status: IMPLEMENT
substatus: IN-PROGRESS
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Implementación y verificación de historias docs sin TDD

## Narrativa
**Como** Solo Builder que implementa una historia `kind: docs`  
**Quiero** que `/story-implement-tasks` aplique cada tarea sin generar tests y registre en `implement-report.md` su comando de verificación con el resultado, que `/story-implement` no ejecute la fase RED, que `/story-verify` use esos comandos como evidencia y que una tarea fuera del alcance de `docs` saque la historia de la vía ligera con un aviso  
**Para** verificar la documentación con lo que de verdad la prueba sin saltarme los gates

## Contexto y valor *(si aplica)*
Planificar sin `testcases.md` no basta: sin ese archivo, `/story-implement` genera las pruebas desde `story.md` y `design.md` (`skills/story-implement/SKILL.md:434`), y la fase RED y la verificación por pruebas siguen cobrando TDD a un cambio de Markdown. Con esta historia, la evidencia de una historia `docs` son los comandos que declara `tasks.md`, ejecutados al implementar y otra vez al verificar, y los gates de revisión y aceptación no cambian.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Historia docs por la vía ligera
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "PLAN/DONE" cuyas tareas de "tasks.md" declaran su comando de verificación
Cuando el usuario ejecuta "/story-implement-tasks STORY-NNN", "/story-code-review STORY-NNN" y "/story-verify STORY-NNN"
Entonces no se creó ningún archivo de test
  Y la tabla «Verificación por tarea» de "implement-report.md" registra el comando de cada tarea con su resultado esperado y el obtenido
  Y "verify-report.md" emite "APPROVED" con esos comandos como evidencia, además de las suites "required: true"
```

### AC-2 - Escenario alternativo – /story-implement sin fase RED
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "PLAN/DONE" sin "testcases.md"
Cuando el usuario ejecuta "/story-implement STORY-NNN"
Entonces no ejecuta la fase RED ni genera pruebas desde "story.md" y "design.md"
  Y aplica cada tarea y ejecuta su comando de verificación como comprobación
```

### AC-3 - Escenario alternativo / error – Comando que no da el resultado esperado
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "CODE-REVIEW/DONE" cuyo "tasks.md" declara para T002 un comando que hoy no da el resultado esperado
Cuando el usuario ejecuta "/story-verify STORY-NNN"
Entonces "verify-report.md" registra el comando de T002 con el resultado obtenido
  Y emite "NEEDS-CHANGES" aunque los demás comandos den el resultado esperado
  Y "story.md" pasa a "IMPLEMENT/TODO", como en cualquier rechazo de "/story-verify"
```

### AC-4 - Escenario alternativo – Tarea fuera del límite de docs
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "PLAN/DONE" cuya tarea T003 cambia "skills/<skill>/SKILL.md"
Cuando el usuario ejecuta "/story-implement-tasks STORY-NNN"
Entonces al llegar a T003 emite un aviso que nombra T003 y "skills/<skill>/SKILL.md"
  Y aplica TDD desde T003, con el aviso registrado en "implement-report.md"
  Pero "story.md" conserva "kind: docs"
```

### AC-5 - Escenario alternativo / error – Comando que falla al implementar
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "PLAN/DONE" cuyo comando de verificación de T002 no da el resultado esperado después de aplicarla
Cuando el usuario ejecuta "/story-implement-tasks STORY-NNN"
Entonces la fila de T002 en la tabla «Verificación por tarea» de "implement-report.md" registra el resultado obtenido
  Y T002 no queda marcada como "[x]" en "tasks.md"
  Pero "story.md" no pasa a "IMPLEMENT/DONE"
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** en una historia `docs`, `/story-implement-tasks` y `/story-implement` MUST NOT generar pruebas ni ejecutar la fase RED: aplican cada tarea y ejecutan su comando de verificación → cubierta por [AC-1, AC-2]
- **Regla-2:** `/story-implement-tasks` MUST registrar cada tarea en la tabla «Verificación por tarea» de `implement-report.md`, con las columnas `Tarea | Comando | Esperado | Obtenido | Estado`; una tarea cuyo comando no da el resultado esperado no está terminada → cubierta por [AC-1, AC-5]
- **Regla-3:** `/story-verify` MUST volver a ejecutar los comandos que declara `tasks.md`, registrar cada uno con su resultado en `verify-report.md` y emitir `APPROVED` solo si todos dan el resultado esperado; las suites `required: true` de `sddf.config.yaml › verify` y el DoD VERIFY se siguen aplicando, y los comandos se suman como evidencia → cubierta por [AC-1, AC-3]
- **Regla-4:** una tarea que cambia un archivo fuera del límite de `docs` de ADR-0024 MUST producir un aviso con la tarea y el archivo, registrado en `implement-report.md`, y el recorrido completo desde esa tarea; el ejecutor MUST NOT cambiar `kind`, porque no es su escritor (principio 13 de la constitución) → cubierta por [AC-4]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos de la vía ligera se escriben en el `evals/evals.json` de `story-implement-tasks`, `story-implement` y `story-verify` antes de cambiar sus `SKILL.md` (principio 11 de la constitución); `npm run test:eval` de esos skills se ejecuta a mano (principio 14).

- **CNF-2 — Otros kind sin cambios:** con un `kind` distinto de `docs`, los tres skills conservan el TDD, la fase RED y la verificación por pruebas, y sus evals actuales siguen pasando.

- **CNF-3 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- La planificación sin `testcases.md` y la línea `Verificación:` de cada tarea de `tasks.md`: STORY-205.
- Cambiar `/story-code-review`, `/story-acceptance` o sus gates para las historias `docs`: la vía ligera solo omite `testcases.md` y el TDD.
- Que el ejecutor corrija `kind` al salir de la vía ligera, alternativa que descarta ADR-0024: el aviso pide al autor que lo corrija.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** generada por `/epic-generate-stories` el 2026-11-28 desde `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, historia «Implementación y verificación de historias docs sin TDD».
- Cubre la parte de implementación y verificación de **CS-5** y de **SMOKE-4** de la épica; de **CS-6**, FR-040, FR-042 y FR-044; y de **CS-7**, los `evals.json` de `story-implement-tasks`, `story-implement` y `story-verify`.
- **Dependencia:** STORY-205, que escribe la línea `Verificación:` de cada tarea en `tasks.md` (épica, «Orden y coordinación»), y STORY-207, que admite `docs` en la enumeración de `kind` de la plantilla de historia.
- **Rúbrica FINVEST:** se especifica con la rúbrica actual; si obtiene `SPLIT` antes de que se entregue STORY-203, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `skills/story-implement-tasks/SKILL.md`, `skills/story-implement-tasks/evals/evals.json`, `skills/story-implement/SKILL.md`, `skills/story-implement/evals/evals.json`, `skills/story-verify/SKILL.md`, `skills/story-verify/assets/verify-report-template.md`, `skills/story-verify/evals/evals.json`, `docs/requirements/functional/FR-040-implementacion-guiada-por-tdd.md`, `docs/requirements/functional/FR-042-implementacion-tarea-por-tarea.md`, `docs/requirements/functional/FR-044-verificacion-por-ejecucion-de-pruebas-fase-verify.md`, `skills/story-implement-tasks/README.md`, `skills/story-implement/README.md`, `skills/story-verify/README.md`
