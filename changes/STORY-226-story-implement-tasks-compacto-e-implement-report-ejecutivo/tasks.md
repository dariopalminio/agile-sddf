---
alwaysApply: false
type: tasks
id: STORY-226
slug: STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo-tasks
title: "Tasks: story-implement-tasks compacto e implement-report ejecutivo"
story: STORY-226
design: STORY-226
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo
---

<!-- Referencias -->
[[STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo]]

## 1. Precondición y línea base

- [ ] T001 Comprobar que la guía lean de STORY-223 existe en `docs/guides/best-practices-for-skills.md` (dependencia de story.md). Si no existe, detener la historia. Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [ ] T002 Medir la línea base de `skills/story-implement-tasks/SKILL.md` con `git ls-files --eol` (`i/lf w/lf`), `wc -c` y `wc -l`, y anotarla para implement-report.md. Se esperan 58 509 B / 994 l (Flujos Clave 1; AC-1). Verificación: `wc -c < skills/story-implement-tasks/SKILL.md` → 58509

## 2. Contrato de implement-report.md (C-2, C-3)

- [ ] T003 Reescribir el Paso 4a de `skills/story-implement-tasks/SKILL.md` según I-3:
  - abre con el único comentario `<!-- Presupuesto: ≤ 100 líneas. Remitir por ID (T-NN, AC-n, C-n); no copiar tasks.md, story.md ni design.md; no pegar salida de comandos. -->`;
  - la tabla `Sección · Condición · Forma` sustituye al esqueleto Markdown, con las secciones en el orden de I-3;
  - `## Tabla de Estado por Tarea` con las columnas `ID · Estado · Archivos generados`, sin `Descripción`, y los cuatro estados de D-03;
  - `## Verificación por tarea` conserva la cabecera `| Tarea | Comando | Esperado | Obtenido | Estado |`, la cobertura por criterio y el resultado;
  - `## Cumplimiento DoD — Fase IMPLEMENT` con `**Resumen:**` y solo filas `⚠️`/`❌` (D-05);
  - `## Nota sobre los Tests Generados` en dos líneas y la oración de vía ligera literal;
  - `## Notas` opcional, ≤ 5 viñetas (D-04).

  Cumple I-3, D-01 a D-05 (AC-2, AC-3, Regla-2, Regla-3). Verificación: `grep -cF -e '≤ 100 líneas' -e '| Tarea | Comando | Esperado | Obtenido | Estado |' -e 'Vía ligera (kind: docs, ADR-0024): no se generaron tests; la evidencia es la tabla «Verificación por tarea».' -e 'Los tests generados deben ejecutarse manualmente con el runner del proyecto.' skills/story-implement-tasks/SKILL.md` → ≥ 4
- [ ] T004 Comprobar que el contrato ya no pide la columna `Descripción` en la tabla de estado (D-03; AC-2, Regla-2). Verificación: `grep -cF '| ID | Descripción | Estado | Archivos generados |' skills/story-implement-tasks/SKILL.md` → 0
- [ ] T005 Añadir a `## Reglas` y al Paso 4a las cinco reglas de redacción de I-4: presupuesto, remitir por ID, detallar solo lo que falla, no pegar salidas y no añadir secciones fuera de I-3, esta última con la frase «No añadir secciones fuera del contrato del Paso 4a» (AC-2, Regla-2). Verificación: `grep -cF 'No añadir secciones fuera del contrato del Paso 4a' skills/story-implement-tasks/SKILL.md` → ≥ 1
- [ ] T006 [P] Cambiar la línea 53 de `skills/story-implement-tasks/README.md` para que describa la tabla de estado por tarea con ID, estado y archivos generados, sin descripción (C-3; AC-2). Verificación: `grep -cF '(ID, descripción, estado, archivos generados)' skills/story-implement-tasks/README.md` → 0

## 3. SKILL.md compactado (C-1)

- [ ] T007 Reescribir el frontmatter según I-1: solo `name` y la `description` actual, sin `triggers:` (AC-1). Verificación: `grep -c '^triggers:' skills/story-implement-tasks/SKILL.md` → 0
- [ ] T008 Reescribir la cabecera según I-2:
  - `## Objetivo` en ≤ 5 líneas;
  - `## Parámetros` en una tabla con `{story_id}`, `{story_path}`, modos manual y Agent, y artefactos de entrada con su obligatoriedad;
  - `## DoD aplicable`, literal;
  - `## Reglas` con la tabla de estados (tres admitidos y dos transiciones), las reglas de comportamiento una por línea y `### Vía ligera (kind: docs, ADR-0024)`.

  El bloque `<!-- ADR-0024: texto común … -->` se copia byte a byte. Se eliminan Posicionamiento, Qué hace / Qué NO hace, Entrada, Precondiciones, Dependencias y Modos de ejecución (I-2; AC-1, Regla-1). Verificación: `grep -cE '^(### Posicionamiento|## Entrada|## Precondiciones|## Dependencias|## Modos de ejecución|### Ciclo de vida de estados)' skills/story-implement-tasks/SKILL.md` → 0
