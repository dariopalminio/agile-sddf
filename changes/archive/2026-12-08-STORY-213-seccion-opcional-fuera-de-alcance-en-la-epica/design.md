---
alwaysApply: false
type: design
id: STORY-213
slug: STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica-design
title: "Design: Sección opcional «Fuera de alcance» en la épica"
date: 2026-12-06
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-213
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica
---

<!-- Referencias -->
[[STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica]]

## Context

La plantilla de épica v2 (`docs/templates/epic-template.md`, idéntica al seed `skills/epic-creation/assets/epic-template.md`) tiene seis secciones, todas `sección obligatoria`: Objetivo, Alcance, Features/Historias, Criterios de salida, Smoke tests y Notas. Lo que la épica no cubre acaba como viñeta en Notas (EPIC-032, «Fuera de alcance: …»).

La infraestructura **ya trata secciones opcionales de forma genérica** (verificado en el código):

| Consumidor | Comportamiento con una sección `sección opcional` | Evidencia |
|---|---|---|
| `readTemplateContract` | Devuelve `{ heading, clave, obligatoria: false }` | `skills/memory-system/scripts/epic-template.js:108` |
| `planEpicMigration` | Si la épica no tiene la sección, no la inserta; si la tiene, la ubica en su slot (por título o clave) | `epic-template.js:349-381` (`if (!slot.obligatoria) continue;`) |
| `/epic-format-validation` | Solo exige las obligatorias (Paso 4a) | `skills/epic-format-validation/SKILL.md:198` |
| `/epic-creation` | Paso 2 detecta `sección opcional`; Paso 5 pregunta «¿Quieres completar la sección …?» salvo `--quick`; Paso 6 escribe en el orden del template y omite la opcional no completada | `skills/epic-creation/SKILL.md:169, 260-281` |
| `memory-system scaffold` | Copia el seed de `epic-creation` | `skills/memory-system/scripts/memory-system.js:136` |

El trabajo es, por tanto, **de contrato y documentación**: plantilla, tests que fijan su forma, el dominio §9, el texto del `SKILL.md` de `/epic-creation` que hoy afirma que «no hay secciones opcionales», sus evals y una aclaración en `/epic-from-project-plan`.

## Goals / Non-Goals

**Goals:**
- La plantilla declara `## Fuera de alcance` como sección opcional, clave `fuera-de-alcance`, tras `alcance`. // satisface: AC-1, Regla-1
- `/epic-creation` la ofrece (Paso 5) y la escribe tras Alcance si el PO la completa. // satisface: AC-1, Regla-3
- Una épica sin la sección sigue aprobando y la migración no la inserta. // satisface: AC-2, Regla-2

**Non-Goals:**
- Escritura de la sección por `/epic-from-project-plan` (solo se aclara que no la escribe).
- Migrar épicas existentes o archivadas.
- Reglas de forma nuevas en `/epic-format-validation`, `/epic-improve` o `/epic-refine`.
- Cambios en el motor `epic-template.js`.

## Decisions

### D-1 — Bloque de la sección en la plantilla // satisface: AC-1, Regla-1

Insertar entre el bloque `## Alcance` y `## Features/Historias` de **ambos** archivos (deben seguir idénticos byte a byte, UT-002):

| Línea | Contenido |
|---|---|
| encabezado | `## Fuera de alcance <!-- sección opcional · clave: fuera-de-alcance · escritor: epic-creation -->` |
| guía | `<!-- Opcional: solo si conviene dejar explícito qué NO abordará esta épica. -->` |
| ejemplo | `- [Lo que explícitamente NO cubre esta épica]` |
| separador | línea en blanco antes de `## Features/Historias` |

La plantilla pasa de 45 a 49 líneas.

Alternativas rechazadas:
- *Título literal de la propuesta `## 🚫 Fuera de alcance (Non-Goals)`*: el PO eligió el título sin emoji (2026-12-06); la plantilla de épica no usa emojis y los skills comparan el título exacto.
- *Sección obligatoria con contenido opcional (como Notas)*: obligaría a migrar todas las épicas existentes (R8/R9 insertarían el encabezado) y contradice AC-2.
- *Seguir usando una viñeta en Notas*: es la situación actual que la historia resuelve.

