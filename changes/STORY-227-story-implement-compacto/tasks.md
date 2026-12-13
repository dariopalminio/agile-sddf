---
alwaysApply: false
type: tasks
id: STORY-227
slug: STORY-227-story-implement-compacto-tasks
title: "Tasks: story-implement compacto"
story: STORY-227
design: STORY-227
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-227-story-implement-compacto
---

<!-- Referencias -->
[[STORY-227-story-implement-compacto]]

## 1. Precondición y línea base

- [x] T001 Comprobar que la guía lean de STORY-223 existe en `docs/guides/best-practices-for-skills.md` (dependencia de story.md). Si no existe, detener la historia. Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [x] T002 Medir la línea base de `skills/story-implement/SKILL.md` con `git ls-files --eol` (`i/lf w/lf`), `wc -c` y `wc -l`, y anotarla para implement-report.md. Se esperan 93 374 B / 1355 l (Flujos Clave 1; AC-1). Verificación: `wc -c < skills/story-implement/SKILL.md` → 93374
- [x] T003 [P] Releer I-3 e I-4 del `design.md` de STORY-226 y su estado. Si STORY-226 ya se implementó con otro presupuesto u otras reglas de redacción, alinear I-4 de este diseño antes de T004 y anotarlo en implement-report.md (Puntos de Variación; AC-3, Regla-3). Verificación: `grep -cF 'Presupuesto: ≤ 100 líneas' changes/STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo/design.md` → ≥ 1

## 2. Contrato de implement-report.md (C-2)

- [x] T004 Reescribir el Paso 11b de `skills/story-implement/SKILL.md` según I-4:
  - abre con el único comentario `<!-- Presupuesto: ≤ 100 líneas. Remitir por ID (#n, AC-n, TC-NN); no copiar fix-directives.md, story.md, design.md ni testcases.md; no pegar salida de comandos. -->`;
  - la tabla `Sección · Condición · Forma` sustituye al esqueleto Markdown, con las secciones en el orden de I-4 y el título `# Reporte de Implementación: <story_title>`;
  - `## Resumen` y `## Ciclo TDD` conservan sus filas y sus reglas de Detalle (`rojo (exit N)`, `pasan (exit 0)`, `sin regresiones (exit 0)`, `regresiones detectadas (exit N)`, `no ejecutado — {motivo}`);
  - `## Ciclo de corrección — ronda {N}` con la línea `- **Origen:**`, la tabla `| # | Archivo:Línea | Dimensión | Archivos tocados | Estado |`, los estados `✓ aplicado` / `⚠️ sin evidencia` y la línea `**Lista blanca recibida:**` (D-03);
  - `### Archivos fuera de lista blanca` sin cambios: tabla `| Fase | Archivo | Origen | Resolución |` o `Ninguno`, y `**Archivos nuevos:**` con viñetas `- {ruta} ({fase}, {origen})` o `Ninguno`;
  - `## DoD IMPLEMENT` con `**Resumen:**` y solo filas `⚠️`/`❌` (D-04);
  - `## Notas` opcional, ≤ 5 viñetas.

  Cumple I-4, D-01, D-03 y D-04 (AC-3, AC-4, Regla-3). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const L=['<!-- Presupuesto: ≤ 100 líneas.','# Reporte de Implementación: <story_title>','## Ciclo de corrección — ronda {N}','### Archivos fuera de lista blanca','| Fase | Archivo | Origen | Resolución |','**Archivos nuevos:**','- {ruta} ({fase}, {origen})','⚠️ sin evidencia','✓ aplicado','**Lista blanca recibida:**','## DoD IMPLEMENT','## Notas'];process.exit(L.every(x=>s.includes(x))?0:1)"` → código 0
- [x] T005 Comprobar que la tabla de corrección ya no copia `Acción requerida` y que se eliminó la cita final del reporte (D-03, I-4.5; AC-3). Verificación: `grep -cF -e '| # | Archivo:Línea | Dimensión | Acción requerida |' -e 'Los tests deben ejecutarse manualmente para confirmar el resultado final.' skills/story-implement/SKILL.md` → 0
- [x] T006 Añadir a `## Reglas` y al Paso 11b las cinco reglas de redacción de I-4: presupuesto sin omitir filas de hallazgo, de archivo fuera de lista ni de archivo nuevo; remitir por ID; detallar solo lo que falla; no pegar salidas; y no añadir secciones, esta última con la frase «No añadir secciones fuera del contrato del Paso 11b» (AC-3, Regla-3). Verificación: `grep -cF 'No añadir secciones fuera del contrato del Paso 11b' skills/story-implement/SKILL.md` → ≥ 1