- [ ] T009 Comprobar que el texto común de ADR-0024 sigue idéntico al de `story-verify` (inventario; AC-3, Regla-3). Verificación: `node -e "const r=(f)=>{const s=require('fs').readFileSync(f,'utf8');return s.slice(s.indexOf('<!-- ADR-0024: texto común'),s.indexOf('<!-- /ADR-0024: texto común -->'))};process.exit(r('skills/story-implement-tasks/SKILL.md')===r('skills/story-verify/SKILL.md')&&r('skills/story-verify/SKILL.md').length>500?0:1)"` → código 0
- [ ] T010 Compactar el Paso 1 (1a-1d) según I-2:
  - el bloque `<!-- SDDF-FIXED-LAYOUT: v1 -->` y la línea de `CLI_ROOT` quedan intactos;
  - nunca escribir «invoca» o «ejecuta» seguido de `/skill-preflight`;
  - se elimina el pseudocódigo de la precondición de 1d;
  - los bloques de 1b, 1c, el rechazo de 1d y el bloque de inicio (con `IMPLEMENT/TODO ✓  → IMPLEMENT/IN-PROGRESS` y la línea `Vía: ligera`) se copian byte a byte.

  Cumple I-2 (AC-1, AC-4, Regla-1). Verificación: `grep -cF -e '❌ La historia <story_id> no está en un estado válido para implementar.' -e 'story-implement requiere uno de los siguientes estados:' -e 'Para ejecución inicial: ejecuta /story-plan {story_id} para completar el planning.' -e 'IMPLEMENT/TODO ✓  → IMPLEMENT/IN-PROGRESS' -e 'Vía: ligera (kind: docs, ADR-0024)' -e '❌ La ruta {story_path} no es una historia de changes/' skills/story-implement-tasks/SKILL.md` → ≥ 6
- [ ] T011 Compactar el Paso 2 (2a-2g) según I-2:
  - 2a y 2b en una línea cada uno, sin bloques de ejemplo;
  - los cuatro párrafos del gate de 2c pasan a una tabla `Condición · Camino`;
  - quedan literales el gate `ℹ️  No hay tareas pendientes en tasks.md — todas están completadas.`, el `[WARN]` de `IMPLEMENT/TODO`, el bloque de reanudación, el aviso de 2d, la herencia de salida, la lectura de `round` y `based-on` con sus tres líneas `Origen:`, el bloque `🔁 Correcciones de fix-directives.md (ronda <$FIX_ROUND>)` y los mensajes de 2f y 2g;
  - las reglas de 2f (fila sin archivo destino, archivo inexistente, lista blanca vacía, nunca escribir `round` ni `fix-directives.md`) conservan su contenido.

  Cumple I-2 (AC-1, Regla-1). Verificación: `grep -cF -e 'ℹ️  No hay tareas pendientes en tasks.md — todas están completadas.' -e '[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md' -e 'Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify' -e '[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido' -e '⚠️ archivo no encontrado: <ruta>' -e '💻 corregido: <ruta>' skills/story-implement-tasks/SKILL.md` → ≥ 6
- [ ] T012 Compactar el Paso 3 (3.0-3e) según I-2:
  - el pseudocódigo de la tarea legada pasa a una tabla de tres filas y la nota D-3 a una línea;
  - TDD-1 a TDD-3 conservan sus encabezados y las líneas `[T001]   📝 test:` y `[T001]   💻 código:`;
  - quedan literales los mensajes de 3.0, 3b, 3c.V y 3d, `aplicado en pre-paso 2f` y `fix-directives.md no encontrado en`.

  Cumple I-2 (AC-1, Regla-1). Verificación: `grep -cF -e '[T001]   📝 test:' -e 'aplicado en pre-paso 2f' -e 'fix-directives.md no encontrado en' -e '↩️ re-comprobación sin el resultado esperado — vuelve a pendiente' -e '❌ verificación sin el resultado esperado — la tarea queda pendiente' -e '⚠️ bloqueada — componente' skills/story-implement-tasks/SKILL.md` → ≥ 6
