---
alwaysApply: false
type: tasks
id: STORY-224
slug: STORY-224-story-design-compacto-y-design-md-acotado-tasks
title: "Tasks: story-design compacto y design.md acotado"
story: STORY-224
design: STORY-224
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-224-story-design-compacto-y-design-md-acotado
---

<!-- Referencias -->
[[STORY-224-story-design-compacto-y-design-md-acotado]]

## 1. Precondición, línea base y referencia

- [x] T001 Comprobar que la guía lean de STORY-223 ya existe en `docs/guides/best-practices-for-skills.md`, porque es la dependencia de story.md. Si no existe, detener la historia (Context). Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [x] T002 Medir la línea base de `skills/story-design/SKILL.md` y `skills/story-design/assets/design-template.md` con `git ls-files --eol` (`i/lf w/lf`), `wc -c` y `wc -l`, y anotarla para implement-report.md. Se esperan 24 324 B / 561 l y 1 011 B / 40 l (V-1; AC-1). Verificación: `wc -c skills/story-design/SKILL.md` → "24324"
- [x] T003 Si `changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` no existe (STORY-225 aún no lo creó), crearlo según I-5 y D-06. Contenido:
  - la historia de referencia (STORY-219, en `d3a1a97d`);
  - las versiones de `story-design` (`b17e4737`) y `story-analyze` (`8ee60d0d`);
  - la tabla de bytes y líneas, obtenida con `git show d3a1a97d:changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance/<artefacto> | wc -c -l`: `design.md` 36 426 / 266, `analyze.md` 10 376 / 175, `tasks.md` 17 407 / 80, sin `testcases.md`;
  - los comandos de reconstrucción;
  - el procedimiento de copia en `changes/STORY-219-smoke-2-copia/`, con slug sufijado, ruta explícita y borrado tras medir.

  El archivo no lleva `slug` en el frontmatter (C-4, I-5, D-06; CNF-2). Verificación: `grep -c 'd3a1a97d' changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md` → ≥ 1

## 2. Plantilla acotada (C-2, C-3)

- [x] T004 Reescribir `skills/story-design/assets/design-template.md` según I-3:
  - frontmatter con `alwaysApply`, `type: design`, `id`, `slug`, `title`, `story`, `parent`, `created`, `updated` y `related`, sin `status`, `substatus` ni `date`;
  - un único comentario `<!-- Presupuesto: ≤ 200 líneas. … -->` tras el frontmatter;
  - la línea `[[<slug-historia>]]`;
  - los encabezados, en orden: `## Context`, `## Componentes Afectados` (tabla `# · Componente · Acción · Ubicación · Satisface`), `## Interfaces` (`### I-N — … // satisface: AC-n`), `## Flujos Clave`, `## Puntos de Variación y Fallos`, `## Decisions` (`### D-N — … // satisface: AC-n`, `Elegida:` y `Alternativa: … — Descartada porque …`), `## Decisiones de Complejidad Justificada`, `## Contratos de Verificación` (filas `V-N`), `## Risks / Trade-offs` y `## Registro de Cambios (CR)`;
  - sin `## Goals / Non-Goals`, sin `## Open Questions` y sin más comentarios de guía.

  Cumple D-01, D-02 y D-05 (AC-2, Regla-2, Regla-3). Verificación: `grep -c '^## ' skills/story-design/assets/design-template.md` → 10
- [x] T005 [P] Corregir `skills/story-design/assets/README.md` para que remita a `assets/design-template.md`, la plantilla que lee el skill, en lugar de `docs/templates/design-template.md`, que no existe (C-3; AC-2). Verificación: `grep -c 'docs/templates/design-template.md' skills/story-design/assets/README.md` → 0

## 3. SKILL.md compactado (C-1)

