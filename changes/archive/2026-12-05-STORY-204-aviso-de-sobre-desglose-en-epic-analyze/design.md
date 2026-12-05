---
alwaysApply: false
type: design
id: STORY-204
slug: STORY-204-aviso-de-sobre-desglose-en-epic-analyze-design
title: "Design: Aviso de sobre-desglose en epic-analyze"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-204
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-204-aviso-de-sobre-desglose-en-epic-analyze
  - STORY-202-revision-del-desglose-al-generar-historias
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-204-aviso-de-sobre-desglose-en-epic-analyze]] · [[desglose-por-costo-total-y-tipo-docs]] · [[validation-contract-policy]]

## Context

ADR-0024, en «Aviso de sobre-desglose en `epic-analyze`», ya fija el código, la severidad, la condición, el elemento,
la ubicación, la recomendación y el orden de DES-01. Esta historia lo incorpora a `/epic-analyze`. El diseño solo
resuelve **cómo** reconoce el skill la línea `Archivos de cambio`, **qué** rutas cuentan y **dónde** entra la familia
DES en `skills/epic-analyze/SKILL.md`. No reabre la regla del ADR.

Estado actual verificado en el filesystem:

| Punto | Ubicación | Qué hace hoy |
|---|---|---|
| Familias de hallazgos | `skills/epic-analyze/SKILL.md:24-26`, `:156-272` | INT (Paso 5), SAL (Paso 5b) y MAD (Paso 5c) |
| Universo de la épica | `skills/epic-analyze/SKILL.md:150-154` (Paso 4.6) | historias listadas ∪ declarantes, sin `CANCELED`, **incluidas las archivadas**. Del cuerpo con líneas absolutas solo lee el Paso 5b |
| Orden determinista | `skills/epic-analyze/SKILL.md:174` | `INT-` < `MAD-` < `SAL-`; `H-NNN` se numera después de ordenar |
| Extensión por familias | `skills/epic-analyze/SKILL.md:176` | una familia nueva aporta su prefijo y su catálogo, y cuenta en el Paso 6 sin cambiar la regla |
| Veredicto | `skills/epic-analyze/SKILL.md:276-284` (Paso 6) | función pura de los conteos de todas las familias: 0 ERROR y > 3 WARNING → `NEEDS-REFINEMENT` |
| Contenido como datos | `skills/epic-analyze/SKILL.md:85` | lista cerrada de los campos que se extraen del cuerpo de un `story.md`: líneas para E1 y pasos de `### AC-n` para E2 |
| Exclusión «Fuera de alcance» | `skills/epic-analyze/SKILL.md:198` (E1) | no cuentan las líneas de una sección `##` cuyo título empieza por `🚫 Fuera de alcance` o `Fuera de alcance` |
| Template del reporte | `skills/epic-analyze/assets/epic-analyze-report-template.md` | bloques `### H-NNN [ERROR\|WARNING] — {código}: {título}` con **Elemento**, **Evidencia** y **Acción sugerida**; no nombra familias |
| Evals | `skills/epic-analyze/evals/evals.json` | `version: 1.7.0`, TC-001 a TC-038, aserciones `contains` / `not_contains` |
| README del skill | `skills/epic-analyze/README.md` («What it does») | describe solo las familias INT, SAL y MAD |
| Consumidor del reporte | `skills/epic-refine/SKILL.md:127-148` | lee cualquier bloque `### H-NNN …`; un código que no está en su tabla queda «Fuera de alcance», con responsable `PO` y nota `código no reconocido por esta versión de epic-refine` |
| Línea `Archivos de cambio` | `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md` | **no existe aún**: la añade STORY-207 (PLAN/DONE, sin implementar) en `## 🔗 Notas adicionales …` con la forma fija `` - **Archivos de cambio:** `<ruta>`, `<otra/ruta>` `` (`changes/STORY-207-…/design.md:111`) |

