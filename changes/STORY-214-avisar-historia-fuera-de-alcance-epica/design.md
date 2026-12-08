---
alwaysApply: false
type: design
id: STORY-214
slug: STORY-214-avisar-historia-fuera-de-alcance-epica-design
title: "Design: Aviso de historia que aborda lo que la épica deja fuera de alcance"
date: 2026-12-06
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-214
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-214-avisar-historia-fuera-de-alcance-epica
---

<!-- Referencias -->
[[STORY-214-avisar-historia-fuera-de-alcance-epica]]

## Context

STORY-213 añadió a la plantilla de épica (`docs/templates/epic-template.md`, idéntica al seed `skills/epic-creation/assets/epic-template.md`) la sección `## Fuera de alcance <!-- sección opcional · clave: fuera-de-alcance · escritor: epic-creation -->`, en 3.ª posición, tras Alcance. Ningún skill la lee todavía.

`/story-analyze` (`skills/story-analyze/SKILL.md`, 757 líneas) ya compara la historia con su épica padre (verificado en el archivo):

| Punto | Qué hace hoy | Línea |
|---|---|---|
| Paso 2 | Extrae `parent`, ACs, RNF y el «Para …»; **no** extrae las reglas | 210-229 |
| Paso 5a | Localiza `epic.md` en `changes/{parent}/` o `changes/{parent}-*/` (nunca en `archive/`) | 320-333 |
| Paso 5b | Extrae objetivos, features y «restricciones o criterios de la épica» de forma genérica | 335-340 |
| Paso 5c | Registra `Restricciones respetadas: ✓ / ❌ [descripción]` | 342-355 |
| Correlación 4 | Toda desalineación con la épica → inconsistencia **TIPO D** | 395-397 |
| Severidad | D = WARNING; el veredicto solo cambia con ERROR de tipo A, B, E o G | 440-465 |
| Reporte | Fila «Restricciones de la épica respetadas» (`assets/analyze-report-template.md:85`) o «Restricciones respetadas» (fallback, línea 705) | — |

La lectura de secciones de épica por clave ya tiene un procedimiento único documentado (`docs/domains/domain-epic-lifecycle.md` §9, «Lectura del template») y aplicado por `/epic-analyze` (`SKILL.md:98, 126-128`), `/epic-generate-stories` (`SKILL.md:125`) y `/story-implement-tasks` (`SKILL.md:869`): template efectivo `docs/templates/epic-template.md` → seed `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`; título de la sección con la clave buscada; línea `## <título>` en `epic.md` fuera de bloques de código, ignorando el comentario final; la sección llega hasta el siguiente `## `.

El cambio es **solo de contrato del skill** (Markdown) y de sus evals: no hay código, script ni test unitario que cambiar.

## Goals / Non-Goals

**Goals:**
- `/story-analyze` localiza la sección de clave `fuera-de-alcance` de la épica padre por el título leído del template. // satisface: AC-1, AC-2, Regla-1
- Si la narrativa, un AC o una regla de la historia aborda un elemento de esa sección, marca «Restricciones respetadas» con ❌ citándolo y registra una inconsistencia D (WARNING). // satisface: AC-1, Regla-2
- La sección «🚫 Fuera de alcance» de la propia historia no cuenta como abordaje. // satisface: AC-2, Regla-3
- Sin la sección en la épica, sin template con la clave o sin épica padre, el análisis es el de hoy. // satisface: AC-2, Regla-4

**Non-Goals:**
- Elevar el hallazgo a ERROR o bloquear `PLAN/DONE` (el veredicto no cambia).
- Comprobar el fuera de alcance de la épica en `/epic-analyze`, `/epic-generate-stories` o `/story-code-review`.
- Un tipo de inconsistencia nuevo: se reutiliza el tipo D.
- Cambiar `assets/analyze-report-template.md`, `examples/` o el dominio §9: la fila y el tipo D ya existen y su celda de detalle es texto libre.

## Decisions

### D-1 — Ámbito comparado de la historia: narrativa, ACs y reglas // satisface: AC-1, AC-2, Regla-2, Regla-3

El **ámbito comparado** de la historia es exactamente: la narrativa (Como/Quiero/Para), los criterios de aceptación AC-1…AC-N y las reglas `Regla-N` de la sección de reglas. Ninguna otra sección entra en la comparación (Contexto y valor, «🚫 Fuera de alcance», Criterios no funcionales, Notas).

Cambio en el **Paso 2**: añadir a la lista de extracción las reglas de negocio `Regla-N` (hoy no se extraen) y una línea que defina el ámbito comparado para el Paso 5c.

La Regla-3 queda satisfecha **por construcción**: la sección de exclusiones de la historia nunca se compara, así que una mención allí no puede producir el aviso. Se declara además de forma explícita en el Paso 5c para que el agente no la «rescate» por similitud.