### D-2 — Escritores declarados en el marcador // satisface: Regla-1, Regla-3

El marcador declara solo `escritor: epic-creation`. `epic-from-project-plan` no la escribe (D-5); `memory-system migrate` la conserva si existe pero no la crea; `epic-improve` no tiene regla para ella.

Alternativa rechazada: listar los mismos escritores que Alcance; describiría escrituras que no existen (veracidad, AGENTS.md).

### D-3 — Tests del contrato de plantilla (`test/epic-template.test.js`) // satisface: AC-1, AC-2, Regla-1, Regla-2

| Test | Cambio |
|---|---|
| UT-001 | Límite `≤ 45` → `≤ 49` líneas, con comentario «STORY-213: sección opcional Fuera de alcance». |
| Constantes | `V2_HEADINGS`/`V2_CLAVES` siguen siendo las 6 obligatorias (las usan UT-011 y UT-012 sobre contenido migrado, donde la opcional no aparece). Nuevas `TEMPLATE_HEADINGS`/`TEMPLATE_CLAVES` (7 entradas) y `OPTIONAL_CLAVES = ['fuera-de-alcance']`. |
| UT-003 | 7 encabezados `##`; los de clave obligatoria llevan `sección obligatoria`, el de `fuera-de-alcance` lleva `sección opcional`; se retira `assert.ok(!text.includes('<!-- sección opcional'))`; `contract.every(obligatoria)` pasa a `obligatoria === !OPTIONAL_CLAVES.includes(clave)`. Título del test actualizado. |
| UT-003b | Orden `Alcance < Fuera de alcance < Features/Historias`; `block('Fuera de alcance')` contiene «Opcional» y «NO abordará». |
| UT-020 | `v2Contract()` = 7 entradas, `obligatoria: false` solo en `fuera-de-alcance`. |
| UT-023 (nuevo) | `planEpicMigration` sobre una épica v2 **sin** la sección: `changed === false` y sin `## Fuera de alcance` (AC-2). Sobre una épica v2 **con** la sección tras Alcance: `changed === false` y la sección conserva su posición y contenido (AC-1). |
| UT-003e | §9 de `domain-epic-lifecycle` contiene una fila con `` `fuera-de-alcance` `` y «opcional». |

Los oráculos `skills/memory-system/examples/epic-template-v1/**/expected.md` no cambian: ninguna fixture v1 tiene la sección (verificado con `grep`) y la opcional ausente no se inserta.

Alternativa rechazada: reemplazar `V2_HEADINGS` por las 7 entradas; rompería UT-011/UT-012, que comparan títulos de épicas migradas.

### D-4 — Documentación del dominio (§9 de `docs/domains/domain-epic-lifecycle.md`) // satisface: Regla-1, Regla-2

- Añadir fila tras `alcance`: `` | `fuera-de-alcance` | Fuera de alcance | — (sección opcional: qué NO aborda la épica; ningún gate la exige ni la migración la inserta) | ``.
- En «Contrato por claves», indicar que el marcador es `sección obligatoria` o `sección opcional`, y que una opcional ausente no se exige ni se inserta.

### D-5 — Skills // satisface: AC-1, AC-2, Regla-3

- `skills/epic-creation/SKILL.md` (líneas 175-176): sustituir «Con el template v2 no hay secciones opcionales y el Paso 5 no pregunta nada; se mantiene por si el proyecto personaliza el template.» por: el template v2 declara una sección opcional (clave `fuera-de-alcance`); el Paso 5 pregunta por ella salvo con `--quick` y el Paso 6 la escribe en su posición del template (tras Alcance) solo si el usuario la completó.
- `skills/epic-from-project-plan/SKILL.md` (Fase 3, tras la tabla de mapeo): «Las secciones opcionales del template sin fila en esta tabla (p. ej. `fuera-de-alcance`) no se escriben.»

### D-6 — Evals de `/epic-creation` (antes del `SKILL.md`, principio 11) // satisface: AC-1, AC-2, Regla-3

