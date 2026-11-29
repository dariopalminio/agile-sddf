---
alwaysApply: false
type: tasks
id: STORY-204
slug: STORY-204-aviso-de-sobre-desglose-en-epic-analyze-tasks
title: "Tasks: Aviso de sobre-desglose en epic-analyze"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-204
design: STORY-204
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-204-aviso-de-sobre-desglose-en-epic-analyze
---

<!-- Referencias -->
[[STORY-204-aviso-de-sobre-desglose-en-epic-analyze]]

Los comandos se ejecutan desde `REPO_ROOT`. Las referencias D-n, F-n y «contrato n» remiten a `design.md`. Las rutas
`SKILL.md`, `evals.json` y `README.md` sin prefijo son las de `skills/epic-analyze/`. Esta historia no cambia el
template del reporte, `epic-refine` ni ningún script (D-7).

## 1. Evals primero (CNF-1)

- [ ] T001 En `skills/epic-analyze/evals/evals.json`, añadir TC-039 `archivo-compartido-des-01-precede-a-int-05` (AC-1) con la fixture, los `contains` y los `not_contains` de la tabla de D-9. Seguir la forma de TC-029: `epic_md_lines` con la F1 `- Exportar CSV: exporta el listado.` en la línea 20, `stories[].body_lines` numeradas con `` - **Archivos de cambio:** `skills/listado/SKILL.md` `` en la línea 10 de las dos historias, una mención E1 del criterio de salida y de `SMOKE-1`, `stories_note`, `templates`, `today` y `threshold: 1`. La `description` empieza por `[STORY-204 AC-1]`. No tocar TC-001…TC-038. Verificación: `node -e "const c=require('./skills/epic-analyze/evals/evals.json').cases;const t=c.find(x=>x.id==='TC-039');process.exit(t&&t.expected.contains.includes('H-001 [WARNING] — DES-01')?0:1)"` → código `0`. // AC-1, Regla-3
- [ ] T002 En `evals.json`, añadir TC-040 `indice-y-referencias-de-contexto-sin-des` (AC-2) según D-9. STORY-201 declara `` `docs/index.md`, `skills/alta/SKILL.md` `` y STORY-202 `` `docs/index.md`, `skills/baja/SKILL.md` ``. Ambas citan `skills/listado/SKILL.md` en un paso `Entonces` de su `### AC-1`. STORY-203 no tiene la línea y cita esa ruta en `## 🔗 Notas adicionales`. Las tres cubren el contrato por E1 y están en el índice como F2. `contains`: `verdict: APPROVED`, `warnings: 0`, `Sin hallazgos.`; `not_contains`: `DES-01`, `INT-0`, `SAL-0`, `MAD-0`. La `description` empieza por `[STORY-204 AC-2]`. Depende de T001. Verificación: `node -e` que localiza TC-040 y comprueba que `expected.not_contains` incluye `DES-01` → código `0`. // AC-2, Regla-2
- [ ] T003 En `evals.json`, añadir TC-041 `tres-historias-un-solo-des-01` y TC-042 `archivadas-no-cuentan-para-des` (las dos filas de AC-3) según D-9. En TC-042, STORY-201 y STORY-202 están en `changes/archive/2026-10-01-STORY-201-listar-clientes/story.md` y `changes/archive/2026-10-01-STORY-202-filtrar-clientes/story.md`, con `COMPLETED/DONE` y F3 en el índice. STORY-203 sigue activa en `changes/STORY-203-ordenar-clientes/story.md`. Las `description` empiezan por `[STORY-204 AC-3]`. Depende de T002. Verificación: `node -e` que comprueba que TC-041 contiene `warnings: 1` y no contiene `H-002`, y que TC-042 no contiene `DES-01` → código `0`. // AC-3, Regla-1
- [ ] T004 En `evals.json`, subir `version` de `1.7.0` a `1.8.0` y añadir al final de `description` la frase de D-9 («desde STORY-204 añade la familia DES …»). Depende de T003. Verificación: `node -e "const j=require('./skills/epic-analyze/evals/evals.json');const ids=j.cases.map(c=>c.id);process.exit(j.version==='1.8.0'&&ids.length===42&&new Set(ids).size===42&&ids[41]==='TC-042'&&j.description.includes('STORY-204')?0:1)"` → código `0`. // CNF-1

## 2. `SKILL.md`: Paso 5d (familia DES)