- [ ] T013 Compactar los Pasos 4b-4g:
  - 4d y 4f en una línea cada uno que remite a I-3;
  - quedan literales los mensajes de 4b, 4c y 4e y la regla de duda de 4g;
  - 4g conserva la clasificación `✓`/`❌`/`⚠️`, la regla de `docs` y la evidencia de criterios de ejecución.

  Cumple I-2 (AC-1, Regla-1). Verificación: `grep -cF -e '⚠️ Transición a IMPLEMENT/DONE bloqueada: <N> tarea(s) sin el resultado esperado' -e '⚠️ No se pudo actualizar el checklist de la épica: <razón>' -e '⚠️ Implementación completada con tareas pendientes de aclaración' -e 'Requiere ejecución de tests — no evaluable por story-implement' skills/story-implement-tasks/SKILL.md` → ≥ 4
- [ ] T014 Reescribir `### Manejo de errores`:
  - separador `|---|---|---|` en la segunda línea de la tabla;
  - sin la fila «Entorno inválido (preflight)» (D-07);
  - las demás filas con su mensaje literal.

  Cumple I-2 y D-07 (AC-1, AC-4, Regla-1). Verificación: `grep -cF 'Entorno inválido' skills/story-implement-tasks/SKILL.md` → 0
- [ ] T015 Compactar `## Salida`: artefactos en una línea cada uno y los bloques del resumen al usuario literales (`📄 Reporte generado: <ruta>/implement-report.md`, `📋 Estado story.md: IMPLEMENT/DONE ✓`, `→ Ejecuta /story-code-review <story_id>` y los tres finales alternativos) (I-2; AC-1, Regla-1). Verificación: `grep -cF -e '📄 Reporte generado: <ruta>/implement-report.md' -e '📋 Estado story.md: IMPLEMENT/DONE ✓' -e '⚠️ Implementación completada con DoD-ERRORs pendientes' -e '🔎 Verificación por tarea:' skills/story-implement-tasks/SKILL.md` → ≥ 4

## 4. Verificación