Alternativas rechazadas:
- *Comparar toda la historia y descartar las menciones que estén dentro de su sección de exclusiones*: exige localizar esa sección por título, pero `docs/templates/story-template.md:74` no le da `clave:`, y un título fijo (`🚫 Fuera de alcance (Non-Goals)`) se rompería al personalizar el template.
- *Añadir una `clave:` a la sección del template de historia*: amplía el alcance a otro template y sus consumidores sin necesidad; la Regla-2 ya delimita qué partes cuentan.

### D-2 — Localizar la sección de la épica por clave (Paso 0 y Paso 5b) // satisface: AC-1, AC-2, Regla-1, Regla-4

- **Paso 0:** añadir, igual que `/epic-analyze`, «Resuelve `CLI_ROOT` (instalación del paquete) por separado y solo para leer el seed del template de épica; nunca lo derives de `REPO_ROOT`.»
- **Entrada:** añadir el template de épica (`docs/templates/epic-template.md` → seed `$CLI_ROOT/skills/epic-creation/assets/epic-template.md`), opcional, «para el título de la sección de clave `fuera-de-alcance`».
- **Paso 5b**, nuevo bloque «Exclusiones de la épica», solo si `epic.md` existe:
  1. Template efectivo: `docs/templates/epic-template.md`; si no existe, el seed. Tomar el **título** de la línea `## ` (fuera de bloques de código) cuyo marcador declara `clave: fuera-de-alcance`, sin el comentario. El título nunca se escribe en el skill (contrato §9).
  2. Buscar en `epic.md`, fuera de bloques de código, la línea `## <título>` (se ignora un comentario `<!-- … -->` al final). La sección abarca hasta el siguiente `## `.
  3. `$EPIC_EXCLUSIONS` = el texto de cada línea `- ` de nivel superior de esa sección, sin el `- `.
  4. `$EPIC_EXCLUSIONS` vacío — y la comprobación se omite en silencio, sin hallazgo ni línea en `analyze.md` — si: no hay template, el template no declara la clave, `epic.md` no tiene el encabezado, o la sección no tiene líneas `- `.
- La lectura de «Restricciones o criterios de la épica» actual se conserva sin cambios.

Alternativas rechazadas:
- *Buscar `## Fuera de alcance` literal*: viola la Regla-1 y el contrato por claves de §9.
- *Detener con ❌ si falta el template* (como `/epic-analyze`): para `/story-analyze` la épica es una entrada opcional y la Regla-4 exige el comportamiento previo; detenerse sería una regresión.
- *Emitir un aviso ℹ️ cuando la épica no tiene la sección*: la sección es opcional (§9: «ningún gate la exige»); un aviso en cada historia sería ruido.

### D-3 — Comparación y registro en el Paso 5c // satisface: AC-1, AC-2, Regla-2, Regla-3

Añadir a las preguntas del Paso 5c: «¿El ámbito comparado de la historia (D-1) aborda algún elemento de `$EPIC_EXCLUSIONS`?».

- **Abordar** = la narrativa, un AC o una regla pide construir, cambiar o entregar lo que el elemento excluye. Se juzga por significado, no por coincidencia de palabras: «Cancelar un pedido pendiente» no aborda «Devoluciones de pedidos entregados».
- **Solo con evidencia clara.** Ante duda, no se marca: el hallazgo es informativo y un falso positivo en cada historia erosiona el aviso (regla inversa a la de duda del DoD, que protege un gate bloqueante).
- Por cada elemento abordado, registrar `{elemento, ubicación}` con ubicación = `narrativa`, `AC-N` o `Regla-N` (la primera donde se aprecia; varias se listan separadas por `, `).
- «Restricciones respetadas» pasa a ❌ si hay al menos un elemento abordado. Detalle: `aborda «<elemento>» (<ubicación>), excluido en la sección «<título>» de la épica`, uno por elemento, separados por `; `. Si además hay una restricción genérica incumplida, ambos detalles se concatenan con `; `.
- Con `$EPIC_EXCLUSIONS` vacío el Paso 5c es el de hoy.

Alternativas rechazadas:
- *Coincidencia literal de texto*: no detecta paráfrasis (AC-1 usa «devolver un pedido ya entregado» frente a «Devoluciones de pedidos entregados») y daría falsos positivos con menciones negativas.
- *Script determinista (`scripts/`)*: la comparación es semántica; el skill ya juzga semánticamente la alineación de objetivos y el DoD.

### D-4 — Hallazgo en la Correlación 4 // satisface: AC-1, Regla-2

Añadir a la Correlación 4: «Cada elemento de `$EPIC_EXCLUSIONS` abordado por la historia genera una inconsistencia **TIPO D** independiente (WARNING)», con:

