---
name: story-design
description: >-
  Genera design.md documentando el diseño técnico de una historia antes de implementar.
  Usar para crear el puente entre criterios de aceptación y código.
  Invocar para "diseño técnico", "generar design", "crear design.md", "story-design"
  o "decisiones técnicas antes de codificar".
---

# Skill: `/story-design`

## Objetivo

Produce `design.md`: las decisiones técnicas que modelan el sistema antes de escribir código.
La estructura la dicta el template leído en runtime; el contenido técnico (stack, esquemas, convenciones) se extrae del proyecto, nunca se inventa.
**Regla de suficiencia:** el diseño está terminado cuando un desarrollador puede implementar la historia sin tomar decisiones de arquitectura o diseño adicionales.

## Parámetros

| Parámetro | Descripción |
|---|---|
| `{story_id}` | ID de la historia (ej. `STORY-057`). Requiere `changes/<STORY-NNN>-<slug>/story.md` con criterios de aceptación numerados (AC-1 … AC-N) |
| `{story_path}` | Ruta explícita al directorio de la historia (opcional) |
| `--template {path}` | Ruta al template de diseño (opcional; por defecto `assets/design-template.md`, con fallback interno) |
| `--output {path}` | Ruta de salida del documento (opcional) |
| Modo manual | `/story-design {story_id}`: interactivo, muestra el resumen de calidad y pide confirmación antes de cerrar |
| Modo Agent | Invocado por orquestador: guarda sin confirmación y reporta al orquestador |

Fuentes opcionales: `docs/constitution.md`, el DoD de `## DoD aplicable` y el archivo de dependencias del proyecto. Sin herramientas externas.

## DoD aplicable

| Elemento | Valor |
|---|---|
| Etapa | `plan` |
| Archivo | `docs/guardrails/dod-story-plan.md` |
| Override | `sddf.config.yaml › guardrails.dod.story.plan` |
| Enforcement | el campo `enforcement` del frontmatter del archivo: `error` bloquea la transición; `warn` informa los criterios incumplidos sin bloquear |

Resolución (primera coincidencia):

1. `sddf.config.yaml › guardrails.dod.story.plan` → `docs/guardrails/<slug>.md`
2. Convención: `docs/guardrails/dod-story-plan.md`
3. Ninguno existe → emitir `⚠️ DoD de la etapa plan no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic` y continuar sin criterios de calidad del DoD.

Se carga **solo** ese archivo: sus criterios son todas sus líneas `- [ ]`. Se carga como contexto de calidad en el Paso 3 (el diseño contribuye a la etapa PLAN); `story-design` no bloquea por él.

## Reglas

- Solo abstracciones, contratos y esquemas: nada de código de implementación (va a `tasks.md`).
- Solo se escriben archivos `.md` de diseño: no se modifica ningún archivo del código fuente ni `story.md`.
- Todo elemento de diseño anota el AC que satisface: `// satisface: AC-{n}`.
- Antes de diseñar algo nuevo, se verifica si ya existe un componente reutilizable en el proyecto.
- Los nombres de componentes usan el vocabulario del dominio de la historia, no nombres técnicos genéricos.
- No hay decisiones aplazadas: toda ambigüedad se resuelve en el diseño o se registra como CR.
- Todo contenido técnico tiene origen trazable en las fuentes del proyecto.
- Presupuesto: `design.md` ≤ 200 líneas. Si el borrador lo supera, se compacta antes de guardar; si no cabe, se registra un CR que sugiere `/story-split` y se guarda dentro del presupuesto.
- No se copian de `story.md` la narrativa, el Gherkin, las reglas, los CNF ni la lista de fuera de alcance: se remite por ID (`AC-n`, `Regla-n`, `CNF-n`).
- No se copian los comentarios ni los placeholders del template.
- Se conservan los encabezados del template y las anotaciones `// satisface: AC-n`: los leen `story-tasking`, `story-testcases`, `story-analyze`, `story-fix-plan` y los skills de implementación.
- Los `.md` generados se guardan en UTF-8 sin BOM; caracteres como `Ã³` o `ðŸ“–` indican un error de codificación que hay que corregir.

## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.


### Paso 1 — Resolver parámetros de entrada