- [ ] T016 Recorrer el inventario de anclas del design.md con `grep -F` sobre C-1: todos los literales están presentes, existen los encabezados de la numeración (Paso 0-4, 1a-1d, 2a-2g, 3.0, 3a, 3a.1, 3a.2, 3b, 3c, 3c.L, 3c.V, 3d, 3e, 4a-4g) y `## DoD aplicable` nombra solo `docs/guardrails/dod-story-implement.md` (V-3; AC-1, AC-4, Regla-1). Verificación: `grep -cE '^#### (1[a-d]|2[a-g]|3\.0|3a|3a\.1|3a\.2|3b|3c|3c\.L|3c\.V|3d|3e|4[a-g])[. ]' skills/story-implement-tasks/SKILL.md` → 28
- [ ] T017 Comprobar que ninguna frase declara preflight automático (V-3; inventario). Verificación: `grep -cE '(invoca|ejecuta)[^.]*skill-preflight' skills/story-implement-tasks/SKILL.md` → 0
- [ ] T018 Comprobar que el bloque de rechazo de 1d es idéntico al de la línea base, `2868f691`, último cambio del skill (V-3; AC-4, Regla-1). Verificación: `node -e "const cp=require('child_process');const b=(s)=>s.slice(s.indexOf('❌ La historia <story_id> no está'),s.indexOf('Si ya ejecutaste story-plan'));const o=cp.execSync('git show 2868f691:skills/story-implement-tasks/SKILL.md').toString();const n=require('fs').readFileSync('skills/story-implement-tasks/SKILL.md','utf8');process.exit(b(o).length>100&&b(o)===b(n)?0:1)"` → código 0
- [ ] T019 Medir `SKILL.md`: LF, ≤ 40 956 bytes y descripción ≤ 350 caracteres; registrar la tabla antes/después/variación en implement-report.md (V-1, V-2; AC-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement-tasks/SKILL.md','utf8'); const d=(s.match(/^description:\s*>-?\n((?:  .*\n)+)/m)||[])[1]||''; const len=d.split('\n').map(l=>l.trim()).filter(Boolean).join(' ').length; process.exit(Buffer.byteLength(s)<=40956 && !s.includes('\r') && len>0 && len<=350 ? 0 : 1)"` → código 0
- [ ] T020 Comprobar que no cambia ningún test ni ningún caso existente de evals (V-4; AC-1, CS-6; `f8020f2a` es el HEAD al planificar). Verificación: `git diff --quiet f8020f2a -- test skills/story-implement-tasks/evals/evals.json` → código 0
- [ ] T021 Comprobar por bytes que C-1 y C-3 están en UTF-8 sin BOM ni U+FEFF y en LF (V-10). Verificación: `node -e "for (const f of ['skills/story-implement-tasks/SKILL.md','skills/story-implement-tasks/README.md']) { const b=require('fs').readFileSync(f); if (b.includes(13) || b[0]===0xEF || b.toString('utf8').includes(String.fromCharCode(0xFEFF))) process.exit(1) }"` → código 0
- [ ] T022 Ejecutar el gate completo y las pruebas unitarias (V-4; AC-1). Verificación: `npm run verify:repository && npm test` → código 0
- [ ] T023 Reinstalar las copias locales ignoradas para que los fixtures y el resto de la épica usen el skill compactado: `node scripts/cli.js install --target claude-code --force` y `node scripts/cli.js install --target github-copilot --force` (story.md § Notas; Flujos Clave 6). Verificación: `git diff --no-index --quiet skills/story-implement-tasks/SKILL.md .claude/skills/story-implement-tasks/SKILL.md` → código 0
- [ ] T024 Comprobar el reporte ejecutivo con el fixture F-1 (D-06, V-5):
  1. Crear `changes/STORY-990-fixture-tdd/` con `story.md` (`kind: chore`, `PLAN/DONE`, `parent: EPIC-999-fixture`, dos AC), `design.md` (un componente `Saludo` en `changes/STORY-990-fixture-tdd/fixture/saludo.js`) y `tasks.md` con T001 y T002 sobre `Saludo` y T003 sobre un componente `ComponenteFantasma` ausente del diseño.
  2. Ejecutar `/story-implement-tasks STORY-990`.
  3. Comprobar: `wc -l` ≤ 100; `## Tabla de Estado por Tarea` con 3 filas de 3 columnas; ninguna descripción de `tasks.md` copiada (`grep -cF`); `## Tareas Bloqueadas` con T003; DoD con `**Resumen:**` y sin filas `✓`; ningún `##` fuera de I-3; ningún `<!--`; `wc -c` < 11 047 (V-8).
  4. Registrar el resultado en verify-report.md, con la nota de CR-001 (cumple CNF-2 por construcción; la medición representativa queda para SMOKE-3), y borrar el fixture.

  Cumple V-5 y V-8 (AC-2, Regla-2, CNF-2). Verificación: `test -d changes/STORY-990-fixture-tdd` → código 1
- [ ] T025 Comprobar la vía ligera con el fixture F-2 (D-06, V-6):
  1. Crear `changes/STORY-991-fixture-docs/` con `story.md` (`kind: docs`, `PLAN/DONE`, `parent: EPIC-999-fixture`), `design.md` y `tasks.md` con T001 y T002 que editan `changes/STORY-991-fixture-docs/notas.md` y terminan en ``Verificación: `grep -c '<texto>' changes/STORY-991-fixture-docs/notas.md` → 1``.
  2. Ejecutar `/story-implement-tasks STORY-991`.
  3. Comprobar: `## Verificación por tarea` con la cabecera de 5 columnas y 2 filas; cada obtenido en una línea ≤ 80 caracteres, sin salida pegada; la oración de vía ligera presente; `Nota sobre los Tests Generados` ausente; `wc -c` < 11 047 (V-8).
  4. Registrar el resultado en verify-report.md y borrar el fixture.

  Cumple V-6 y V-8 (AC-3, Regla-3, CNF-2). Verificación: `test -d changes/STORY-991-fixture-docs` → código 1
- [ ] T026 Comprobar el rechazo sin cambios con el fixture F-3 (D-06, V-7):
  1. Recrear F-1 con `story.md` en `PLAN/IN-PROGRESS` y guardar los hashes de `story.md` y `tasks.md`.
  2. Ejecutar `/story-implement-tasks STORY-990`.
  3. Comprobar que la salida contiene `no está en un estado válido para implementar`, `PLAN/DONE`, `IMPLEMENT/TODO`, `IMPLEMENT/IN-PROGRESS` y `/story-plan`; que ambos hashes no cambian y que no existe `implement-report.md`.
  4. Registrar el resultado en verify-report.md y borrar el fixture.

  Cumple V-7 (AC-4, Regla-1). Verificación: `node -e "const fs=require('fs');process.exit(fs.existsSync('changes/STORY-990-fixture-tdd')||fs.existsSync('changes/STORY-991-fixture-docs')?1:0)"` → código 0
- [ ] T027 Pedir al humano los casos de CNF-1: un camino feliz (p. ej. TC-007 o TC-015) y un error (TC-008). Ejecutar `npm run test:eval -- story-implement-tasks --only <casos>` y registrar el resultado en verify-report.md (V-9; CNF-1). Verificación: `node scripts/verify-eval-inventory.js` → código 0