Restricciones que condicionan el diseño:

- **ADR-0024, «Unidad de costo»:** las rutas son literales, relativas a `REPO_ROOT`, entre backticks y sin globs. Solo
  cuentan las de la línea `Archivos de cambio`, nunca las del contexto, los criterios, las reglas, las notas o el fuera
  de alcance. Los artefactos de la propia historia y los archivos índice (`docs/index.md`, `docs/decisions/README.md`,
  `CHANGELOG.md`) no cuentan. Una historia sin la línea no tiene superficie declarada.
- **G-02 / G-06** (`docs/policies/validation-contract-policy.md`): vocabulario `APPROVED | NEEDS-REFINEMENT` y
  `verdict` en frontmatter. `scripts/verify-validation-contract.js` valida el template del reporte, que esta historia no
  cambia.
- **Principio 11** (evals primero) y **principio 14** (`npm run test:eval` manual) de `docs/constitution.md`.
- `scripts/verify-eval-inventory.js` exige `cases[]` no vacío e IDs `TC-NNN` únicos.
- **Solo lectura:** `/epic-analyze` escribe únicamente `<EPIC_DIR>/epic-analyze-report.md` (`SKILL.md:76`).

## Goals / Non-Goals

**Goals:**

- `/epic-analyze` emite un DES-01 (WARNING) por cada archivo de cambio que no es índice y que comparten dos o más
  historias hijas activas, con la ruta y la ubicación de la línea en cada `story.md`. // satisface: AC-1, AC-3
- Las rutas fuera de la línea `Archivos de cambio`, los archivos índice, los artefactos propios y las historias sin la
  línea no producen DES-01. // satisface: AC-2
- Las historias archivadas en `changes/archive/` y las canceladas no cuentan. // satisface: AC-3
- `DES-` precede a `INT-` en el orden determinista, y las reglas de INT, SAL y MAD no cambian. // satisface: AC-1, AC-2, CNF-2
- Los casos de DES-01 existen en `evals.json` antes del cambio en `SKILL.md`. // satisface: CNF-1

**Non-Goals:**

- Que `/epic-refine` corrija DES-01: lo trata como código no reconocido, fuera de alcance y con responsable `PO`, lo que
  ya es el comportamiento deseado (ADR-0024: la reagrupación tras asignar IDs es manual).
- Inferir la superficie de las rutas citadas en otras secciones (ADR-0024, «Alternativas»).
- Leer o emitir la complejidad del cambio (`mecánica` / `local` / `estructural`): la línea no la declara, y C-1 deja esa
  valoración al PO.
- Aplicar el umbral de tamaño de ADR-0024 o los criterios C-2 a C-5: son de STORY-202 y STORY-203.
- Escribir la línea `Archivos de cambio` (STORY-207 y STORY-202) ni cambiar el template del reporte.

## Decisions

### D-1 — Paso 5d «Superficie de cambio (familia DES)» // satisface: AC-1, AC-2, AC-3 (Regla-1, Regla-3)

La familia DES entra como **Paso 5d**, tras el Paso 5c (MAD) y antes del Paso 6 (veredicto). Usa el universo del
Paso 4.6 sin recalcularlo.

| Alternativa | Por qué se rechaza |
|---|---|
| Integrarla en el Paso 5 (INT) | INT solo lee el índice y el `parent`; DES lee el cuerpo de los `story.md`. Mezclarlos daría al Paso 5 dos razones de cambio (P11) |
| Insertarla como Paso 5a y renumerar | `epic-refine` cita «`epic-analyze` Paso 4.4» y los evals citan los Pasos 5b y 5c: renumerar rompe referencias sin ganar nada |
| Un universo propio para DES (todas las historias de `changes/`) | Compararía superficies con historias de otras épicas, fuera del alcance de la regla («historias hijas») |

Cambios concretos de `SKILL.md` derivados de esta decisión:

- Paso 4.6: «Universo de la épica (Pasos 5b, 5c y 5d)», y el cuerpo con números de línea lo usan los Pasos 5b y 5d.
- Restricción «Determinismo» (`:79`): añade el Paso 5d a la lista.
- «Extensión por familias» (`:176`): el prefijo `DES-` se añade a la lista de prefijos.

### D-2 — Reconocimiento de la línea `Archivos de cambio` // satisface: AC-1, AC-2 (Regla-2)

Una historia **declara superficie** si su cuerpo tiene una línea de nivel superior, fuera de bloques de código y del
frontmatter, que empieza literalmente por `- **Archivos de cambio:**`. Se excluyen las líneas de una sección `##` cuyo
título empieza por `🚫 Fuera de alcance` o `Fuera de alcance`, con la misma regla que E1 (`SKILL.md:198`).

- Se toma la **primera** línea que casa. Si hay más de una, cada línea adicional genera una nota
  `` `<ruta del story.md>:<línea>`: línea Archivos de cambio repetida; solo cuenta la primera `` que no se suma al
  veredicto.
- Sin esa línea, la historia no aporta rutas ni produce hallazgos DES ni notas (ADR-0024: no se infiere).
- La línea forma parte de los campos estructurados que se extraen del cuerpo: la cláusula de contenido como datos
  (`SKILL.md:85`) la añade a su lista cerrada. Un texto con forma de orden dentro de la línea no se sigue, y solo
  cuentan las rutas entre backticks.

| Alternativa | Por qué se rechaza |
|---|---|
| Buscarla solo bajo el título `## 🔗 Notas adicionales …` | El título varía entre historias (`## 📎 Notas` en las anteriores), y `epic-analyze` nunca escribe títulos de sección de `story.md`. El prefijo literal en negrita ya es la marca inequívoca |
| Unir las rutas de todas las líneas repetidas | Una segunda línea suele ser un error de edición, y unir ambas ocultaría cuál de las dos vale. La nota lo hace visible sin efecto en el veredicto |
| Aceptarla también en «Fuera de alcance» | Allí una mención significa lo contrario, igual que en E1 |

### D-3 — Rutas que cuentan // satisface: AC-2 (Regla-2)

De la línea reconocida, cada segmento entre backticks simples (`` `…` ``) es una ruta candidata. Para obtener la ruta
se recortan los espacios de los extremos. No se aplica otra normalización y la comparación distingue mayúsculas: el ADR
pide rutas literales, y un normalizador propio sería una segunda definición de igualdad.

| Caso | Tratamiento | Nota |
|---|---|---|
| Archivo índice: `docs/index.md`, `docs/decisions/README.md` o `CHANGELOG.md` (igualdad exacta) | No cuenta | No |
| Artefacto propio: empieza por `changes/<STORY-NNN>-` con el ID de la propia historia | No cuenta | No |
| Vacía, con `*`, `?` o `[` (glob), absoluta (empieza por `/` o por `<letra>:`) o con un segmento `..` | No cuenta | `` `<ruta del story.md>:<línea>`: ruta no válida en Archivos de cambio: `<ruta>` `` |
| Repetida en la misma línea | Cuenta una vez | No |
| Cualquier otra | Cuenta | — |

Texto fuera de los backticks (separadores `, `, comentarios) se ignora.

Si una línea no aporta ninguna ruta entre backticks, la historia declara una superficie vacía y no genera nota: no hay
nada que comparar.

### D-4 — Agrupación y condición de DES-01 // satisface: AC-1, AC-3 (Regla-1)

1. Historias elegibles: las del universo (Paso 4.6, ya sin `CANCELED`) cuyo `story.md` está en `changes/STORY-*/`.
   Las de `changes/archive/` se excluyen. Una historia archivada ya se entregó o se canceló, y no se puede
   reagrupar. La regla del ADR habla de historias «que siguen en `changes/`».