#### 1a. Resolución del story_id

Si no se proporcionó ningún argumento, preguntar:
```
¿A qué historia quieres generar el diseño?
Proporciona el ID (ej. STORY-057) o la ruta completa al directorio.
```

#### 1b. Resolución del directorio de la historia (primera coincidencia)

1. Ruta explícita `{story_path}` si se proporcionó
2. Glob `changes/{story_id}-*/` — directorio cuyo nombre comienza con el ID
3. Si no se encuentra ninguno, o el directorio no tiene `story.md`: emitir el mensaje de `### Manejo de errores` y detener sin escribir

#### 1c. Resolución del template (primera coincidencia)

1. Ruta explícita `--template {path}` si se proporcionó
2. `assets/design-template.md`
3. Template interno de fallback (definido en la sección `## Salida`)

Informar qué template se está usando:
```
✓ Template: <ruta-del-template>  [externo | fallback interno]
```

#### 1d. Resolución de la ruta de salida (primera coincidencia)

1. Ruta explícita `--output {path}` si se proporcionó
2. `{directorio_historia}/design.md`

Si `design.md` **ya existe** en la ruta de salida, preguntar al usuario:
```
El archivo design.md ya existe en: <ruta>
¿Qué deseas hacer?
  (r) Regenerar — reemplazar el contenido existente
  (n) No modificar — saltar la generación
```
- `n` / `no modificar`: informar que se saltó y terminar
- `r` / `regenerar`: continuar

### Paso 2 — Leer la historia

Leer `story.md` y registrar: `id`, `slug`, `parent`, título, los AC numerados (referencia de trazabilidad), condiciones de borde y escenarios alternativos, restricciones, reglas y requisitos no funcionales.
Si hay casos de prueba en el directorio de la historia, leerlos: señalan qué diseñar con precisión.

### Paso 3 — Extraer contexto técnico del proyecto

**Configuración del proyecto:**
- `docs/constitution.md` — stack, convenciones, principios y restricciones de diseño.
  - Si no existe, buscar la ruta heredada `docs/policies/constitution.md`; si existe, usarla y emitir:
    ```
    ⚠️ policies/constitution.md está deprecado — muévelo a la raíz de docs/ (constitution.md)
    ```
  - Si no existe ninguna: emitir advertencia y continuar
    ```
    ⚠️ No se encontró docs/constitution.md
       El diseño se generará sin restricciones técnicas explícitas del proyecto.
       Para definir políticas del proyecto, ejecuta /sddf-constitution.
    ```
- DoD de la etapa `plan`, resuelto según `## DoD aplicable`.
  - Si no se resuelve ningún archivo: emitir advertencia y continuar
    ```
    ⚠️ DoD de la etapa plan no encontrado (probado: <rutas>) → crea el archivo o ejecuta /memory-system migrate --from=dod-monolithic
       El diseño se generará sin criterios de calidad explícitos del proyecto.
       Para definir la Definition of Done del proyecto, ejecuta /sddf-constitution.
    ```

**Código existente:**
- Archivo de dependencias: el primero que exista de `package.json`, `requirements.txt`, `go.mod`, `pom.xml`.
- Estructura de directorios del módulo más cercano a la historia e implementaciones similares.

Registrar: stack real, patrón arquitectónico detectado (no asumido), convenciones de nomenclatura y estándares de interfaces.

### Paso 3b — Cargar skills complementarios de la fase `plan`

Leer `<REPO_ROOT>/sddf.config.yaml`. Si no existe, emitir y continuar con el Paso 4:

```
⚠️ No se encontró sddf.config.yaml
   Se omite la carga de skills complementarios. Continúa con flujo genérico.
```

Obtener `skills.plan` (lista de skills complementarios):
- `type: reference`: leer todos los `.md` de `references_path`, añadirlos al contexto como "Guías de referencia: <nombre-skill>" y emitir `[OK] Contexto enriquecido con referencias de <nombre-skill>`.
- `type: delegate`: invocarlo con `story.md` como entrada; produce su artefacto (`skill.output`). Si falla con `required: false`, advertir y continuar; con `required: true`, detener con error.

Si un delegate produjo `design.md`, saltar los Pasos 4–7 e ir al Paso 8. Si solo hubo references, seguir al Paso 4 con el contexto enriquecido.