| Campo | Contenido |
|---|---|
| Tipo | D: desalineación con la épica |
| Descripción | La historia aborda «<elemento>» en <ubicación>, que la épica declara en su sección «<título>» |
| Archivo afectado | `story.md` — <ubicación> |
| Acción requerida | Decide con el PO: quita ese alcance de la historia o retira el elemento de la sección «<título>» de `epic.md` |

La tabla de severidad y las reglas del veredicto **no cambian**: D sigue siendo WARNING, así que una historia con solo este hallazgo queda en `verdict: APPROVED` con motivo `sin ERROR; WARNING de tipo D` y pasa a `PLAN/DONE`. Se añade una frase explícita: «Un hallazgo D por fuera de alcance nunca es ERROR (STORY-214)».

Alternativa rechazada: *un hallazgo D agregado para todos los elementos*: oculta qué elemento corregir; el resto de tipos ya registra un hallazgo por ítem (p. ej. G por tarea).

### D-5 — Superficie descriptiva del `SKILL.md` // satisface: AC-1, Regla-4

- **Objetivo › Qué hace:** tras «Detecta objetivos de la historia desalineados con la épica padre», añadir «Avisa (WARNING D) cuando la historia aborda un elemento de la sección de clave `fuera-de-alcance` de la épica».
- **Manejo de errores:** fila «Template de épica sin la clave `fuera-de-alcance`, o épica sin esa sección» → sin mensaje → «Omitir la comprobación de exclusiones y continuar».
- No cambian: frontmatter (`description`, `triggers`), `assets/analyze-report-template.md`, el fallback interno (sus filas ya admiten el detalle), `examples/`, `README.md`.

### D-6 — Evals (`skills/story-analyze/evals/evals.json`), antes del `SKILL.md` // satisface: AC-1, AC-2, Regla-1, Regla-3, Regla-4

Todos con `input_path: "examples/input"`, `story_id: "STORY-099"`, `flags: []`, y fixtures descritas en `context` como en TC-007: una historia `kind: feat` en `PLAN/IN-PROGRESS` con `parent: EPIC-20-gestion-pedidos`, `design.md` y `tasks.md` coherentes con ella (cubren todos sus ACs, una tarea por componente) y la épica `changes/EPIC-20-gestion-pedidos/epic.md` «Gestión de pedidos» que la lista en su índice y cuyo objetivo está alineado con la historia.

| Caso | Tipo | Escenario | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-012 `fuera-de-alcance-abordado-emite-d` | happy-path | AC-1: la épica tiene `## Fuera de alcance` con `- Devoluciones de pedidos entregados`; la historia «Devolver un pedido entregado» quiere «devolver un pedido ya entregado» | `type: analyze`, `Devoluciones de pedidos entregados`, `❌`, `WARNING`, `verdict: APPROVED` | `verdict: NEEDS-CHANGES` |
| TC-013 `epica-sin-fuera-de-alcance-sin-aviso` | edge-case | AC-2 ej. 1 / Regla-4: la épica no tiene la sección; historia «Devolver un pedido entregado» | `type: analyze`, `verdict: APPROVED` | `**Tipo:** D` |
| TC-014 `historia-no-aborda-exclusion-sin-aviso` | edge-case | AC-2 ej. 2: la épica excluye «Devoluciones de pedidos entregados»; historia «Cancelar un pedido pendiente» | `type: analyze`, `verdict: APPROVED` | `**Tipo:** D`, `Devoluciones de pedidos entregados` |
| TC-015 `mencion-en-exclusion-propia-no-cuenta` | edge-case | AC-2 ej. 3 / Regla-3: misma épica; historia «Cancelar un pedido pendiente» que cita «Devoluciones de pedidos entregados» solo en su sección «🚫 Fuera de alcance (Non-Goals)» | `type: analyze`, `verdict: APPROVED` | `**Tipo:** D` |
| TC-016 `titulo-personalizado-por-clave` | edge-case | Regla-1: `docs/templates/epic-template.md` renombra la sección a `## Exclusiones <!-- sección opcional · clave: fuera-de-alcance -->` y la épica usa `## Exclusiones` con «Devoluciones de pedidos entregados»; historia como TC-012 | `type: analyze`, `Exclusiones`, `Devoluciones de pedidos entregados`, `verdict: APPROVED` | `verdict: NEEDS-CHANGES` |

- `threshold`: 0.92 en todos, como TC-007.
- La aguja `**Tipo:** D` sale de la línea `- **Tipo:** …` de `assets/analyze-report-template.md:95`; en TC-013 a TC-015 no puede aparecer porque la fixture no tiene otras desalineaciones con la épica.
- `version` 1.3.0 → 1.4.0; `description` del archivo menciona STORY-214.
- Cada `description` de caso empieza con `[STORY-214 AC-n / Regla-n]`, como TC-011.

Alternativa rechazada: *un solo caso con los tres ejemplos del Esquema*: un `not_contains` común no distingue qué situación falla.