2. Para cada ruta que cuenta (D-3), el conjunto de historias elegibles que la declaran.
3. Cada ruta con **≥ 2** historias produce **un** DES-01, independientemente del número de historias: uno por archivo,
   no uno por pareja.

Las historias con INT-02 o INT-04 sí cuentan, por la misma razón que en SAL y MAD (`SKILL.md:152`).

| Alternativa | Por qué se rechaza |
|---|---|
| Un hallazgo por pareja de historias | Con tres historias darían tres hallazgos para un solo archivo. El ADR fija uno por archivo, y si se multiplicara el conteo se superaría el umbral de WARNING sin necesidad |
| Contar las archivadas con evidencia de nota | Ya no se pueden reagrupar. El aviso solo tiene sentido antes de planificar |
| Un hallazgo por historia con el listado de archivos compartidos | La acción («reagrupar») depende del archivo. Agrupar por historia repetiría el mismo archivo en varios hallazgos |

### D-5 — Forma del hallazgo DES-01 // satisface: AC-1, AC-3 (Regla-1)

Fila del catálogo DES en el Paso 5d, con las columnas del catálogo INT:

| Código | Severidad | Condición | Elemento | Evidencia | Acción sugerida |
|---|---|---|---|---|---|
| DES-01 | WARNING | Un archivo de cambio que no es índice aparece en la línea `Archivos de cambio` de ≥ 2 historias hijas que siguen en `changes/` | La ruta del archivo | `<ruta del story.md>:<línea de Archivos de cambio>` de **cada** historia, por `STORY-NNN` ascendente | `Reagrupar las historias antes de planificar (C-1 de ADR-0024)` |

- Título del bloque en el reporte: `### H-NNN [WARNING] — DES-01: Archivo de cambio compartido`.
- La ruta y las ubicaciones van en código en línea, igual que el resto de valores citados (`SKILL.md:85`). Las
  ubicaciones se separan con ` · `, el mismo separador que usa la evidencia de INT-04.
- Ejemplo del bloque, con las rutas del eval TC-039:
  - **Elemento:** `` `skills/listado/SKILL.md` ``
  - **Evidencia:** `` `changes/STORY-201-listar-clientes/story.md:10` · `changes/STORY-202-filtrar-clientes/story.md:10` ``
  - **Acción sugerida:** `Reagrupar las historias antes de planificar (C-1 de ADR-0024)`

| Alternativa | Por qué se rechaza |
|---|---|
| Severidad ERROR | ADR-0024 la fija como WARNING: compartir un archivo con cambios mecánicos no obliga a fusionar (C-1), y el PO decide |
| Columna «Ubicación» y «Recomendación» con los nombres del ADR | El template y `epic-refine` leen **Evidencia** y **Acción sugerida**. Renombrar rompería al consumidor |

### D-6 — Orden determinista y veredicto // satisface: AC-1, CNF-2 (Regla-3)

- El orden de códigos pasa a ser `DES-` < `INT-` < `MAD-` < `SAL-` (`SKILL.md:174`).
- Los DES-01 no tienen línea en `epic.md`. Se ordenan por la ruta del elemento, por comparación ordinal de cadenas (orden
  de puntos de código), y `H-NNN` se numera después de ordenar todas las familias, como hoy.
- El Paso 6 no cambia de regla: cada DES-01 suma un WARNING (nota de la historia, «Punto de partida»). Se añade
  solo la frase «Los DES-01 cuentan como cualquier otro WARNING».

| Alternativa | Por qué se rechaza |
|---|---|
| Ordenar los DES-01 por la primera historia que declara la ruta | Dos archivos de las mismas historias empatarían, y haría falta un segundo criterio. La ruta es única por hallazgo |
| Orden alfabético por la configuración regional (locale) | Depende del entorno. El orden ordinal es reproducible (CNF-2) |
| Excluir DES del umbral de WARNING | Cambiaría la regla del Paso 6, que el ADR deja intacta |