### Paso 4 — Leer el template en tiempo de ejecución

Leer el template del Paso 1 e identificar sus secciones y jerarquía, placeholders (`{...}` o `<...>`), filas de ejemplo de tablas y comentarios de instrucción o condicionales.
La estructura del documento la dicta el template, no este skill: si tiene 3 secciones, el diseño tiene 3.

### Paso 5 — Completar el template

Por cada sección y placeholder:

1. Identificar la decisión técnica que exige.
2. Resolverla con los AC del Paso 2 y el contexto del Paso 3.
3. Aplicar los principios P1–P12 (tabla del Paso 6) mientras se escribe.
4. Anotar `// satisface: AC-{n}` en cada componente, interfaz o decisión (P2).
5. Si una sección no aplica, escribir `N/A — {razón}` en lugar de omitirla.

Además:
- Cada AC tiene al menos un elemento de diseño que lo cubre.
- Nombres, rutas y formatos son los reales del proyecto.
- Lo incierto se decide aquí o se registra como CR (Paso 7).
- Las elecciones no obvias se justifican en `## Decisiones de Complejidad Justificada` (P12).
- Se aplican las reglas de presupuesto, remisión por ID, no copia y encabezados de `## Reglas`.

**Frontmatter del documento generado:**
```yaml
alwaysApply: false
type: design
id: <STORY-NNN>              # ID de la historia origen
slug: <slug-historia>-design
title: "Design: <título>"
story: <STORY-NNN>
parent: <parent de story.md>
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
related:
  - <slug-historia>
```

### Paso 6 — Checklist de principios

Recorrer esta tabla sobre el borrador del Paso 5, empezando por P10 (lo conceptual antes que el formato). Por cada fila que falle: corregir el diseño, o registrar un CR si no puede resolverse sin retroalimentar a la historia.

| Principio | Se comprueba que | Señal de fallo |
|---|---|---|
| P1 Alternativas consideradas | Cada decisión significativa tiene al menos 2 alternativas descartadas con su motivo | Una única solución sin alternativas evaluadas |
| P2 Trazabilidad requisito → diseño | Todo AC tiene un elemento de diseño y cada componente, interfaz y decisión anota el AC que satisface | Elementos sin AC, o AC sin elemento que lo cubra |
| P3 Reutilización antes de crear | Se inspeccionó el código (Paso 3) y se nombra el patrón o componente reutilizado | Componentes nuevos sin verificar si existen equivalentes |
| P4 Distancia intelectual mínima | Los nombres de componentes e interfaces son reconocibles desde el lenguaje de la historia | Nombres técnicos genéricos ajenos al dominio |
| P5 Uniformidad e integración | Toda interfaz entre componentes está definida y los nombres siguen las convenciones del Paso 3 | Interfaces implícitas o nombres fuera de convención |
| P6 Diseño para el cambio | Se documentan los puntos de variación esperados (p. ej. cambio de proveedor) con bajo acoplamiento | Componentes con varias responsabilidades o dependencias costosas de cambiar |
| P7 Degradación gradual | Cada dependencia externa o componente crítico tiene comportamiento ante fallo (reintentos, fallback, circuit breaker…) | Se asume que todo funciona siempre |
| P8 Diseño ≠ programación | Solo hay firmas, esquemas abstractos, diagramas y contratos | Bloques de código con lógica de implementación |
| P9 Autoevaluación de calidad | Sin dependencias cíclicas, una razón de cambio por componente e interfaces estrechas (pocos parámetros) | No se evaluó la estructura del diseño |
| P10 Revisión conceptual primero | ¿Todos los AC tienen cobertura? ¿Algún componente hace dos cosas no relacionadas? ¿Un mismo concepto tiene varios nombres? | Pasa el formato con omisiones, ambigüedad o nombres inconsistentes |
| P11 Bajo acoplamiento, alta cohesión | Cada componente se describe sin «y» entre responsabilidades y sus dependencias apuntan a contratos, no a implementaciones | Responsabilidades no relacionadas o conocimiento de los internos de otro componente |
| P12 Simplicidad (KISS, YAGNI) | Cada abstracción responde a una necesidad actual y su complejidad está justificada | Jerarquías de un solo hijo, patrones donde bastaba un condicional, capas que solo delegan |