- [x] T006 Reescribir el frontmatter de `skills/story-design/SKILL.md` según I-1: solo `name` y `description`. La descripción tiene ≤ 350 caracteres, conserva las cinco frases de invocación y no tiene `triggers:` (AC-1). Verificación: `grep -c '^triggers:' skills/story-design/SKILL.md` → 0
- [x] T007 Reescribir la cabecera según I-2:
  - `## Objetivo` en ≤ 5 líneas, con la regla de suficiencia;
  - `## Parámetros` en una tabla con `{story_id}`, `{story_path}`, `--template`, `--output` y los modos manual/Agent, que absorbe Entrada, Precondiciones y Dependencias;
  - `## DoD aplicable`, literal;
  - `## Reglas`, una por línea, con las restricciones actuales más las cuatro reglas de I-4: presupuesto de 200 líneas, remisión por ID, no copiar la plantilla y conservar encabezados y `// satisface: AC-n`.

  Se eliminan `### Posicionamiento` y «Qué hace / Qué NO hace» (I-2, I-4; AC-1, AC-2, Regla-1, Regla-2). Verificación: `grep -c '^### Posicionamiento' skills/story-design/SKILL.md` → 0
- [x] T008 Compactar los Pasos 0 a 5 y el 3b, con su numeración:
  - el bloque `<!-- SDDF-FIXED-LAYOUT: v1 -->` queda intacto;
  - los mensajes del inventario (resolución, template, `design.md ya existe` con `(r) Regenerar` y `(n) No modificar`, avisos de constitución, DoD y `sddf.config.yaml`, `[OK] Contexto enriquecido…`) se copian byte a byte;
  - el Paso 5 incluye las reglas de I-4 y el frontmatter de I-3.

  Cumple I-2 e I-4 (AC-1, AC-2, AC-3, Regla-1). Verificación: `grep -cF -e '<!-- SDDF-FIXED-LAYOUT: v1 -->' -e 'El archivo design.md ya existe en: <ruta>' -e '(r) Regenerar' -e '(n) No modificar' -e '[externo | fallback interno]' -e '/sddf-constitution' skills/story-design/SKILL.md` → ≥ 6
- [x] T009 Fundir P1–P12 y la checklist del Paso 6 en una sola tabla de 12 filas (`Principio · Se comprueba que · Señal de fallo`) que el Paso 6 recorre. Ningún criterio se pierde (D-03; AC-1, Regla-1). Verificación: `grep -cE '^\| P(1[0-2]|[1-9]) ' skills/story-design/SKILL.md` → 12
- [x] T010 Compactar los Pasos 7 a 9, `### Manejo de errores` y `## Salida`:
  - el formato `### CR-001` del Paso 7 se conserva;
  - el Paso 8 aplica el presupuesto de I-4 en lugar del aviso de 1000 líneas;
  - el resumen del Paso 9 (`✔ Checklist de principios`) y la tabla de errores quedan literales;
  - `## Salida` contiene el fallback como esqueleto de encabezados idéntico a C-2 (D-04).

  Cumple I-2, I-4 y D-04 (AC-1, AC-2, AC-3, Regla-1). Verificación: `grep -cF -e '❌ No se encontró la historia {story_id} en changes/' -e '❌ No se encontró story.md en: <ruta>' -e '✔ Checklist de principios' -e '### CR-001' skills/story-design/SKILL.md` → ≥ 4
- [x] T011 Comprobar que los encabezados `##` del fallback de `## Salida` coinciden en texto y orden con los de C-2 (D-04; AC-2, Regla-3). Verificación: `grep -c '^## Puntos de Variación y Fallos$' skills/story-design/SKILL.md` → 1

## 4. Verificación

- [x] T012 Recorrer el inventario de anclas del design.md con `grep -F` sobre `skills/story-design/SKILL.md`:
  - todos los literales están presentes;
  - existen `### Paso 0` a `### Paso 9` y `### Paso 3b`;
  - `## DoD aplicable` nombra solo `docs/guardrails/dod-story-plan.md`.

  Cumple V-3 (AC-1, AC-3, Regla-1). Verificación: `grep -cE '^### Paso ([0-9]|3b) ' skills/story-design/SKILL.md` → 11