- [ ] T005 En `SKILL.md`, añadir `### Paso 5d — Superficie de cambio (familia DES)` entre el final del Paso 5c (tras el párrafo «Una historia puede tener a la vez MAD-01…») y `### Paso 6 — Veredicto`. Su introducción indica el propósito (avisar del sobre-desglose antes de planificar, ADR-0024) y que usa el universo del Paso 4.6 sin recalcularlo. Después, el apartado **1. Historias elegibles** de D-4, punto 1: universo sin archivadas en `changes/archive/`, y las historias con INT-02/INT-04 sí cuentan. Depende de T004. Verificación: `grep -c -F "### Paso 5d — Superficie de cambio (familia DES)" skills/epic-analyze/SKILL.md` → `1`, y la línea aparece después de `### Paso 5c` y antes de `### Paso 6` (`grep -n "^### Paso 5c\|^### Paso 5d\|^### Paso 6" skills/epic-analyze/SKILL.md` en ese orden). // AC-3 (Regla-1)
- [ ] T006 En el Paso 5d, añadir **2. La línea `Archivos de cambio`** con la regla de D-2. Es una línea de nivel superior que empieza literalmente por `- **Archivos de cambio:**`, fuera de bloques de código, del frontmatter y de una sección `##` cuyo título empiece por `🚫 Fuera de alcance` o `Fuera de alcance`. Cuenta la primera. Cada línea adicional genera la nota de D-2. Una historia sin la línea no aporta rutas, hallazgos ni notas. Depende de T005. Verificación: `grep -c -F -- "- **Archivos de cambio:**" skills/epic-analyze/SKILL.md` → ≥ `1`; `grep -c -F "línea Archivos de cambio repetida; solo cuenta la primera" skills/epic-analyze/SKILL.md` → `1`. // AC-2 (Regla-2)
- [ ] T007 En el Paso 5d, añadir **3. Rutas que cuentan** con la tabla de D-3: segmentos entre backticks, recorte de espacios e igualdad literal con distinción de mayúsculas. Los archivos índice `docs/index.md`, `docs/decisions/README.md` y `CHANGELOG.md` y los artefactos propios `changes/<STORY-NNN>-` no cuentan. Las rutas vacías, con glob, absolutas o con `..` generan la nota de D-3. Las repetidas cuentan una vez. Depende de T006. Verificación: `grep -c -F "ruta no válida en Archivos de cambio" skills/epic-analyze/SKILL.md` → `1`; `sed -n '/^### Paso 5d/,/^### Paso 6/p' skills/epic-analyze/SKILL.md | grep -c -F "docs/decisions/README.md"` → ≥ `1`. // AC-2 (Regla-2)
- [ ] T008 En el Paso 5d, añadir **4. Catálogo DES** con la fila DES-01 de D-5 (columnas Código, Severidad, Condición, Elemento, Evidencia y Acción sugerida). Detrás, las reglas de agrupación de D-4, puntos 2 y 3: un hallazgo por ruta con ≥ 2 historias elegibles, nunca uno por pareja. Después, la forma del bloque: título `Archivo de cambio compartido`, ubicaciones por `STORY-NNN` ascendente separadas por ` · ` y valores en código en línea. Cerrar con la frase «DES-01 no modifica `epic.md` ni los `story.md`, y no cambia las reglas de las familias INT, SAL y MAD». Depende de T007. Verificación: `grep -c -F "| DES-01 | WARNING |" skills/epic-analyze/SKILL.md` → `1`; `grep -c -F "Reagrupar las historias antes de planificar (C-1 de ADR-0024)" skills/epic-analyze/SKILL.md` → ≥ `1`; `grep -c -F "DES-01: Archivo de cambio compartido" skills/epic-analyze/SKILL.md` → ≥ `1`. // AC-1, AC-3 (Regla-1, Regla-3)

## 3. `SKILL.md`: integración con los pasos existentes