## 3. Contrato con los subagentes (I-3)

- [x] T007 Escribir `### Contrato con los subagentes` en `## Reglas` según I-3:
  - tabla `Fase · Campos del bundle y del bloque de contexto · Escribe en` con las filas RED (más `e2e_context` y sus seis claves para el tipo `e2e`) y GREEN / REFACTOR;
  - invocación ADR-0002 en una línea, sin pasar el contexto heredado;
  - una sola plantilla del bloque con `Contexto de invocación:`, una línea `- <campo>: <valor>` por campo y la línea `- Salida esperada en results.json: status, message, files_generated, files_modified`;
  - campos de rework siempre presentes (`null` fuera de rework, `[]` sin viñetas);
  - los dos párrafos `Instrucción de rework (RED): …` e `Instrucción de rework (GREEN/REFACTOR): …` copiados byte a byte, emitidos solo con `$REWORK_MODE = true`;
  - el contrato `results.json` y su unión con `git status --porcelain` en rework.

  Cumple I-3 y D-02 (AC-2, Regla-2). Verificación: `grep -c -e '^### Contrato con los subagentes$' -e 'Contexto de invocación:' skills/story-implement/SKILL.md` → 2
- [x] T008 Reducir los Pasos 3, 4, 9 y 10 a remisiones a I-3, conservando:
  - los acumuladores (`$RED_FILES_GENERATED`, `$RED_FILES_MODIFIED`, `$RED_GENERATORS_INVOKED`, `$GREEN_FILES_GENERATED`, `$GREEN_FILES_MODIFIED`, `$GREEN_LAYERS_OK`, `$REFACTOR_FILES_GENERATED`, `$REFACTOR_FILES_MODIFIED`);
  - los snapshots y la llamada a la Consolidación de alcance al cerrar cada fase;
  - la tabla de prioridad de artefactos del Paso 3 y `testcases.md` como fuente canónica;
  - las tres condiciones válidas de omisión y una línea con los cinco motivos inválidos;
  - todos los mensajes de progreso y error (`[{tipo}] → invocando {skill}...`, `[GREEN/{layer}] → invocando {skill}...`, `[REFACTOR/{layer}] → invocando {skill}...`, `❌ Fase GREEN fallida: …`, `❌ Fase REFACTOR fallida: …`, los `[WARN] Capa …`).

  Cumple I-2 e I-3 (AC-1, AC-2, Regla-1). Verificación: `grep -cF -e '"rework_round": <N | null>' -e '"whitelist": [{ "path": "<ruta>", "note": "<texto libre>" }] | null' skills/story-implement/SKILL.md` → 0
- [x] T009 Eliminar `## Arquitectura de delegación`; su contenido queda en I-3 (I-2; AC-1). Verificación: `grep -c '^## Arquitectura de delegación' skills/story-implement/SKILL.md` → 0

## 4. SKILL.md compactado (C-1)

- [x] T010 Reescribir el frontmatter según I-1: solo `name` y la `description` actual con `>-`, sin `triggers:` (AC-1). Verificación: `grep -c '^triggers:' skills/story-implement/SKILL.md` → 0
- [x] T011 Reescribir la cabecera según I-2:
  - `## Objetivo` en ≤ 5 líneas;
  - `## Parámetros` en una tabla con `{story_id}`, `--auto` y los artefactos de entrada con su obligatoriedad;
  - `## DoD aplicable`, literal;
  - `## Reglas` con la tabla de estados (tres de entrada, transiciones de 0c.4 y 11c, rechazo del resto), las reglas TDD una por línea, `tasks.md` fuera del ciclo TDD y el determinismo del rework.

  Se eliminan «Qué hace / Qué NO hace», Posicionamiento, Filosofía y la nota «Concepto fundamental» (AC-1, Regla-1). Verificación: `grep -cE '^(### Posicionamiento|### Filosofía|\*\*Qué hace este skill|\*\*Qué NO hace este skill|> \*\*Concepto fundamental)' skills/story-implement/SKILL.md` → 0