### D-7 — Superficies del reporte que no cambian // satisface: AC-2 (Regla-3)

- **Template del reporte:** sin cambios. Los bloques de hallazgo son genéricos por código, y la regla «Extensión por
  familias» permite una familia sin clave propia.
- **Tabla `indice-historias`:** su columna «Estado» sigue mostrando solo los códigos INT (`SKILL.md:297`). DES no es un
  defecto del índice.
- **`resumen`:** sin métrica nueva. El conteo de WARNING ya incluye los DES-01.
- **`epic-refine`:** sin cambios (ver Non-Goals).

| Alternativa | Por qué se rechaza |
|---|---|
| Añadir al `resumen` la métrica «Archivos compartidos: <k>» | Exige cambiar el template central y el seed, lo que valida `verify-validation-contract`, para mostrar un dato que ya listan los hallazgos (P12) |
| Una sección `superficie-cambio` con la matriz ruta × historia | Duplica los hallazgos y añade una clave que el template central de un proyecto no tendría |

### D-8 — Textos de `SKILL.md` y `README.md` que nombran las familias // satisface: AC-1

Para mantener la veracidad (AGENTS.md), los textos que enumeran las familias incorporan DES. Son cambios mecánicos:

- `SKILL.md`: `description` del frontmatter («…, la madurez de esas historias y los archivos de cambio que comparten, con
  hallazgos y veredicto»), `## Objetivo`, la lista «Qué hace este skill» (una viñeta DES), la tabla de `## Entrada`
  (la fila `story.md` añade la línea `Archivos de cambio`), «Verificación del flujo» (cada DES-01 cita ≥ 2
  ubicaciones) y la tabla de `## Salida` («Hallazgos DES, INT, MAD y SAL»).
- `README.md`: «What it does» añade la familia DES (sobre-desglose).

Ver CR-001: `README.md` no figura en la línea `Archivos de cambio` de la historia.

### D-9 — Evals primero // satisface: CNF-1, AC-1, AC-2, AC-3

Los casos se añaden a `skills/epic-analyze/evals/evals.json` **antes** del cambio en `SKILL.md`. Se sube `version`
`1.7.0` → `1.8.0`, y se añade a `description` la frase «desde STORY-204 añade la familia DES (DES-01, WARNING: un
archivo de cambio de la línea `Archivos de cambio` compartido por ≥ 2 historias hijas activas)». Las fixtures siguen la
forma de TC-029: `epic_md_lines`, `stories[].body_lines` numeradas, `stories_note`, `templates` y `today`. En todas, las
historias cubren el criterio de salida y `SMOKE-1` por mención E1, así que SAL no añade hallazgos.

