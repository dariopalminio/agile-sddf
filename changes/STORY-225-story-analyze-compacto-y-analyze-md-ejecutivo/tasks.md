---
alwaysApply: false
type: tasks
id: STORY-225
slug: STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo-tasks
title: "Tasks: story-analyze compacto y analyze.md ejecutivo"
story: STORY-225
design: STORY-225
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-13
related:
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
---

<!-- Referencias -->
[[STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo]]

## 1. Precondición, línea base y referencia

- [x] T001 Comprobar que la guía lean de STORY-223 ya existe en `docs/guides/best-practices-for-skills.md` (dependencia de story.md). Si no existe, detener la historia (Context). Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [x] T002 Medir la línea base de `skills/story-analyze/SKILL.md` y `skills/story-analyze/assets/analyze-report-template.md` con `git ls-files --eol` (`i/lf w/lf`), `wc -c` y `wc -l`, y anotarla para implement-report.md. Se esperan 39 246 B / 784 l y 3 851 B / 117 l (V-1; AC-1). Verificación: `wc -c skills/story-analyze/SKILL.md` → "39246"
- [x] T003 Si `changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` no existe (STORY-224 aún no lo creó), crearlo según STORY-224 I-5: historia de referencia STORY-219 en `d3a1a97d`; versiones de `story-design` (`b17e4737`) y `story-analyze` (`8ee60d0d`); tabla de bytes y líneas (`design.md` 36 426 / 266, `analyze.md` 10 376 / 175, `tasks.md` 17 407 / 80, sin `testcases.md`); comandos de reconstrucción y procedimiento de copia. Sin `slug` en el frontmatter. Si ya existe, solo reutilizarlo (C-4, D-06; CNF-2). Verificación: `grep -c 'd3a1a97d' changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` → ≥ 1

## 2. Plantilla ejecutiva (C-2, C-3)

- [x] T004 Reescribir `skills/story-analyze/assets/analyze-report-template.md` según I-3:
  - frontmatter con las claves actuales (`type: analyze`, `id`, `slug`, `title`, `story`, `design`, `testcases`, `tasks`, `verdict`, `created`, `updated`, `related`) y un único `verdict:`;
  - `[[<slug-historia>]]`, `# Reporte de Coherencia: {story_title}` y, justo después, el único comentario `<!-- Presupuesto: ≤ 100 líneas. … -->`;
  - `## Veredicto` como primer `##`, con `**Veredicto:** \`{verdict}\` — {motivo}` como primera línea de contenido;
  - los 12 encabezados `##` en el orden de I-3 y D-03, con la forma ejecutiva de cada uno: línea de conteo y solo filas `❌`/`⚠️`;
  - el Resumen Ejecutivo con 7 filas, incluida `Cobertura de ACs en testcases.md` (D-05);
  - sin `<!-- Referencias -->` ni comentarios de guía.

  Cumple D-01 a D-05 (AC-2, Regla-2, Regla-3). Verificación: `grep -c '^## ' skills/story-analyze/assets/analyze-report-template.md` → 12
- [x] T005 Comprobar que el presupuesto es el único comentario de la plantilla (I-3; AC-2). Verificación: `grep -c '<!--' skills/story-analyze/assets/analyze-report-template.md` → 1
- [x] T006 [P] Corregir `skills/story-analyze/assets/README.md` para que remita a `assets/analyze-report-template.md`, la plantilla que lee el Paso 7, y al fallback de `## Salida`, en lugar de `docs/templates/analyze-report-template.md`, que no existe (C-3; AC-2). Verificación: `grep -c 'docs/templates/analyze-report-template.md' skills/story-analyze/assets/README.md` → 0

## 3. SKILL.md compactado (C-1)

- [x] T007 Reescribir el frontmatter de `skills/story-analyze/SKILL.md` según I-1: solo `name` y la `description` actual, sin `triggers:` (AC-1). Verificación: `grep -c '^triggers:' skills/story-analyze/SKILL.md` → 0
- [x] T008 Reescribir la cabecera según I-2:
  - `## Objetivo` en ≤ 5 líneas: solo lectura, veredicto y `PLAN/DONE` con `APPROVED`;
  - `## Parámetros` en una tabla con `{story_id}`, `{story_path}`, `--output`, modos manual/Agent y artefactos de entrada con su obligatoriedad, incluido `kind: docs`;
  - `## DoD aplicable`, literal;
  - `## Reglas`, una por línea, con las restricciones y precondiciones actuales más las cinco reglas de I-4.

  Se eliminan Posicionamiento, Qué hace / Qué NO hace, Ciclo de vida, Entrada, Precondiciones y Dependencias (I-2, I-4; AC-1, AC-2, Regla-1, Regla-2). Verificación: `grep -cE '^(### Posicionamiento|### Ciclo de vida|## Entrada|## Precondiciones|## Dependencias)' skills/story-analyze/SKILL.md` → 0