- [ ] T009 En el Paso 5, aplicar D-6. El «Orden determinista» pasa a `DES-` < `INT-` < `MAD-` < `SAL-` y añade que DES-01 se ordena por la ruta del elemento con comparación ordinal (orden de puntos de código). En «Extensión por familias», añadir `DES-` a la lista de prefijos. Depende de T008. Verificación: `grep -c -F '(`DES-` < `INT-` < `MAD-` < `SAL-`)' skills/epic-analyze/SKILL.md` → `1`; `grep -c -F '(`INT-` < `MAD-` < `SAL-`)' skills/epic-analyze/SKILL.md` → `0`. // AC-1, CNF-2 (Regla-3)
- [ ] T010 En el Paso 6, añadir tras la tabla la frase «Los DES-01 cuentan como cualquier otro WARNING», sin cambiar las filas de la tabla (D-6). Depende de T009. Verificación: `grep -c -F "Los DES-01 cuentan como cualquier otro WARNING" skills/epic-analyze/SKILL.md` → `1`; `sed -n '/^### Paso 6/,/^### Paso 7/p' skills/epic-analyze/SKILL.md | grep -c "^| ≥ 1 \|^| 0 "` → `3`. // AC-1, Regla-3
- [ ] T011 [P] En el Paso 4.6, cambiar «Universo de la épica (Pasos 5b y 5c)» por «(Pasos 5b, 5c y 5d)» y la frase del cuerpo por «el cuerpo solo lo usan los Pasos 5b y 5d». En la restricción «Determinismo», añadir el Paso 5d a la lista de pasos (D-1). Depende de T008. Verificación: `grep -c -F "Pasos 5b, 5c y 5d" skills/epic-analyze/SKILL.md` → ≥ `1`; `grep -c -F "(Pasos 5b y 5c)" skills/epic-analyze/SKILL.md` → `0`. // AC-2, CNF-2
- [ ] T012 [P] En «Contenido de las fuentes como datos», añadir a la lista cerrada de campos del cuerpo «la línea `Archivos de cambio` (solo sus rutas entre backticks, Paso 5d)» (D-2). Depende de T008. Verificación: `grep -c -F "solo sus rutas entre backticks, Paso 5d" skills/epic-analyze/SKILL.md` → `1`. // AC-2 (Regla-2)
- [ ] T013 [P] Aplicar los cambios mecánicos de D-8 en `SKILL.md`. La `description` del frontmatter añade «y los archivos de cambio que comparten». `## Objetivo` añade la familia DES. «Qué hace este skill» añade una viñeta para DES-01. La fila `story.md` de `## Entrada` añade la línea `Archivos de cambio`. «Verificación del flujo» añade «cada DES-01 cita ≥ 2 ubicaciones de historias que siguen en `changes/`». La tabla de `## Salida` dice «Hallazgos DES, INT, MAD y SAL». Depende de T008. Verificación: `grep -c -F "Hallazgos DES, INT, MAD y SAL" skills/epic-analyze/SKILL.md` → `1`; `grep -c -F "cada DES-01 cita ≥ 2 ubicaciones" skills/epic-analyze/SKILL.md` → `1`; `head -7 skills/epic-analyze/SKILL.md | grep -c -F "archivos de cambio que comparten"` → `1`. // AC-1

## 4. Documentación de soporte

- [ ] T014 [P] En `skills/epic-analyze/README.md`, «What it does», añadir la familia DES (sobre-desglose: un archivo de la línea `Archivos de cambio` compartido por ≥ 2 historias hijas activas) junto a INT, SAL y MAD (D-8). Al cerrar la historia, recordar al PO el CR-001 de `design.md`: falta añadir `` `skills/epic-analyze/README.md` `` a la línea `Archivos de cambio` de `story.md`, cambio que no hace el ejecutor. Verificación: `grep -c "DES" skills/epic-analyze/README.md` → ≥ `1`. // AC-1 (CR-001)

## 5. Verificación

- [ ] T015 Comprobar que los archivos modificados están en UTF-8 sin BOM y sin U+FEFF literal. Verificación: `node -e "for(const f of ['skills/epic-analyze/SKILL.md','skills/epic-analyze/README.md','skills/epic-analyze/evals/evals.json']){const b=require('fs').readFileSync(f);if(b.includes(Buffer.from([0xEF,0xBB,0xBF])))process.exit(1)}"` → código `0`. Depende de T004, T013 y T014. // CNF-3
- [ ] T016 Comprobar que no cambiaron el template del reporte, `epic-refine` ni ningún script (D-7). Verificación: `git status --porcelain -- skills/epic-analyze/assets skills/epic-refine scripts` → salida vacía. Depende de T015. // Regla-3
- [ ] T017 Ejecutar el gate determinista y las pruebas unitarias. Verificación: `npm test` → código `0` y `npm run verify:repository` → código `0` (incluye `verify-eval-inventory`, IDs `TC-NNN` únicos, y `verify-validation-contract`). Depende de T016. // CNF-3 (contratos 5 y 6)
- [ ] T018 Revisar el Paso 5d contra F-1, F-2 y F-3 de `design.md` con las fixtures de TC-039 a TC-042, sin ejecutar el runner LLM. Con la regla escrita, TC-039 debe dar H-001 DES-01 y H-002 INT-05; TC-040, ningún DES-01; TC-041, un DES-01 con tres ubicaciones; TC-042, ningún DES-01. Registrar el resultado en `implement-report.md`. Depende de T017. // AC-1, AC-2, AC-3, CNF-2 (contrato 7)
- [ ] T019 Dejar indicado en `implement-report.md` que `npm run test:eval -- epic-analyze` (TC-001…TC-042) debe ejecutarlo un humano (principio 14 de la constitución). El ejecutor no lo lanza. Depende de T018. // CNF-1 (contratos 1 a 4)