- **TC-011 (happy-path, AC-1):** `template_content` = plantilla real v2 (con Objetivo y la sección opcional). `user_responses`: nombre, objetivo, alcance, una historia y su feature, `listo`, criterio, smoke, `ninguna` (Notas) y, en el Paso 5, `sí` + `Devoluciones de pedidos entregados`. `contains`: `## Alcance`, la aguja multilínea `## Fuera de alcance\n- Devoluciones de pedidos entregados`, `## Features/Historias`, `APPROVED`. `not_contains`: `NEEDS-REFINEMENT`, `STORY-`.
- **TC-012 (edge-case, AC-2):** mismas respuestas, pero `no` en el Paso 5. `contains`: `¿Quieres completar la sección`, `Fuera de alcance`, `APPROVED`. `not_contains`: `## Fuera de alcance`, `NEEDS-REFINEMENT`.
- **TC-002 (`--quick`):** añadir `## Fuera de alcance` a `not_contains`; el `context` cita la plantilla real con la sección opcional Fuera de alcance.
- `version` 1.3.0 → 1.4.0; actualizar la `description` del archivo (STORY-213).

La AC-2 «épica existente sin la sección» la cubre UT-023 (migración) y la regla 4a de `/epic-format-validation`, que solo exige obligatorias; no requiere eval nuevo de ese skill porque su `SKILL.md` no cambia.

## Decisiones de complejidad justificada

Ninguna abstracción nueva: se reutiliza el mecanismo de secciones opcionales ya implementado (P3, P12). La única adición estructural son las constantes `TEMPLATE_*` en el test, necesarias para distinguir «contrato de la plantilla» (7) de «secciones de una épica migrada» (6).

## Interfaces

| Interfaz | Contrato | AC |
|---|---|---|
| Marcador de la sección | `<!-- sección opcional · clave: fuera-de-alcance · … -->` en la línea `##` | AC-1, AC-2 |
| `readTemplateContract(text)` (sin cambios) | `[..., { heading: 'Fuera de alcance', clave: 'fuera-de-alcance', obligatoria: false }, ...]` en la 3.ª posición | AC-1, AC-2 |
| `planEpicMigration(text, contract)` (sin cambios) | No inserta slots no obligatorios vacíos; ubica una sección existente por título | AC-2 |

## Flujos Clave

- **F-1 (AC-1):** `/epic-creation` → Paso 2 lee 7 secciones (1 opcional) → Paso 4 obligatorias → Paso 5 «¿Quieres completar la sección **Fuera de alcance**?» → `sí` → respuesta → Paso 6 escribe `## Fuera de alcance` tras `## Alcance` → Paso 7 gate `APPROVED`.
- **F-2 (AC-2):** con `--quick`, o `no` en Paso 5 → Paso 6 omite la sección → gate `APPROVED` (no es obligatoria). Épica existente → `/epic-format-validation` no la exige; `migrate --from=epic-template-v1` no la inserta.

## Risks / Trade-offs

- [Un proyecto consumidor con plantilla central personalizada no recibe la sección] → esperado: la plantilla central es del proyecto; el seed y `scaffold` la traen en instalaciones nuevas.
- [Las copias de runtime (`.claude/`, `.codex/`, …) quedan desactualizadas] → se regeneran con `npx agile-sddf install`; no se editan a mano (AGENTS.md).
- [Carácter literal no deseado al escribir (U+FEFF)] → verificar por bytes los dos archivos de plantilla tras editarlos; UT-002 detecta divergencias entre ellos.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Plantilla central == seed y contiene la sección opcional en 3.ª posición | `node --test test/epic-template.test.js` (UT-002, UT-003, UT-003b, UT-020) | AC-1 |
| 2 | Migración no inserta la opcional y conserva una existente | UT-023 | AC-1, AC-2 |
| 3 | §9 documenta la clave | UT-003e | Regla-1 |
| 4 | Evals válidos e inventario coherente | `node scripts/verify-eval-inventory.js`; JSON sin BOM | AC-1, AC-2 |
| 5 | Gate completo | `npm test` y `npm run verify:repository` | AC-1, AC-2 |

## Open Questions

Ninguna.

## Registro de Cambios (CR)

Sin CRs detectados.
