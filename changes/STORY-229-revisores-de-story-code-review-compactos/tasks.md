---
alwaysApply: false
type: tasks
id: STORY-229
slug: STORY-229-revisores-de-story-code-review-compactos-tasks
title: "Tasks: Revisores de story-code-review compactos"
story: STORY-229
design: STORY-229
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-229-revisores-de-story-code-review-compactos
---

<!-- Referencias -->
[[STORY-229-revisores-de-story-code-review-compactos]]

## 1. Precondición y línea base

- [ ] T001 Comprobar que existe la guía lean de STORY-223 en `docs/guides/best-practices-for-skills.md`, de la que depende story.md. Si no existe, detener la historia. Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [ ] T002 Medir la línea base de los cuatro agentes y anotarla para implement-report.md (Flujos Clave 1; AC-1):
  - `git ls-files --eol`: `i/lf w/lf`;
  - `wc -c` y `wc -l` por archivo: `integration` 10 235 B / 156 l, `product-owner` 9 736 / 150, `security` 12 136 / 207, `tech-lead` 8 853 / 124.

  Verificación: `cat skills/story-code-review/agents/*.agent.md | wc -c` → 40960
- [ ] T003 Copiar los cuatro originales a `.tmp/story-229/baseline/`, que no se versiona. Sirven de referencia para T011, T012 y la revisión de AC-2 (Flujos Clave 1; D-03, CR-002). Verificación: `cat .tmp/story-229/baseline/*.agent.md | wc -c` → 40960

## 2. Secciones compartidas (C-1)

- [ ] T004 Redactar la `## Guía de revisión (REVIEW.md)` canónica según I-2 y pegarla, byte a byte, en los cuatro agentes (D-01; AC-1, AC-3, Regla-1, Regla-2). Debe conservar:
  - las cuatro reglas;
  - «Qué es «Importante» aquí», «Tope de Minor», «No reportar» y «Verificar siempre»;
  - la asignación al Tech-Lead-Reviewer;
  - la precedencia;
  - los cuatro valores de severidad.

  La sección ocupa ≤ 700 B y la sigue un encabezado `## `. Verificación: `node --test test/story-code-review-review-md.test.js && node -e "const f=require('fs');const d='skills/story-code-review/agents/';process.exit(f.readdirSync(d).every(n=>{const t=f.readFileSync(d+n,'utf8');const a=t.indexOf('\n## Guía de revisión (REVIEW.md)\n');return a>=0&&Buffer.byteLength(t.slice(a,t.indexOf('\n## ',a+5)))<=700})?0:1)"` → código 0
- [ ] T005 Redactar la `## Evidencia de hallazgos bloqueantes` canónica según I-3 y pegarla, byte a byte, en los cuatro agentes (D-01; AC-1, AC-3, Regla-1). Debe conservar:
  - `Archivo:Línea` válido, con sus ejemplos y exclusiones;
  - la ubicación entre paréntesis en la primera celda;
  - `Fallo: <entrada o estado de partida> → <resultado erróneo observable>`;
  - `no verificado`;
  - que los `LOW` no necesitan escenario.

  La sección ocupa ≤ 750 B y la sigue `## Output requerido`. Verificación: `node --test test/story-code-review-evidence-dedup.test.js && node -e "const f=require('fs');const d='skills/story-code-review/agents/';process.exit(f.readdirSync(d).every(n=>{const t=f.readFileSync(d+n,'utf8');const a=t.indexOf('\n## Evidencia de hallazgos bloqueantes\n');const b=t.indexOf('\n## ',a+5);return a>=0&&Buffer.byteLength(t.slice(a,b))<=750&&t.startsWith('\n## Output requerido',b)})?0:1)"` → código 0

## 3. Revisores compactados (C-2 a C-5)