- [x] T013 Medir `SKILL.md`: LF, ≤ 17 026 bytes, < 500 líneas y descripción ≤ 350 caracteres, y registrar la tabla antes/después/variación en implement-report.md (V-1, V-2; AC-1). Verificación: `node -e "const s=require('fs').readFileSync('skills/story-design/SKILL.md','utf8'); const d=(s.match(/^description:\s*>-?\n((?:  .*\n)+)/m)||[])[1]||''; const len=d.split('\n').map(l=>l.trim()).filter(Boolean).join(' ').length; process.exit(Buffer.byteLength(s)<=17026 && s.split('\n').length<500 && len>0 && len<=350 ? 0 : 1)"` → código 0
- [x] T014 Comprobar que no cambia ningún test ni ningún caso existente de evals (V-4; AC-1, CS-6). Verificación: `git diff --quiet -- test skills/story-design/evals/evals.json` → código 0
- [x] T015 Comprobar por bytes que C-1 a C-4 están en UTF-8 sin BOM ni U+FEFF y en LF (V-10). Verificación: `node -e "for (const f of ['skills/story-design/SKILL.md','skills/story-design/assets/design-template.md','skills/story-design/assets/README.md','changes/EPIC-034-compactar-skills-criticos-y-reportes/smoke-2-reference.md']) { const b=require('fs').readFileSync(f); if (b.includes(13) || b[0]===0xEF || b.toString('utf8').includes(String.fromCharCode(0xFEFF))) process.exit(1) }"` → código 0
- [x] T016 Ejecutar el gate completo y las pruebas unitarias (V-4; AC-1). Verificación: `npm run verify:repository && npm test` → código 0
- [x] T017 Reinstalar las copias locales ignoradas para que V-5 y el resto de la épica usen el skill compactado: `node scripts/cli.js install --target claude-code --force` y `node scripts/cli.js install --target github-copilot --force` (story.md § Notas; Flujos Clave 6). Verificación: `git diff --no-index --quiet skills/story-design/SKILL.md .claude/skills/story-design/SKILL.md` → código 0
- [x] T018 Comprobar CNF-2 y AC-2 sobre la copia de STORY-219 (D-06):
  1. Crear `changes/STORY-219-smoke-2-copia/story.md` desde `git show d3a1a97d^:changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance/story.md`, con el `slug` sufijado `-smoke-2-copia`.
  2. Ejecutar `/story-design changes/STORY-219-smoke-2-copia`.
  3. Medir: `wc -c` ≤ 25 498 (V-5) y `wc -l` ≤ 200.
  4. Comprobar los diez encabezados `##` de I-3 en orden, con `### D-` y `satisface: AC-` presentes (V-6).
  5. Comprobar que no hay ningún `<!--`, ninguna línea Gherkin y ninguna línea ≥ 40 caracteres de story.md copiada (V-7).
  6. Registrar las cifras en verify-report.md y borrar la copia.

  Cumple V-5, V-6 y V-7 (AC-2, Regla-2, Regla-3, CNF-2). Verificación: `test -d changes/STORY-219-smoke-2-copia` → código 1
- [x] T019 Pedir al humano los casos de CNF-1 según CR-001: un camino feliz (TC-004, o TC-001 aceptando su fallo previo) y TC-003 como error. Ejecutar `npm run test:eval -- story-design --only <casos>` y registrar el resultado en verify-report.md (V-8; CNF-1, AC-3). Verificación: `node scripts/verify-eval-inventory.js` → código 0 — consultado el 2026-12-12: el humano elige los casos y corre los evals; el resultado va a verify-report.md
- [x] T020 Comprobar que la fila de story.md ausente de `### Manejo de errores` es idéntica a la de la línea base (V-9; AC-3). Verificación: `git show HEAD:skills/story-design/SKILL.md | grep -F "ausente en el directorio" | grep -cxFf - skills/story-design/SKILL.md` → 1