### Paso 7 — Detectar inconsistencias (retroalimentación ascendente)

| Condición | Acción |
|---|---|
| Criterio de aceptación técnicamente inviable con la arquitectura existente | Registrar CR y notificar |
| Criterio ambiguo del que no puede derivarse un elemento de diseño concreto | Registrar CR y retroalimentar a la historia |
| Dependencia técnica no documentada en la historia | Registrar CR y notificar |
| Se descubren componentes reutilizables que evitan crear nuevos | Simplificar diseño y registrar CR |

Cada hallazgo va en `## Registro de Cambios (CR)` con esta estructura:

```
### CR-001
- **Tipo**: [inviabilidad | ambigüedad | dependencia | reutilización]
- **Descripción**: <qué se detectó>
- **Documento afectado**: story.md / design.md
- **Acción requerida**: <qué debe hacerse>
```

En modo manual: notificar al usuario y esperar instrucción antes de guardar.
En modo Agent: guardar con los CRs incluidos y reportar al orquestador.

### Paso 8 — Guardar el documento

Guardar en la ruta de salida del Paso 1, creando el directorio si no existe.
Antes de guardar, aplicar el presupuesto de `## Reglas`: compactar si supera 200 líneas; si no cabe, registrar el CR que sugiere `/story-split` y guardar dentro del presupuesto.

### Paso 9 — Confirmación interactiva (solo modo manual)

Mostrar al usuario:

```
✅ Design guardado: <ruta>/design.md

📐 Resumen:
   Historia: <STORY-NNN> — <título>
   Cobertura: <N>/<Total> criterios de aceptación cubiertos

   Elementos diseñados:
   · <N> componentes (<X> nuevos, <Y> modificados)
   · <N> interfaces definidas
   · <N> decisiones técnicas documentadas
   · <N> flujos documentados

✔ Checklist de principios: <X>/<Total> ítems pasados
   [listar cada principio con ✔ o ✗ y breve estado]

⚠️ CRs: <N>
   [listar cada CR si los hay]
```

Preguntar: "¿La solución técnica refleja correctamente la historia? ¿Necesita ajustes?"

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Historia no encontrada | `❌ No se encontró la historia {story_id} en changes/` | Detener. Sugerir `/epic-generate-stories` |
| `story.md` ausente en el directorio | `❌ No se encontró story.md en: <ruta>` | Detener. Sugerir `/epic-generate-stories` |
| Template no encontrado | — | Usar template de fallback interno. Informar al usuario |
| `constitution.md` ausente | `⚠️ No se encontró constitution.md` | Advertir y continuar |
| DoD de la etapa plan ausente | `⚠️ DoD de la etapa plan no encontrado …` | Advertir y continuar |

## Salida

- `{directorio_historia}/design.md` — documento de diseño técnico generado o actualizado.
- Estado del workitem: sin cambio (el skill no actualiza el frontmatter de `story.md`).

### Template de Fallback

Usar solo si no se encontró ningún template externo en el Paso 1. Frontmatter: el del Paso 5. Mismos encabezados y formas que `assets/design-template.md`:

```markdown
[[<slug-historia>]]

## Context
<estado verificado: rutas, tamaños, hallazgos> · Alcance: <AC-n, Regla-n, CNF-n>

## Componentes Afectados
| # | Componente | Acción | Ubicación | Satisface |
| C-1 | <componente> | <crear / modificar / eliminar> | `<ruta>` | <AC-n> |

## Interfaces
### I-1 — <nombre> // satisface: <AC-n>

## Flujos Clave
1. <paso>

## Puntos de Variación y Fallos
| Situación | Comportamiento | Satisface |

## Decisions
### D-01 — <título> // satisface: <AC-n>
Elegida: <opción y motivo>
- Alternativa: <opción> — Descartada porque <motivo>

## Decisiones de Complejidad Justificada

## Contratos de Verificación
| # | Criterio | Método | AC |
| V-1 | <criterio> | <método> | <AC-n> |

## Risks / Trade-offs
- [<riesgo>] → <mitigación>

## Registro de Cambios (CR)
Sin CRs detectados.
```