- [ ] T006 [P] Compactar `tech-lead-reviewer.agent.md` según I-1 e I-5 (C-2; AC-1, AC-2, Regla-2):
  - `description` en una o dos líneas;
  - contexto en viñetas cortas;
  - lecturas numeradas y criterios en una línea por grupo: calidad y legibilidad; código muerto como `LOW` con «Confirmar con el autor si puede eliminarse»; seguridad básica; performance con `N+1`; DoD; disciplina de dependencias con `MEDIUM` «Dependencia nueva '<paquete>' sin justificación de necesidad»;
  - `Estándar de aprobación` en ≤ 2 frases;
  - severidades en viñetas (D-04);
  - bloque del informe sin la fila placeholder `LOW`;
  - tabla `Caso · Qué escribir`;
  - reglas comunes, con la regla de orden una sola vez.

  Verificación: `node -e "const t=require('fs').readFileSync('skills/story-code-review/agents/tech-lead-reviewer.agent.md','utf8');const L=['output: .tmp/story-code-review/{story_id}/tech-lead-report.md','role: Inspector de Código','dimension: code-quality','Invocado exclusivamente por el orquestador story-code-review','## Contexto recibido del orquestador','## Estándar de aprobación','\$REVIEW_PATH','# Informe: Calidad de Código','## Hallazgos','| Severidad | Archivo:Línea | Descripción | Recomendación |','status: approved | needs-changes','max-severity: HIGH | MEDIUM | LOW | ninguna','Sin hallazgos de calidad de código','N+1','sin justificación de necesidad','Confirmar con el autor si puede eliminarse'];process.exit(L.every(x=>t.includes(x))&&!t.includes('path/file.ts:10')?0:1)"` → código 0
- [ ] T007 [P] Compactar `product-owner-reviewer.agent.md` según I-1 e I-5 (C-3; AC-1, AC-2, Regla-2):
  - lecturas numeradas con las condiciones `$IMPL_REPORT_AVAILABLE` y `$TESTCASES_AVAILABLE`;
  - criterios de cobertura de escenarios (`Dado`/`Cuando`/`Entonces`, completitud, comportamiento observable) y de `testcases.md` (`Ref: AC-N`, E2E o IT, sin `[!]` en «Test Cases Progress»), en una línea por grupo;
  - las dos escalas de severidad en viñetas;
  - bloque del informe sin comentarios `<!-- -->`;
  - tabla `Caso · Qué escribir` con las dos filas de vacío y las dos notas `ℹ️`;
  - reglas comunes y «La severidad máxima considera» las dos tablas.

  Verificación: `node -e "const t=require('fs').readFileSync('skills/story-code-review/agents/product-owner-reviewer.agent.md','utf8');const L=['output: .tmp/story-code-review/{story_id}/product-owner-report.md','role: Guardián de Requisitos','dimension: requirements-coverage','Invocado exclusivamente por el orquestador story-code-review','## Contexto recibido del orquestador','## Estándar de aprobación','\$IMPL_REPORT_AVAILABLE','\$TESTCASES_AVAILABLE','# Informe: Cobertura de Requisitos','## Hallazgos — Cobertura de escenarios en tests','## Hallazgos — Cobertura en testcases.md','| Severidad | AC / Escenario | Descripción | Recomendación |','Todos los escenarios Gherkin cubiertos','Todos los ACs cubiertos en testcases.md','ℹ️ testcases.md no encontrado — análisis de cobertura de test cases omitido.','ℹ️ implement-report.md no encontrado — análisis de archivos de test omitido. Se verificó cobertura solo desde los escenarios Gherkin de story.md.','Test Cases Progress','La severidad máxima considera'];process.exit(L.every(x=>t.includes(x))&&!t.includes('<!--')?0:1)"` → código 0
- [ ] T008 [P] Compactar `integration-reviewer.agent.md` según I-1 e I-5 (C-4; AC-1, AC-2, Regla-2):
  - lecturas numeradas con la alternativa sin `implement-report.md`;
  - criterios de conformidad estructural, contratos de interfaz, principios (con «Qué es «Importante» aquí» de `REVIEW.md`), convenciones y trazabilidad `Ref: D-N`, en una línea por grupo;
  - las dos escalas de severidad en viñetas;
  - bloque del informe sin comentarios `<!-- -->`;
  - tabla `Caso · Qué escribir` con las dos filas de vacío y las dos notas `ℹ️`;
  - reglas comunes y «La severidad máxima considera» las dos tablas.

  Verificación: `node -e "const t=require('fs').readFileSync('skills/story-code-review/agents/integration-reviewer.agent.md','utf8');const L=['output: .tmp/story-code-review/{story_id}/integration-report.md','role: Inspector de Integración','dimension: integration-architecture','Invocado exclusivamente por el orquestador story-code-review','## Contexto recibido del orquestador','## Estándar de aprobación','\$IMPL_REPORT_AVAILABLE','\$TESTCASES_AVAILABLE','# Informe: Integración y Arquitectura','## Hallazgos — Conformidad estructural','## Hallazgos — Trazabilidad de diseño en testcases.md','| Severidad | Test Case ID | Descripción | Recomendación |','Arquitectura consistente con design.md','Trazabilidad de diseño correcta en testcases.md','ℹ️ testcases.md no encontrado — análisis de trazabilidad de diseño omitido.','ℹ️ implement-report.md no encontrado — conformidad verificada desde design.md y código fuente directamente.','Ref: D-N','La severidad máxima considera'];process.exit(L.every(x=>t.includes(x))&&!t.includes('<!--')?0:1)"` → código 0
