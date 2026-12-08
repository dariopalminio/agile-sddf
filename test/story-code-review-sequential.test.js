'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const REPO_ROOT = path.resolve(__dirname, '..');
const SKILL = 'skills/story-code-review';

function read(relativePath) {
  return fs.readFileSync(path.join(REPO_ROOT, relativePath), 'utf8');
}

function section(content, startHeading, endHeading) {
  const start = content.indexOf(startHeading);
  assert.notEqual(start, -1, `falta la sección ${startHeading}`);
  const end = content.indexOf(endHeading, start + startHeading.length);
  assert.notEqual(end, -1, `falta la sección ${endHeading}`);
  return content.slice(start, end);
}

const skillMd = read(`${SKILL}/SKILL.md`);

test('--sequential: ## Parámetros declara el flag', () => {
  const params = section(skillMd, '## Parámetros', '## Precondiciones');
  assert.match(params, /^- `--sequential` — /m);
});

test('--sequential: el Paso 1a registra $LAUNCH_MODE', () => {
  const step1a = section(skillMd, '#### 1a. Argumentos aceptados', '#### 1b.');
  assert.ok(step1a.includes('`$LAUNCH_MODE = sequential`'));
  assert.ok(step1a.includes('`$LAUNCH_MODE = parallel`'));
});

test('--sequential: el Paso 3 conserva el modo paralelo por defecto y añade el secuencial', () => {
  const step3 = section(skillMd, '### Paso 3 — ', '### Paso 4 — ');
  assert.ok(step3.includes('Agentes lanzados en paralelo'), 'falta el mensaje del modo paralelo');
  assert.ok(step3.includes('Agentes lanzados en secuencia (--sequential)'), 'falta el mensaje del modo secuencial');
  assert.ok(
    step3.includes('Tech-Lead-Reviewer → Product-Owner-Reviewer → Integration-Reviewer → Security-Reviewer'),
    'falta el orden fijo de lanzamiento',
  );
  assert.ok(step3.includes('Una sola delegación por mensaje'));
  assert.ok(step3.includes('Cada revisor se lanza una sola vez por ejecución'));
  assert.ok(step3.includes('no reintentar'));
  assert.ok(step3.includes('No leer los informes parciales'));
  for (const n of [1, 2, 3, 4]) {
    assert.ok(step3.includes(`[${n}/4]`), `falta la línea de progreso [${n}/4]`);
  }
});

test('--sequential: Manejo de errores cubre al revisor que falla sin informe', () => {
  const errors = section(skillMd, '### Manejo de errores', '## Salida');
  assert.match(errors, /^\| Revisor que falla o devuelve el control sin informe con `--sequential`/m);
});

test('--sequential: el README documenta el flag', () => {
  assert.ok(read(`${SKILL}/README.md`).includes('--sequential'));
});

test('--sequential: evals.json tiene casos con input.flags que incluye --sequential', () => {
  const evals = JSON.parse(read(`${SKILL}/evals/evals.json`));
  const cases = evals.cases.filter((c) => Array.isArray(c.input?.flags) && c.input.flags.includes('--sequential'));
  assert.ok(cases.length >= 2, 'faltan los casos de --sequential');
  for (const c of cases) {
    assert.ok(c.expected.contains.includes('Agentes lanzados en secuencia'), `${c.id}: falta el mensaje secuencial`);
    assert.ok(c.expected.contains.includes('[4/4]'), `${c.id}: falta el cuarto revisor`);
  }
});