- [x] T009 Compactar los Pasos 0 a 5 (1a-1d, 4b, 5a-5c) con su numeración:
  - el bloque `<!-- SDDF-FIXED-LAYOUT: v1 -->` y la línea de `CLI_ROOT` quedan intactos;
  - nunca escribir «invoca» o «ejecuta» seguido de `/skill-preflight` (inventario);
  - los mensajes y bloques de rechazo del inventario se copian byte a byte;
  - las reglas de exclusiones de la épica (5b, 5c) conservan su contenido.

  Cumple I-2 (AC-1, AC-3, Regla-1). Verificación: `grep -cF -e '<!-- SDDF-FIXED-LAYOUT: v1 -->' -e 'El archivo analyze.md ya existe en: <ruta>' -e '✓ DoD PLAN cargado: <N> criterios encontrados' -e '⚠️ tasks.md no encontrado — las correlaciones tarea↔diseño se omitirán' -e '❌ Análisis rechazado: una historia kind: docs requiere tasks.md' -e '❌ Análisis rechazado: no se encontró ningún artefacto de implementación.' -e '⚠️ No se encontró epic.md para: <parent>' skills/story-analyze/SKILL.md` → ≥ 7
- [x] T010 Compactar la prosa del Paso 6 sin cambiar el contenido de las Correlaciones 1-7, la tabla de severidad A-G, la tabla de Veredicto ni la regla del motivo (Regla-1; AC-1). Verificación: `grep -cE '^#### Correlación [1-7] ' skills/story-analyze/SKILL.md` → 7
- [x] T011 Reescribir los Pasos 7 y 8:
  - el anuncio `✓ Template: <ruta-del-template>  [externo | assets | fallback interno]` queda literal;
  - el Paso 8 conserva el bloque del frontmatter y la regla de `## Veredicto`;
  - el resto del Paso 8 remite a la forma de I-3 y aplica las cinco reglas de I-4 en lugar de la lista por sección.

  Cumple I-3 e I-4 (AC-2, Regla-2, Regla-3). Verificación: `grep -cF -e '[externo | assets | fallback interno]' -e '≤ 100 líneas' skills/story-analyze/SKILL.md` → ≥ 2
- [x] T012 Compactar los Pasos 9 y 10, `### Manejo de errores` y `## Salida`:
  - quedan literales `✓ Análisis guardado: <ruta>/analyze.md (verdict: <VALOR>)`, los bloques del Paso 10 y la tabla de errores;
  - los tres párrafos condicionales del Paso 10 pasan a una tabla `Condición · Valor mostrado`;
  - `### Template de Fallback` contiene el esqueleto de encabezados de I-3, idéntico a C-2 (D-04).

  Cumple I-2 y D-04 (AC-1, AC-3, Regla-1). Verificación: `grep -cF -e '✓ Análisis guardado: <ruta>/analyze.md (verdict: <VALOR>)' -e '⛔ Se encontraron <N> inconsistencias bloqueantes.' -e '✅ Sin inconsistencias bloqueantes.' -e 'Estado story.md: PLAN/DONE ✓' skills/story-analyze/SKILL.md` → ≥ 4
- [x] T013 Comprobar que los encabezados `##` del fallback coinciden en texto y orden con los de C-2 (D-04; AC-2, Regla-3). Verificación: `node -e "const fs=require('fs');const h=(t)=>(t.match(/^## .*/gm)||[]).join('|');const s=fs.readFileSync('skills/story-analyze/SKILL.md','utf8');const f=s.slice(s.indexOf('### Template de Fallback'));process.exit(h(f)===h(fs.readFileSync('skills/story-analyze/assets/analyze-report-template.md','utf8'))?0:1)"` → código 0

## 4. Verificación

- [x] T014 Recorrer el inventario de anclas del design.md con `grep -F` sobre C-1 y C-2:
  - todos los literales están presentes;
  - existen `### Paso 0` a `### Paso 10` y `### Paso 4b`;
  - `## DoD aplicable` nombra solo `docs/guardrails/dod-story-plan.md`.

  Cumple V-3 (AC-1, AC-3, Regla-1). Verificación: `grep -cE '^### Paso ([0-9]|10|4b) ' skills/story-analyze/SKILL.md` → 12