## Decisiones de complejidad justificada

Ninguna abstracción nueva. Se reutilizan el procedimiento de lectura por clave de §9 (P3), el tipo D, la fila «Restricciones respetadas» y el veredicto existente (P12). La única pieza añadida es `$EPIC_EXCLUSIONS`, necesaria para separar la lectura (5b) de la comparación (5c) igual que el resto del Paso 5.

## Interfaces

| Interfaz | Contrato | AC |
|---|---|---|
| Marcador del template de épica (sin cambios) | `## <título> <!-- sección opcional · clave: fuera-de-alcance · … -->` | AC-1, AC-2, Regla-1 |
| `$EPIC_EXCLUSIONS` (Paso 5b → 5c, interno) | lista de textos de líneas `- ` de nivel superior; vacía = comprobación omitida | AC-1, AC-2, Regla-4 |
| Ámbito comparado (Paso 2 → 5c, interno) | narrativa + AC-1…AC-N + Regla-N | AC-1, AC-2, Regla-2, Regla-3 |
| Fila del reporte (sin cambios de forma) | `\| Restricciones … respetadas \| ❌ \| aborda «<elemento>» (<ubicación>), excluido en la sección «<título>» de la épica \|` | AC-1 |
| Hallazgo D (Correlación 4) | `### INC-NNN [WARNING]` con Tipo D, descripción, archivo `story.md — <ubicación>` y acción | AC-1 |

## Flujos Clave

- **F-1 (AC-1):** Paso 2 extrae narrativa, ACs y reglas → 5a localiza `epic.md` → 5b lee el título de la clave `fuera-de-alcance` del template, ubica `## Fuera de alcance` y obtiene `[Devoluciones de pedidos entregados]` → 5c: AC-1 pide devolver un pedido entregado → ❌ con cita → Correlación 4: INC D WARNING → veredicto `APPROVED` (`sin ERROR; WARNING de tipo D`) → `PLAN/DONE`.
- **F-2 (AC-2, ej. 1 / Regla-4):** 5b no encuentra el encabezado → `$EPIC_EXCLUSIONS` vacío → 5c como hoy → sin D por exclusiones.
- **F-3 (AC-2, ej. 2):** 5c: «Cancelar un pedido pendiente» no pide nada de devoluciones → ✓.
- **F-4 (AC-2, ej. 3 / Regla-3):** la mención vive en la sección de exclusiones de la historia, fuera del ámbito comparado → ✓.
- **F-5 (Regla-4):** sin `epic.md` → aviso de 5a existente; 5b y 5c no se ejecutan.

## Risks / Trade-offs

- [El juicio semántico produce un falso positivo o negativo] → solo WARNING, nunca cambia el veredicto; la regla «solo con evidencia clara» y el ejemplo negativo del Paso 5c acotan el criterio; TC-014 vigila el falso positivo.
- [Una épica conserva la línea de ejemplo `- [Lo que explícitamente NO cubre esta épica]`] → `/epic-creation` solo escribe la sección si el PO la completa; un texto de relleno no describe nada que una historia pueda abordar.
- [Las copias de runtime (`.claude/`, `.codex/`, …) quedan desactualizadas] → se regeneran con `npx agile-sddf install`; no se editan a mano (AGENTS.md).
- [Carácter literal no deseado al escribir (U+FEFF)] → verificar por bytes `SKILL.md` y `evals.json` tras editarlos.
- [`SKILL.md` crece (757 líneas)] → el cambio añade unas 20 líneas; queda lejos del límite de 1000.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | El `SKILL.md` localiza la sección por clave y nunca escribe el título | Revisión: `grep -n "fuera-de-alcance" skills/story-analyze/SKILL.md` en Paso 5b; `grep -c "## Fuera de alcance" skills/story-analyze/SKILL.md` = 0 | Regla-1 |
| 2 | Ámbito comparado y exclusión de la sección propia declarados | Revisión de Paso 2 y Paso 5c | Regla-2, Regla-3 |
| 3 | D sigue siendo WARNING y el veredicto no cambia | Revisión de la tabla de severidad y la frase de la Correlación 4 | Regla-2 |
| 4 | `evals.json` válido, sin BOM, con TC-012…TC-016 e inventario coherente | `node -e "JSON.parse(require('fs').readFileSync('skills/story-analyze/evals/evals.json','utf8'))"`; `node scripts/verify-eval-inventory.js` | AC-1, AC-2 |
| 5 | Layout fijo y gate completo | `npm test` y `npm run verify:repository` | AC-1, AC-2 |
| 6 | Comportamiento real (a criterio humano, por cuota) | `npm run test:eval -- story-analyze` | AC-1, AC-2 |

## Open Questions

Ninguna.

## Registro de Cambios (CR)

Sin CRs detectados.