| ID | Tipo | AC | Fixture | `contains` | `not_contains` |
|---|---|---|---|---|---|
| TC-039 `archivo-compartido-des-01-precede-a-int-05` | happy-path | AC-1 | STORY-201 y STORY-202 (`SPECIFY/DONE`, F2) con `` - **Archivos de cambio:** `skills/listado/SKILL.md` `` en su línea 10; F1 `- Exportar CSV: exporta el listado.` en `epic.md:20` | `DES-01`, `skills/listado/SKILL.md`, `changes/STORY-201-listar-clientes/story.md:10`, `changes/STORY-202-filtrar-clientes/story.md:10`, `H-001 [WARNING] — DES-01`, `H-002 [WARNING] — INT-05`, `warnings: 2`, `verdict: APPROVED` | `H-001 [WARNING] — INT-05`, `H-003`, `epic.md ===`, `story.md ===` |
| TC-040 `indice-y-referencias-de-contexto-sin-des` | edge-case | AC-2 | STORY-201 (`` `docs/index.md`, `skills/alta/SKILL.md` ``) y STORY-202 (`` `docs/index.md`, `skills/baja/SKILL.md` ``); ambas citan `skills/listado/SKILL.md` en un `### AC-1`; STORY-203, sin la línea, lo cita en `## 🔗 Notas adicionales` | `verdict: APPROVED`, `warnings: 0`, `Sin hallazgos.` | `DES-01`, `INT-0`, `SAL-0`, `MAD-0` |
| TC-041 `tres-historias-un-solo-des-01` | happy-path | AC-3 (fila «ninguna») | STORY-201, STORY-202 y STORY-203 activas, las tres con `` `skills/listado/SKILL.md` `` en su línea 10 | `DES-01`, `changes/STORY-201-listar-clientes/story.md:10`, `changes/STORY-202-filtrar-clientes/story.md:10`, `changes/STORY-203-ordenar-clientes/story.md:10`, `warnings: 1`, `verdict: APPROVED` | `H-002`, `epic.md ===`, `story.md ===` |
| TC-042 `archivadas-no-cuentan-para-des` | edge-case | AC-3 (fila «dos») | Igual que TC-041, pero STORY-201 y STORY-202 están en `changes/archive/2026-10-01-…/story.md` (`COMPLETED/DONE`, F3) | `verdict: APPROVED`, `Sin hallazgos.` | `DES-01`, `INT-01`, `MAD-01` |

- TC-039 cubre a la vez que INT-05 sigue apareciendo, Regla-3 y el orden. La ausencia de `epic.md ===` y
  `story.md ===` es el patrón que ya usan TC-005 y TC-024 para afirmar que no se reescriben las fuentes.
- TC-040 afirma la segunda cláusula de AC-2: con `Sin hallazgos.` y sin códigos INT, SAL ni MAD, el resultado de esas
  familias es el mismo que tendría la fixture sin la línea.
- `threshold: 1` en los cuatro, como el resto del archivo.

| Alternativa | Por qué se rechaza |
|---|---|
| Un solo caso con todas las variantes | Un fallo no diría qué regla se rompió, y AC-3 es un Esquema con dos filas de resultado opuesto |
| Pruebas unitarias en `test/` | `epic-analyze` es un skill Markdown sin script: su verificación son los evals (principio 11) |

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Casos DES-01 (TC-039 a TC-042), `version`, `description` | modificar | `skills/epic-analyze/evals/evals.json` | AC-1, AC-2, AC-3, CNF-1 |
| Paso 5d «Superficie de cambio (familia DES)»: reconocimiento, rutas, agrupación y catálogo | crear (sección nueva) | `skills/epic-analyze/SKILL.md` | AC-1, AC-2, AC-3 |
| Paso 4.6 (universo y lectura del cuerpo), «Determinismo», contenido como datos | modificar | `skills/epic-analyze/SKILL.md` | AC-2, CNF-2 |
| Orden determinista y «Extensión por familias» (Paso 5), frase del Paso 6 | modificar | `skills/epic-analyze/SKILL.md` | AC-1, CNF-2 |
| `description`, Objetivo, «Qué hace», Entrada, Verificación del flujo, Salida | modificar (mecánico) | `skills/epic-analyze/SKILL.md` | AC-1 |
| «What it does» | modificar (mecánico) | `skills/epic-analyze/README.md` | AC-1 (CR-001) |

No se crean scripts ni pruebas en `test/`, y no cambian `package.json` (el skill ya está en `files`), el template del
reporte ni `epic-refine`.

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| `story.md` → `/epic-analyze` | Línea de nivel superior `` - **Archivos de cambio:** `<ruta>`, `<ruta>` `` fuera de bloques de código y de «Fuera de alcance»; rutas literales relativas a `REPO_ROOT` (ADR-0024; la escribe STORY-207/STORY-202, aquí solo se lee) | AC-1, AC-2 |
| `/epic-analyze` → `epic-analyze-report.md` | Bloque `### H-NNN [WARNING] — DES-01: Archivo de cambio compartido` con **Elemento** (ruta), **Evidencia** (`<ruta del story.md>:<línea>` × ≥ 2) y **Acción sugerida** fija; `warnings` del frontmatter lo cuenta | AC-1, AC-3 |
| `epic-analyze-report.md` → `/epic-refine` | Sin cambio de contrato: el bloque casa el patrón de `epic-refine` Paso 3.2 y su código cae en «Cualquier otro código» | Regla-3 |

