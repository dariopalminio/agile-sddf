# Plan de solución — fallo de eval TC-001 (story-creation)

**Fecha:** 2026-12-09 · **Origen:** `npm run test:eval -- story-creation --only TC-001 --eval-runner opencode --timeout 3600 --report`
**Resultado del run:** ❌ FAIL (171s) · `missing: "Como vendedor"` · informe: `.tmp/skill-test-evals/story-creation/report-20261209.md`

## Causa raíz

Cadena de fallo:

1. TC-001 espera `contains: "Como vendedor"` (`skills/story-creation/evals/evals.json:16`); el chequeo es subcadena estricta (`scripts/run-evals.js:1082`, `block.includes(s)`).
2. El skill genera la narrativa según el template canónico, cuyo formato es **`**Como** [rol/persona]`** (rol fuera de la negrita): `skills/story-creation/assets/story-template.md:23`, ejemplo propio de `skills/story-creation/SKILL.md:333` y corpus de historias aceptadas (p. ej. `changes/STORY-222-guias-readme-y-diagramas-sin-acceptance/story.md:26`).
3. Con ese formato `"Como vendedor"` no es subcadena: los `**` interrumpen el texto (`**Como** vendedor`). Output real del run: `.tmp/skill-test-evals/story-creation/runs/TC-001.txt:10`.

**Diagnóstico:** TC-001 y TC-002 (`"Como administrador"`, línea 38) son aserciones legacy, nunca actualizadas al contrato de template vigente. Son incompatibles con TC-004 (STORY-201), que ancla el formato actual con `contains: "**Como**"`: solo pasarían si el LLM pusiera el rol dentro de la negrita (`**Como vendedor**`), que es lo que TC-004 prohíbe. TC-001 solo pasaba cuando el modelo se desviaba del template.

**Relación con STORY-222:** STORY-222 tocó ambos templates solo en la lista de escritores de `status:` (quitó `story-acceptance`, commit `98b82bf0`), no en el formato de narrativa. Su AC-4/CS-7 exige que los evals de los skills modificados pasen, por lo que se re-ejecutaron los evals de story-creation y la contradicción latente afloró. **STORY-222 es el detonante, no la causa:** el formato `**Como** [rol]` existe desde el primer template (commit `3cca4923`).

## Cambios propuestos

1. `skills/story-creation/evals/evals.json`:
   - TC-001: `"Como vendedor"` → `"**Como** vendedor"`
   - TC-002: `"Como administrador"` → `"**Como** administrador"` (mismo defecto latente)
   - `version`: `1.2.0` → `1.3.0`
2. Alternativa descartada: cambiar el template a `**Como <rol>**` — contradice TC-004/TC-005, el ejemplo de SKILL.md y el corpus de historias ya aceptadas.

## Verificación

- [x] Re-ejecutar `npm run test:eval -- story-creation --only TC-001,TC-002 --eval-runner opencode --timeout 3600 --report` — 2026-12-09 20:22: TC-001 ✅ PASS (308s), TC-002 ✅ PASS (356s), pass rate 100%
- [x] `npm run verify:repository` — 2026-12-09: `[OK] Verificación determinista del repositorio aprobada` (625/625 tests)
- [x] Registrar nota en `verify-report.md` de STORY-222: el fallo era una aserción obsoleta preexistente, no una regresión de EPIC-033

## Checklist de ejecución

- [x] Plan guardado (`eval-fix-plan-tc001.md`)
- [x] Aserciones TC-001/TC-002 corregidas + bump de versión (evals v1.3.0)
- [x] Evals TC-001 y TC-002 en PASS
- [x] `verify:repository` verde
- [x] Nota registrada en `verify-report.md` de STORY-222