- [x] T015 Comprobar que ninguna frase declara preflight automático (V-3; inventario). Verificación: `grep -cE '(invoca|ejecuta)[^.]*skill-preflight' skills/story-analyze/SKILL.md` → 0
- [x] T016 Medir `SKILL.md`: LF, ≤ 27 472 bytes y descripción ≤ 350 caracteres; registrar la tabla antes/después/variación de C-1 y C-2 en implement-report.md (V-1, V-2; AC-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-analyze/SKILL.md','utf8'); const d=(s.match(/^description:\s*>-?\n((?:  .*\n)+)/m)||[])[1]||''; const len=d.split('\n').map(l=>l.trim()).filter(Boolean).join(' ').length; process.exit(Buffer.byteLength(s)<=27472 && !s.includes('\r') && len>0 && len<=350 ? 0 : 1)"` → código 0
- [x] T017 Comprobar que no cambia ningún test ni ningún caso existente de evals: TC-001 a TC-016 idénticos a `2868f691`; se admiten casos nuevos como TC-017 (V-4, CR-005; AC-1, CS-6). Verificación: `git diff --quiet -- test && node -e "const {execSync}=require('child_process');const b=JSON.parse(execSync('git show 2868f691:skills/story-analyze/evals/evals.json')).cases;const n=require('./skills/story-analyze/evals/evals.json').cases;process.exit(b.every((c,i)=>JSON.stringify(c)===JSON.stringify(n[i]))&&n.length>=b.length?0:1)"` → código 0
- [x] T018 Comprobar que la fila del rechazo sin artefactos de `### Manejo de errores` es idéntica a la de la línea base (V-7; AC-3, Regla-1). Verificación: `git show HEAD:skills/story-analyze/SKILL.md | grep -F 'ambos ausentes' | grep -cxFf - skills/story-analyze/SKILL.md` → 1
- [x] T019 Comprobar por bytes que C-1 a C-4 están en UTF-8 sin BOM ni U+FEFF y en LF (V-9). Verificación: `node -e "for (const f of ['skills/story-analyze/SKILL.md','skills/story-analyze/assets/analyze-report-template.md','skills/story-analyze/assets/README.md','changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md']) { const b=require('fs').readFileSync(f); if (b.includes(13) || b[0]===0xEF || b.toString('utf8').includes(String.fromCharCode(0xFEFF))) process.exit(1) }"` → código 0
- [x] T020 Ejecutar el gate completo y las pruebas unitarias (V-4; AC-1). Verificación: `npm run verify:repository && npm test` → código 0
- [x] T021 Reinstalar las copias locales ignoradas para que V-5 y el resto de la épica usen el skill compactado: `node scripts/cli.js install --target claude-code --force` y `node scripts/cli.js install --target github-copilot --force` (story.md § Notas; Flujos Clave 6). Verificación: `git diff --no-index --quiet skills/story-analyze/SKILL.md .claude/skills/story-analyze/SKILL.md` → código 0
- [x] T022 Comprobar CNF-2 sobre la copia de STORY-219 (D-06, V-5):
  1. Crear `changes/STORY-219-smoke-2-copia/` con `story.md` de `d3a1a97d^` y `design.md` y `tasks.md` de `d3a1a97d` (ruta `changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance/`), con el `slug` de los tres sufijado `-smoke-2-copia`.
  2. Ejecutar `/story-analyze changes/STORY-219-smoke-2-copia`.
  3. Medir `wc -c` ≤ 7 263 (70 % de 10 376) y contar `### INC-… [ERROR]` = 0, como la referencia.
  4. Registrar las cifras en verify-report.md; anotar el aviso de épica archivada (Puntos de Variación). Conservar la copia para T023 y T024.

  Cumple V-5 (CNF-2). Verificación: `node scripts/verify-validation-contract.js --report changes/STORY-219-smoke-2-copia/analyze.md` → código 0
- [x] T023 Comprobar el reporte ejecutivo con un hallazgo (V-6):
  1. Añadir al `## Componentes Afectados` del `design.md` de la copia un componente `C-99` sin tarea.
  2. Ejecutar de nuevo `/story-analyze changes/STORY-219-smoke-2-copia` y elegir `(r) Regenerar`.
  3. Comprobar: `wc -l` ≤ 100; `INC-001 [WARNING]` de tipo C con sus cuatro viñetas; los 12 `##` de I-3 en orden; fuera de `## Resumen Ejecutivo`, ninguna fila `✓` en tablas; ningún `<!--`.
  4. Registrar el resultado en verify-report.md.

  Cumple V-6 (AC-2, Regla-2, Regla-3). Verificación: `node -e "const t=require('fs').readFileSync('changes/STORY-219-smoke-2-copia/analyze.md','utf8');process.exit(t.split('\n').length<=101 && /^### INC-001 \[WARNING\]/m.test(t) && !t.includes('<!--') ? 0 : 1)"` → código 0
- [x] T024 Comprobar el rechazo sin cambios (V-7):
  1. Guardar el hash de `analyze.md` y `story.md` de la copia y borrar su `tasks.md`.
  2. Ejecutar `/story-analyze changes/STORY-219-smoke-2-copia`.
  3. Comprobar que la salida contiene `❌ Análisis rechazado`, `story-testcases` y `story-tasking`, y que ambos hashes no cambian.
  4. Registrar el resultado en verify-report.md y borrar la copia.

  Cumple V-7 (AC-3, Regla-1). Verificación: `test -d changes/STORY-219-smoke-2-copia` → código 1
- [x] T025 Pedir al humano los casos de CNF-1 según CR-002: un camino feliz (TC-006 o TC-010) y un error (TC-002 o TC-011). Ejecutar `npm run test:eval -- story-analyze --only <casos>` y registrar el resultado en verify-report.md (V-8; CNF-1). Verificación: `node scripts/verify-eval-inventory.js` → código 0