- [ ] T009 [P] Compactar `security-reviewer.agent.md` según I-1, I-4 e I-5 (C-5; AC-1, AC-2, Regla-2):
  - Pasos 1-4 con sus títulos y sin separadores `---`;
  - prohibiciones (`git diff`, invocar el skill de seguridad, ejecutar el código), cada una en un solo lugar;
  - el bloque `### SEC-NNN` en una línea con sus campos;
  - las filas `BASE-0N` y de normalización, byte a byte;
  - bloque del informe intacto;
  - tabla `Caso · Qué escribir` con la fila de vacío, la línea `baseline embebido` y la nota `⏭️`;
  - reglas comunes.

  Verificación: `node -e "const t=require('fs').readFileSync('skills/story-code-review/agents/security-reviewer.agent.md','utf8');const L=['output: .tmp/story-code-review/{story_id}/security-report.md','role: Auditor de Seguridad','dimension: security','Invocado exclusivamente por el orquestador story-code-review','## Contexto recibido del orquestador','## Estándar de aprobación','\$REPO_PATH','\$IMPL_FILES','\$SCOPE_FILES','\$CHECKLIST_SOURCES','scope: no-resuelto','docs/guardrails/gr-*security*.md','security-audit/assets/security-checklist.md','.claude/skills/','.agents/skills/','.github/skills/','(error|warn)','**Condición:**','**Patrones de detección:**','BASE-01','BASE-08','# Informe: Seguridad','## Fuentes de checklist','| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |','checklist-sources: [<rutas usadas> | baseline-embebido]','rules-evaluated: <N>','Sin hallazgos de seguridad','- baseline embebido (checklist de seguridad no encontrado en el contexto de ejecución)','⏭️ Sin archivos fuente resueltos — auditoría de seguridad omitida.'];process.exit(L.every(x=>t.includes(x))&&t.split('\n').filter(l=>l==='---').length===4?0:1)"` → código 0

## 4. Verificación

- [ ] T010 Ejecutar las pruebas que leen los agentes: secciones idénticas, filas de ejemplo con `Fallo:`, `$REVIEW_PATH`, regla de orden y rutas de `output:` (V-2; AC-1, AC-3, Regla-1). Verificación: `node --test test/story-code-review-evidence-dedup.test.js test/story-code-review-review-md.test.js test/story-code-review-low-noise.test.js test/story-code-review-paths.test.js` → código 0
- [ ] T011 Comprobar que `name`, `role`, `dimension` y `output` de cada agente no cambian frente a `.tmp/story-229/baseline/` (V-3; AC-2, Regla-2). Verificación: `node -e "const f=require('fs');const d='skills/story-code-review/agents/';const k=s=>s.split('\n').filter(l=>/^(name|role|dimension|output):/.test(l)).join('|');process.exit(f.readdirSync(d).every(n=>k(f.readFileSync(d+n,'utf8'))===k(f.readFileSync('.tmp/story-229/baseline/'+n,'utf8')))?0:1)"` → código 0
- [ ] T012 Comparar los criterios con la línea base (V-4; AC-2, Regla-2):
  - listar, por agente, cada criterio, severidad y umbral de `Estándar de aprobación` de `.tmp/story-229/baseline/`;
  - marcar dónde quedó cada uno en el agente compactado;
  - registrar la tabla en implement-report.md;
  - si un criterio desaparece, restaurarlo.

  Las ocho filas `BASE-0N` y las tres de normalización son idénticas a la línea base. Verificación: `node -e "const f=require('fs');const b=f.readFileSync('.tmp/story-229/baseline/security-reviewer.agent.md','utf8').split('\n').filter(l=>/^\| \x60(BASE-0|CRITICAL|MEDIUM|LOW)/.test(l));const t=f.readFileSync('skills/story-code-review/agents/security-reviewer.agent.md','utf8');process.exit(b.length===11&&b.every(l=>t.includes(l))?0:1)"` → código 0