- [x] T012 Compactar `### Procedimiento — Consolidación de alcance (solo rework)` según I-2 y D-05: se eliminan los ejemplos; quedan snapshots, sin control de versiones, delta, conjuntos, `Rutas permitidas` con la exclusión `solo lectura`, fuera de alcance, origen y las tres ramas con sus bloques literales (AC-1, AC-4, Regla-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const L=['[WARN] Sin control de versiones — el alcance se evalúa solo con el autoinforme de los generators','⚠️ Archivos modificados fuera de la lista blanca ({fase}):','¿Aceptar estos cambios fuera de la lista blanca? (s/n)','🛑 Ciclo TDD detenido en Fase {fase}: cambios fuera de la lista blanca rechazados por el usuario','Revierte con:            git checkout --','archivo(s) fuera de la lista blanca en Fase {fase} — registrados en implement-report.md','solo lectura','confirmado (interactivo)','registrado (--auto)'];process.exit(L.every(x=>s.includes(x))&&!s.includes('**Ejemplo (GREEN')?0:1)"` → código 0
- [x] T013 Compactar los Pasos 0 a 0c.4 según I-2:
  - el bloque `<!-- SDDF-FIXED-LAYOUT: v1 -->` y la línea de `CLI_ROOT` quedan intactos; nunca escribir «invoca» o «ejecuta» seguido de `/skill-preflight`;
  - Paso 0b en tres líneas;
  - 0c.1b es la única explicación de la vía `docs` y conserva sus dos mensajes y «Verificación por tarea»;
  - 0c.2 sin pseudocódigo; el bloque de rechazo se copia byte a byte;
  - 0c.3 conserva la tabla de variables y los cuatro `[WARN]`; la propagación remite a I-3;
  - 0c.4 conserva el bloque de inicio y las reglas de las líneas `Estado`, `Modo` y `Origen`.

  Cumple I-2 (AC-1, AC-4, AC-5, Regla-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const L=['<!-- SDDF-FIXED-LAYOUT: v1 -->','[INFO] Modo de ejecución: ','kind: docs (ADR-0024): vía ligera sin fase RED ni pruebas generadas — se delega en /story-implement-tasks <story_id>','→ Vía ligera completada por /story-implement-tasks — ver <','Verificación por tarea','[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido','[WARN] fix-directives.md sin lista blanca — los generators recibirán whitelist vacía','[WARN] fix-directives.md sin tabla de hallazgos legible — continuando con 0 hallazgo(s)','[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md — se continúa sin modo rework (la única señal de rework es fix-directives.md)','Origen: /story-code-review (code-review-report.md)','Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify','Origen: desconocido','Modo: ciclo TDD completo'];process.exit(L.every(x=>s.includes(x))?0:1)"` → código 0
- [x] T014 Compactar los Pasos 1, 2, 5, 6 (con la validación post-escritura), 6b (con `Lectura de dimensiones`), Pause-1, 7, 8, 9b, Pause-2 y la subsección `Resolución del comando de prueba`: una instrucción por línea; tabla de clasificación, bloques JSON de `red-phase-status.json` y mensajes literales intactos (I-2; AC-1, AC-2, Regla-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const L=['❌ sddf.config.yaml no encontrado','[WARN] No hay test_generators configurados en sddf.config.yaml — Fase RED sin generación de pruebas','⚠️ testcases.md no encontrado — generando pruebas desde story.md y design.md','❌ Artefactos de especificación insuficientes (falta story.md y/o design.md)','tipo sin configurar en verify','command: manual','sin command ni command_template','plantilla sin archivos de prueba','{{test_file_path}}','muévelo a verify.{type}','✅ Tests en estado rojo (fallan correctamente) — tipo: {tipo}','⚠️ Los tests PASAN sin implementación — verificar que los tests sean correctos','❌ Rework sin evidencia: la Fase RED no generó ni modificó archivos de prueba y fix-directives.md contiene hallazgos requirements-coverage (#N, #M)','⚠️ Rework sin tests nuevos: la Fase RED no generó ni modificó archivos de prueba; dimensiones presentes: {lista} — continuando con la Fase GREEN','Lectura de dimensiones','¿Continuar con la Fase GREEN? (s/n)','🛑 Ciclo TDD pausado por el usuario tras Fase RED','❌ Precondición RED no cumplida: red_confirmed es false en red-phase-status.json','❌ Precondición RED no cumplida: rework_evidence es error en red-phase-status.json','❌ implement.code_generators no declarado o vacío en sddf.config.yaml','✅ Fase GREEN exitosa — tipo: {tipo} (tests pasan)','⚠️ testcases.md — casos de tipo {PREFIX} sin marcar: tipo no ejecutado','¿Continuar con la Fase REFACTOR? (s/n)','🛑 Ciclo TDD pausado por el usuario tras Fase GREEN','✅ Fase REFACTOR sin regresiones — tipo: {tipo}','⚠️ Fase REFACTOR introdujo regresiones: {N} tests que pasaban ahora fallan'];process.exit(L.every(x=>s.includes(x))?0:1)"` → código 0
- [x] T015 Compactar 11a, 11c, 11d y 11e: la regla D-7 de 11a, las transiciones de 11c, el algoritmo de 11d por `clave: historias` y token exacto, el bloque JSON de `cycle-status.json` y los dos formatos del resumen final quedan intactos; las reglas comunes, una por línea (I-2; AC-1, AC-2, Regla-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const L=['[INFO] epic.md actualizado: [{story_id}] marcado como completado','/memory-system migrate --from=epic-template-v1','── Ciclo TDD completado automáticamente (--auto) ──','✅ Ciclo TDD completado','→ Ejecuta /story-code-review {story_id}','→ Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}','⚠️ story.md permanece en IMPLEMENT/IN-PROGRESS por criterios DoD con ❌ — resolver antes de continuar','ver implement-report.md › Archivos fuera de lista blanca'];process.exit(L.every(x=>s.includes(x))?0:1)"` → código 0
- [x] T016 Reescribir `## Manejo de errores`: una línea para la vía `docs`, las 45 filas con su mensaje literal y la columna Acción en ≤ 12 palabras (I-2; AC-1, AC-5, Regla-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const a=s.indexOf('\n## Manejo de errores');const b=s.indexOf('\n## ',a+5);const t=s.slice(a,b);process.exit(a>0&&t.split('\n').filter(l=>l.startsWith('| ')).length===46&&t.includes('no está en un estado válido para implementar')?0:1)"` → código 0
- [x] T017 Compactar `## Salida`: una línea por artefacto (código de prueba y producción, `implement-report.md`, `story.md`, `epic.md`, `red-phase-status.json`, `cycle-status.json`, `results.json`), sin la tabla ni la repetición de los pasos; con `kind: docs`, una línea que remite a `story-implement-tasks` (I-2; AC-1). Verificación: `grep -cF '| Artefacto | Ruta | Descripción |' skills/story-implement/SKILL.md` → 0

## 5. Verificación

- [x] T018 Recorrer el inventario de anclas del design.md con `grep -F` sobre C-1: todos los literales presentes; los 28 encabezados de la numeración (Paso 0, 0b, 0c, 0c.1-0c.4, 0c.1b, Pasos 1-11, 6b, 9b, Pause-1, Pause-2, 11a-11e) y las subsecciones `Procedimiento — Consolidación de alcance`, `Resolución del comando de prueba`, `Validación post-escritura — Omisiones inválidas` y `Contrato con los subagentes`; `## DoD aplicable` nombra solo `docs/guardrails/dod-story-implement.md` (V-3; AC-1, AC-4, Regla-1). Verificación: `grep -cE '^#{3,4} (Paso|0c\.|Pause-|11[a-e] )' skills/story-implement/SKILL.md` → 28
- [x] T019 Comprobar que ninguna frase declara preflight automático (V-3; inventario). Verificación: `grep -cE '(invoca|ejecuta)[^.]*skill-preflight' skills/story-implement/SKILL.md` → 0
- [x] T020 Comprobar que el bloque de rechazo de 0c.2 y el bloque de inicio de 0c.4 son idénticos a los de la línea base, `f8020f2a` (HEAD al planificar; el último cambio del skill es `2868f691`) (V-3; AC-4, AC-5, Regla-1). Verificación: `node -e "const cp=require('child_process');const o=cp.execSync('git show f8020f2a:skills/story-implement/SKILL.md').toString();const n=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const b=(s,x,y)=>{const i=s.indexOf(x);return s.slice(i,s.indexOf(y,i)+y.length)};const r=(s)=>b(s,'❌ La historia {story_id} no está en un estado válido para implementar','ejecuta /story-plan {story_id}');const k=(s)=>b(s,'🚀 Iniciando implementación para: {story_id}','← solo en modo rework');process.exit(r(o).length>300&&r(o)===r(n)&&k(o).length>200&&k(o)===k(n)?0:1)"` → código 0
- [x] T021 Comprobar los contratos con los subagentes contra la línea base: cada clave de `red-phase-status.json` y `cycle-status.json`, las seis claves de `e2e_context`, la línea `Salida esperada …` y los dos párrafos `Instrucción de rework` siguen presentes y sin cambios (V-4; AC-2, Regla-2). Verificación: `node -e "const cp=require('child_process');const o=cp.execSync('git show f8020f2a:skills/story-implement/SKILL.md').toString();const n=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8');const line=(t,k)=>{const i=t.indexOf(k);return t.slice(i,t.indexOf('\n',i)).trim()};const K=['story_id','generators_invoked','generators_skipped','files_generated','files_modified','red_confirmed','rework_round','rework_evidence','timestamp','green_confirmed','refactor_confirmed','dod_bloqueado','final_status','out_of_scope_files'].every(k=>n.includes(String.fromCharCode(34)+k+String.fromCharCode(34)+':'));const E=['framework','base_path','features_path','steps_path','pages_path','support_path','testcases_path','fix_directives_path','test_files'].every(k=>n.includes(k));const P=['Instrucción de rework (RED):','Instrucción de rework (GREEN/REFACTOR):','Salida esperada en results.json:'].every(k=>n.includes(line(o,k)));process.exit(K&&E&&P?0:1)"` → código 0
- [x] T022 Medir `SKILL.md`: LF, ≤ 65 361 bytes y descripción ≤ 350 caracteres; registrar la tabla antes / después / variación de bytes y líneas en implement-report.md (V-1, V-2; AC-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-implement/SKILL.md','utf8'); const d=(s.match(/^description:\s*>-?\n((?:  .*\n)+)/m)||[])[1]||''; const len=d.split('\n').map(l=>l.trim()).filter(Boolean).join(' ').length; process.exit(Buffer.byteLength(s)<=65361 && !s.includes('\r') && len>0 && len<=350 ? 0 : 1)"` → código 0
- [x] T023 Comprobar que no cambia ningún test ni ningún caso existente de evals (V-8; AC-1, CS-6). Verificación: `git diff --quiet f8020f2a -- test skills/story-implement/evals/evals.json` → código 0
- [x] T024 Comprobar por bytes que C-1 está en UTF-8 sin BOM ni U+FEFF y en LF (V-9). Verificación: `node -e "const b=require('fs').readFileSync('skills/story-implement/SKILL.md'); process.exit(b.includes(13) || b[0]===0xEF || b.toString('utf8').includes(String.fromCharCode(0xFEFF)) ? 1 : 0)"` → código 0
- [x] T025 Ejecutar el gate completo y las pruebas unitarias (V-8; AC-1). Verificación: `npm run verify:repository && npm test` → código 0
- [x] T026 Reinstalar las copias locales ignoradas para que el resto de la épica y SMOKE-3 usen el skill compactado: `node scripts/cli.js install --target claude-code --force` y `node scripts/cli.js install --target github-copilot --force` (story.md § Notas; Flujos Clave 7). Verificación: `git diff --no-index --quiet skills/story-implement/SKILL.md .claude/skills/story-implement/SKILL.md` → código 0
- [x] T027 Pedir al humano los casos de CNF-1: al menos un camino feliz (p. ej. TC-008 o TC-030) y un error (p. ej. TC-046). Ejecutar `npm run test:eval -- story-implement --only <casos>` y registrar el resultado en verify-report.md. Si el humano incluye TC-030 o TC-032, medir con `wc -l` y `wc -c` el `implement-report.md` de su salida (≤ 100 líneas, < 11 047 B) y anotarlo como simulado; si no, «no medido», con la nota de CR-001: la medición real queda para SMOKE-3 (V-6, V-7; AC-2 a AC-5, CNF-1, CNF-2). Verificación: `node scripts/verify-eval-inventory.js` → código 0