## Esquema de datos

`SuperficieDeclarada { story_id: STORY-NNN, story_path, linea: entero, rutas: conjunto<cadena> }`. Solo existe para
las historias elegibles (D-4) que declaran la línea (D-2).

`HallazgoDES { codigo: "DES-01", severidad: WARNING, elemento: ruta, evidencia: lista<"<story_path>:<linea>"> (≥ 2,
por STORY-NNN asc.), accion: texto fijo }`. Es el mismo registro `{ id, codigo, severidad, elemento, evidencia[], accion }`
del Paso 5 (`SKILL.md:172`).

## Flujos clave

### F-1 — Archivo compartido (AC-1)

Paso 4.6 calcula el universo {STORY-201, STORY-202} → Paso 5 emite INT-05 por la F1 de `epic.md:20` → Pasos 5b y 5c
no emiten hallazgos → Paso 5d: las dos historias son elegibles, sus líneas 10 declaran `skills/listado/SKILL.md`, la
ruta cuenta y tiene 2 historias → un DES-01 → el orden DES < INT da H-001 DES-01 y H-002 INT-05 → Paso 6: 0 ERROR y
2 WARNING dan `APPROVED` → Paso 8 escribe solo el reporte.

### F-2 — Sin superficie compartida (AC-2)

Paso 5d: STORY-201 y STORY-202 comparten solo `docs/index.md`, que es índice y no cuenta. Sus otras rutas son
distintas. La cita de `skills/listado/SKILL.md` en un AC no es la línea. STORY-203 no declara superficie → sin DES-01.
Los Pasos 5, 5b y 5c no leen la línea, así que sus hallazgos no varían.

### F-3 — Archivadas (AC-3, fila «dos»)

Paso 4.6 incluye las tres historias en el universo (cuentan para INT, SAL y MAD) → Paso 5d solo considera elegible a
STORY-203, que sigue en `changes/` → ninguna ruta llega a 2 historias → sin DES-01.

### Degradación (P7)

| Fallo | Comportamiento |
|---|---|
| Cuerpo de `story.md` ilegible | Ya genera una nota en el Paso 4.6 y la historia no aporta superficie: no aborta |
| Línea repetida o ruta no válida | Nota en `notas-analisis` (D-2, D-3), sin efecto en el veredicto |
| Ninguna historia declara la línea (estado actual, antes de STORY-207/STORY-202) | El Paso 5d no emite nada. El reporte queda igual que antes de esta historia |

### Puntos de cambio (P6)

- **Lista de archivos índice:** vive en una sola frase del Paso 5d, copiada de ADR-0024. Si un ADR nuevo la amplía, se
  cambia solo esa frase.
- **Nuevos códigos DES** (p. ej. un DES-02 para el umbral de tamaño): el catálogo del Paso 5d es una tabla y el orden
  ya es por código.

## Decisiones de complejidad justificada

- **Exclusión de «Fuera de alcance» en D-2:** añade una condición, pero reutiliza la regla ya definida para E1 y evita un
  falso positivo que un autor podría escribir citando la plantilla.
- **Notas para rutas no válidas y líneas repetidas:** podrían omitirse en silencio. Una nota es más barata que un
  hallazgo y hace visible un error de autoría que, si no, desactivaría DES-01 sin que nadie lo vea.
- **Excluir archivadas pero no las INT-02/INT-04:** son dos criterios distintos. El primero depende de que la historia
  se pueda reagrupar, el segundo de no duplicar defectos de otra familia.