- [ ] T013 Medir los cuatro agentes con `git ls-files --eol` (`i/lf w/lf`), `wc -c` y `wc -l`. Registrar en implement-report.md la tabla antes / después / variación por agente y del total, con su aporte a CS-3 (≤ 31 962 B junto con `qa-engineer.agent.md`). Si el total supera 28 672 B, seguir recortando prosa fuera del inventario (V-1; AC-1). Verificación: `node -e "const f=require('fs');const d='skills/story-code-review/agents/';let s=0;for(const n of f.readdirSync(d))s+=f.statSync(d+n).size;process.exit(s<=28672?0:1)"` → código 0
- [ ] T014 Comprobar por bytes que los cuatro agentes están en UTF-8, sin BOM, sin U+FEFF y sin CR (V-9). Verificación: `node -e "const f=require('fs');const d='skills/story-code-review/agents/';process.exit(f.readdirSync(d).some(n=>{const b=f.readFileSync(d+n);return b.includes(13)||b[0]===0xEF||b.toString('utf8').includes(String.fromCharCode(0xFEFF))})?1:0)"` → código 0
- [ ] T015 Probar que la divergencia se detecta (D-05, V-6; AC-3). El comando trabaja sobre una copia del skill y del test en el directorio temporal del sistema, cambia `src/auth.js:42` en la sección de evidencia de `integration-reviewer.agent.md` y ejecuta el test. Este debe salir con un código distinto de 0 y nombrar `integration-reviewer.agent.md difiere`. El árbol de trabajo no se toca. Registrar en implement-report.md el código de salida y el mensaje. Verificación: `node -e "const f=require('fs'),p=require('path'),o=require('os'),c=require('child_process');const t=f.mkdtempSync(p.join(o.tmpdir(),'s229-'));f.cpSync('skills/story-code-review',p.join(t,'skills/story-code-review'),{recursive:true});f.mkdirSync(p.join(t,'test'));f.copyFileSync('test/story-code-review-evidence-dedup.test.js',p.join(t,'test/x.test.js'));const a=p.join(t,'skills/story-code-review/agents/integration-reviewer.agent.md');f.writeFileSync(a,f.readFileSync(a,'utf8').replace('src/auth.js:42','src/auth.js:43'));const r=c.spawnSync(process.execPath,['--test',p.join(t,'test/x.test.js')],{encoding:'utf8'});f.rmSync(t,{recursive:true,force:true});process.exit(r.status!==0&&(r.stdout+r.stderr).includes('integration-reviewer.agent.md difiere')?0:1)"` → código 0
- [ ] T016 Comprobar que no cambia ningún test ni ningún caso de `evals.json`. Después, ejecutar el gate completo y las pruebas unitarias (V-5; AC-1, CS-6). Verificación: `git diff --quiet f8020f2a -- test skills/story-code-review/evals/evals.json && npm run verify:repository && npm test` → código 0

## Después de IMPLEMENT/DONE (fuera del ejecutor)

Procedimiento de AC-2 (Flujos Clave «Revisión con referencia», D-03, CR-001, CR-002). Lo sigue quien lanza la revisión. No son tareas de `/story-implement-tasks`, porque `/story-code-review` exige `IMPLEMENT/DONE`.

1. Comprobar con `cmp` que `.claude/skills/story-code-review/agents/` es idéntico a `.tmp/story-229/baseline/`. Si no lo es, copiar los originales sobre la copia instalada.
2. Ejecutar `/story-code-review STORY-229`. Es la referencia, hecha con los revisores originales.
3. Mover a `.tmp/story-229/reference/`:
   - `code-review-report.md`;
   - `fix-directives.md` y `code-review-lows.json`, si existen;
   - los cuatro informes de `.tmp/story-code-review/STORY-229/`.
4. Devolver `story.md` a `status: IMPLEMENT` / `substatus: DONE`.
5. Reinstalar los revisores compactados con `node scripts/cli.js install --target claude-code --force` y `node scripts/cli.js install --target github-copilot --force`.
6. Ejecutar `/story-code-review STORY-229`. Es la revisión oficial.
7. En `/story-verify`, registrar en verify-report.md:
   - V-7: mismas claves de frontmatter y encabezados `##` en los cuatro informes, y el mismo `verdict` que la referencia;
   - V-8: los evals con `--only` que elija el humano (CNF-1).