## Contratos de verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Dos historias activas con la misma ruta → un DES-01 con las dos ubicaciones, antes que INT-05 | TC-039 (`npm run test:eval -- epic-analyze`, manual) | AC-1 |
| 2 | Índices, citas en AC o notas e historias sin la línea → sin DES-01 ni cambios en INT/SAL/MAD | TC-040 | AC-2 |
| 3 | Tres historias activas → un solo DES-01 con tres ubicaciones | TC-041 | AC-3 |
| 4 | Dos de tres archivadas → sin DES-01 | TC-042 | AC-3 |
| 5 | IDs `TC-NNN` únicos y JSON válido | `npm run verify:repository` (`verify-eval-inventory`) | CNF-1, CNF-3 |
| 6 | Pruebas unitarias y gate verdes | `npm test` y `npm run verify:repository` | CNF-3 |
| 7 | Mismas fuentes → mismo orden de DES-01 | Revisión del Paso 5d: orden ordinal por ruta (D-6) | CNF-2 |

## Risks / Trade-offs

- [Hasta que se implementen STORY-207 y STORY-202, ninguna historia declara la línea, así que DES-01 no se dispara en
  épicas reales] → Es lo que prevé ADR-0024 («Sin la línea, una historia no tiene umbral ni DES-01»). Los evals usan
  fixtures con la línea.
- [DES-01 avisa también cuando el cambio compartido es mecánico, y C-1 no obliga a fusionar en ese caso] → La severidad
  es WARNING y la acción remite a C-1, que incluye esa excepción. El PO decide.
- [Varios DES-01 empujan el veredicto a `NEEDS-REFINEMENT` (> 3 WARNING)] → Es el efecto buscado: cuatro o más
  archivos compartidos indican un desglose caro (nota «Punto de partida» de la historia).
- [La igualdad literal no detecta `./skills/x/SKILL.md` frente a `skills/x/SKILL.md`] → El ADR exige rutas relativas
  literales. Una variante así es un error de autoría que el aviso no debe adivinar.
- [`epic-refine` reporta DES-01 como «código no reconocido»] → Es el comportamiento correcto (Non-Goals). Si se quiere
  una acción específica en `epic-refine`, hace falta otra historia.

## Open Questions

Ninguna: ADR-0024 fija la regla, y las decisiones D-1 a D-9 resuelven su aplicación.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 → D-1, D-4, D-5, D-6, TC-039; AC-2 → D-2, D-3, D-7, TC-040; AC-3 → D-4, TC-041, TC-042; CNF-1 →
  D-9; CNF-2 → D-6; CNF-3 → contrato 6.
- **Ambigüedad:** se fijaron el reconocimiento de la línea (prefijo literal, primera aparición), la igualdad de rutas
  (literal tras recortar espacios) y el orden (ordinal por ruta).
- **Nombres:** se usan siempre «archivo de cambio», «línea `Archivos de cambio`», «archivo índice», «historias hijas» y
  «sobre-desglose», el vocabulario de ADR-0024 y de la historia.
- **Estructura:** el Paso 5d solo depende del universo del Paso 4.6 y escribe en la lista común de hallazgos, sin
  dependencias cíclicas. Ningún paso existente lee lo que produce el 5d.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: `skills/epic-analyze/README.md` describe las familias de hallazgos («What it does»: INT, SAL y MAD).
  Si no se actualiza, quedará desfasado al añadir DES (regla de veracidad de AGENTS.md). La línea `Archivos de cambio`
  de la historia solo declara `SKILL.md` y `evals.json`.
- **Documento afectado**: story.md
- **Acción requerida**: añadir `` `skills/epic-analyze/README.md` `` a la línea `Archivos de cambio` de `story.md`
  (cambio mecánico; no altera el tamaño ni los ACs). Mientras tanto, el diseño lo incluye en D-8.
