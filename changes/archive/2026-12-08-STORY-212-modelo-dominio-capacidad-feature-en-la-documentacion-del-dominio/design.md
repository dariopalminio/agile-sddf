---
alwaysApply: false
type: design
id: STORY-212
slug: STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio-design
title: "Design: Modelo dominio-capacidad-feature en la documentación del dominio"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-212
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio
---

<!-- Referencias -->
[[STORY-212-modelo-dominio-capacidad-feature-en-la-documentacion-del-dominio]]

## Context

Historia `kind: docs` (vía ligera de ADR-0024): solo cambia los tres archivos Markdown de su línea
`Archivos de cambio`. Los tres están dentro del límite de `docs`, porque ninguno cae bajo `skills/`,
`docs/templates/`, `docs/guardrails/` ni `docs/policies/`.

Estado actual, verificado en el filesystem el 2026-12-05:

| Archivo | Situación actual | Defecto frente al glosario |
|---|---|---|
| `docs/domains/domain-story-vs-feature.md` | Sin frontmatter. Un H1, tres párrafos y un diagrama Mermaid de tres subgrafos (Changes, Specs, Código). Línea 22: `FEAT["Feature<br/>(Capacidad del sistema)"]`. | Llama «Capacidad del sistema» a la feature. No define dominio ni capacidad. |
| `docs/domains/domain-work-item-hierarchy.md` | Frontmatter `slug: domain-work-item-hierarchy`. Secciones §1 a §11. Las tablas §3 (Modelo Táctico), §5 (Cardinalidad) y §6 (Nomenclatura) listan solo Epic (L2) y Story (L1). | Solo describe épica → historia. No relaciona las historias con las features que implementan. |
| `README.md:207` | Fila `Épica (L2)` de la tabla de niveles, con el objetivo «Agrupar una parte entregable del plan (conjunto de historias).» | Define la épica como «conjunto de historias», sin la feature. |

Definiciones del glosario (`docs/domains/glossary.md`, sin frontmatter), que la historia adopta sin cambiar
(Regla-1, Non-Goal «Cambiar el glosario del dominio»):

- **Domain:** «Un **dominio** es un área funcional del producto, como compras.»
- **Capability:** «Una **capability** es una capacidad reconocible dentro de ese dominio, como gestionar pedidos.»
- **Feature:** «Una **feature** describe un comportamiento dentro de una capacidad, como cancelar un pedido.»
- **Scenery:** «Una misma feature puede haber evolucionado mediante varias historias de usuario.»

**Independencia de STORY-208.** La historia describe solo ese modelo, que ya está vigente en el glosario y en el
diagrama de `domain-story-vs-feature.md` (`US -.->|"alimenta o modifica (N a M)"| FEAT`). No describe el índice de
historias agrupado por feature de `epic.md`, que introduce STORY-208 y documenta `domain-epic-lifecycle` (CS-1 de
EPIC-032). Ninguno de sus tres archivos de cambio figura en los criterios de STORY-208, que toca la plantilla de
épica, `domain-epic-lifecycle` y los skills de épica. Por eso las dos historias se entregan en cualquier orden sin
violar la C-2 de ADR-0024.

Hechos del repositorio que condicionan el diseño:

- `git grep -n "Capacidad del sistema" -- docs README.md` devuelve hoy una sola línea:
  `docs/domains/domain-story-vs-feature.md:22`.
- Los wikilinks `[[slug]]` resuelven contra el `slug:` del frontmatter (`scripts/check-doc-links.js:159-177`; regla
  `broken-wikilink` de `/memory-system check`). `glossary.md` y `domain-story-vs-feature.md` no tienen frontmatter:
  un `[[glossary]]` o un `[[domain-story-vs-feature]]` no resuelve.
- `npm run verify:links` (`scripts/check-doc-links.js`) revisa `README.md` pero no `docs/domains/`
  (`ACTIVE_ROOTS`, líneas 17-27).
- `.gitattributes` declara `* text=auto eol=lf`: Git normaliza los finales de línea. `domain-story-vs-feature.md`
  tiene CRLF en la copia de trabajo y no termina en salto de línea.

Stack (`docs/constitution.md`): Markdown y scripts Node.js. La historia no crea ni modifica scripts.

## Goals / Non-Goals

**Goals:**
- `domain-story-vs-feature.md` define dominio, capacidad y feature con las definiciones del glosario y deja de llamar
  «Capacidad del sistema» a la feature. // satisface: AC-1 (Regla-1, Regla-2)
- `domain-work-item-hierarchy.md` indica que las historias de una épica implementan features de la jerarquía
  dominio → capacidad → feature, y que dominio, capacidad y feature no tienen ID, estado ni directorio en
  `changes/`. // satisface: AC-1, AC-2 (Regla-3)
- La fila «Épica (L2)» de `README.md` indica que las historias de la épica implementan features. // satisface: AC-1
- `git grep -n "Capacidad del sistema" -- docs README.md` no devuelve ninguna línea. // satisface: AC-1 (Regla-2)
- Ningún texto nuevo depende de STORY-208. // satisface: AC-1 (nota de independencia de story.md)

**Non-Goals:**
- Cambiar `docs/domains/glossary.md` (Non-Goal de la historia).
- Describir el formato de la sección de historias de `epic.md`, sus encabezados `### <Dominio>-<Capacidad>-<Feature>:`
  o el agrupamiento por feature de su índice: lo hace `domain-epic-lifecycle` en STORY-208 (Non-Goal de la historia).
  Por eso tampoco se enlaza esa sección.
- Agregar frontmatter a `domain-story-vs-feature.md` o a `glossary.md`. Cambiaría la entrada de `docs/index.md`, un
  archivo índice (ADR-0024), y no lo pide ningún AC.
- Editar `docs/domains/README.md`, `docs/index.md` o `CHANGELOG.md`. Su fila de `domain-work-item-hierarchy`
  («Estructura Epic → Story») sigue siendo cierta, y ninguno figura en `Archivos de cambio`. El bloque de
  `CHANGELOG.md` lo escribe `/epic-ship`.
- Cambiar las tablas de niveles de work item (§3, §5 y §6 de la jerarquía) o sus diagramas.

## Decisions

### D-1 — Las definiciones del glosario se copian literalmente en `domain-story-vs-feature.md` // satisface: AC-1 (Regla-1)

`domain-story-vs-feature.md` gana una sección `## Dominio, capacidad y feature`, entre los párrafos introductorios y
el diagrama. Contiene:

1. Una lista con las tres definiciones copiadas del glosario, sin reformularlas, una por línea:
   - `**Dominio:** un área funcional del producto, como compras.`
   - `**Capacidad:** una capacidad reconocible dentro de ese dominio, como gestionar pedidos.`
   - `**Feature:** describe un comportamiento dentro de una capacidad, como cancelar un pedido.`
2. El enlace relativo `[glosario del dominio](glossary.md)`.
3. La jerarquía en una línea: `dominio → capacidad → feature → historia`.
4. La frase «La feature no es un work item ni una capacidad: la historia es la unidad de trabajo que la implementa.»,
   con el enlace relativo `[jerarquía de work items](domain-work-item-hierarchy.md)`.

- **Alternativa rechazada A — redactar definiciones propias:** viola Regla-1 («sin redefinirlas») y reabre la
  divergencia que la historia corrige.
- **Alternativa rechazada B — solo enlazar el glosario, sin copiar las definiciones:** AC-1 exige que el documento
  «define dominio, capacidad y feature con las definiciones del glosario»; un enlace no las define.

### D-2 — El diagrama Mermaid gana Dominio y Capacidad y cambia la etiqueta de la feature // satisface: AC-1 (Regla-2)

Dentro del subgrafo `DocumentacionSpecViva`:

- Etiqueta nueva: `FEAT["Feature<br/>(Capacidad del sistema)"]` → `FEAT["Feature<br/>(Comportamiento dentro de una capacidad)"]`
- Nodo nuevo: `DOM["Dominio<br/>(Área funcional del producto)"]`
- Nodo nuevo: `CAP["Capacidad<br/>(Capacidad reconocible dentro de un dominio)"]`
- Arista nueva: `DOM -->|"agrupa (1 a N)"| CAP`
- Arista nueva: `CAP -->|"agrupa (1 a N)"| FEAT`

Los nodos y las aristas nuevos se declaran al comienzo del subgrafo, antes de `FEAT`. Las etiquetas resumen el
glosario sin el ejemplo. Las aristas existentes no cambian, entre ellas `US -.->|"alimenta o modifica (N a M)"| FEAT` y
`FEAT -->|"agrupa (0 a N)"| RULE`.

- **Alternativa rechazada A — solo cambiar la etiqueta de `FEAT`:** quita el defecto de Regla-2, pero el diagrama
  seguiría sin la jerarquía dominio → capacidad → feature que la narrativa pide describir.
- **Alternativa rechazada B — un diagrama nuevo aparte:** duplica el nodo `FEAT` en dos diagramas que pueden divergir.
- **Cardinalidad «1 a N»:** el glosario sitúa la capacidad «dentro de ese dominio» y la feature «dentro de una
  capacidad», así que cada feature pertenece a una capacidad y cada capacidad a un dominio. Un dominio sin
  capacidades, o una capacidad sin features, no tiene nada que nombrar. Se sigue la convención del diagrama, que pone
  la cardinalidad en cada etiqueta.

### D-3 — En la jerarquía de work items, cuatro puntos de cambio y ninguna tabla de niveles tocada // satisface: AC-1, AC-2 (Regla-3)

1. **§1 Visión General** (// satisface: AC-1): al final del párrafo se añade la oración «Las historias de una épica
   implementan features de la jerarquía dominio → capacidad → feature → historia del [glosario](glossary.md); una
   misma feature puede evolucionar mediante varias historias.» El blockquote del Bounded Context no cambia.
2. **§2 Lenguaje Ubicuo** (// satisface: AC-1, AC-2): fila nueva al final de la tabla, con esta línea literal:

   ```markdown
   | Feature | Comportamiento dentro de una capacidad de un dominio ([glosario](glossary.md)); las historias la implementan. No es work item. |
   ```

3. **§5 Cardinalidad e Invariantes** (// satisface: AC-2): invariante 7, tras el 6, en una línea:
   «7. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en `changes/`.»
4. **§11 Referencias Cruzadas** (// satisface: AC-1): dos viñetas con enlaces relativos,
   `- [Glosario del dominio](glossary.md)` y `- [Story vs Feature](domain-story-vs-feature.md)`.

Las tablas de §3, §5 y §6, el diagrama de §3 y el árbol de §4 quedan byte a byte iguales: siguen listando solo Epic
(L2) y Story (L1). AC-2 lo verifica.

- **Alternativa rechazada A — una fila «Feature» en las tablas de §3 o §6:** convierte la feature en un nivel de la
  jerarquía y rompe AC-2 y Regla-3.
- **Alternativa rechazada B — una sección nueva «§12 Features»:** dispersa el modelo y separa el invariante de los
  otros seis. Renumerar las secciones existentes, en cambio, rompería anclas.
- **Alternativa rechazada C — copiar las tres definiciones también aquí, como en D-1:** triplica el texto del
  glosario. Bastan una fila coherente con él y el enlace; las definiciones literales viven en
  `domain-story-vs-feature.md`.
- **Alternativa rechazada D — decir que las historias de una épica «se agrupan por feature» y enlazar
  `domain-epic-lifecycle`:** describe el índice agrupado de STORY-208 y vuelve a crear la dependencia que la historia
  elimina.

### D-4 — Solo enlaces relativos, sin wikilinks nuevos // satisface: AC-1, AC-2

`glossary.md` y `domain-story-vs-feature.md` no tienen `slug:`. Se enlazan con Markdown relativo
(`[texto](glossary.md)`), nunca con `[[glossary]]`, que `/memory-system check` reportaría como `broken-wikilink`. La
historia no añade ningún wikilink, porque ya no enlaza `domain-epic-lifecycle` (D-3, alternativa D).

- **Alternativa rechazada — agregar frontmatter al glosario para poder usar wikilinks:** cambia el glosario (Non-Goal)
  y `docs/index.md` (archivo índice).

### D-5 — Fila «Épica (L2)» y frase de work items en `README.md` // satisface: AC-1 (Regla-1)

- Fila `README.md:207`: la columna «Objetivo» pasa de `Agrupar una parte entregable del plan (conjunto de historias).`
  a `Agrupar una parte entregable del plan (historias que implementan features).` Las otras tres columnas no cambian.
- En el párrafo siguiente a la tabla (`README.md:210`), tras «…pero no tiene ciclo de work item.», se añade la
  oración «Dominio, capacidad y feature, los términos del [glosario del dominio](docs/domains/glossary.md), describen
  lo que implementan las historias, pero no son work items.» La frase existente que enlaza la jerarquía no cambia.

`npm run verify:links` comprueba el enlace nuevo a `docs/domains/glossary.md`.

- **Alternativa rechazada A — definir dominio, capacidad y feature en el README:** duplica el glosario en un tercer
  lugar; el README enlaza.
- **Alternativa rechazada B — solo cambiar la fila:** cumple el texto de AC-1, pero el lector del README no sabría
  que la feature no es un work item, que CS-8 de EPIC-032 pide documentar.

### D-6 — Guardia de independencia // satisface: AC-1 (nota de independencia de story.md)

Ninguno de los tres archivos menciona los encabezados de feature de `epic.md` ni la sección «Features/Historias».
Una tarea lo comprueba con `git grep` sobre los tres archivos. Así el texto sigue siendo cierto con STORY-208
entregada o sin entregar.

- **Alternativa rechazada — gate previo que exige STORY-208 en el árbol (versión anterior de este diseño):** bloquea
  la historia por un orden que su contenido ya no necesita.

### D-7 — Codificación y finales de línea // satisface: AC-1

Los tres archivos se guardan en UTF-8 sin BOM y sin U+FEFF literal. No se fuerza CRLF ni LF:
`.gitattributes` (`* text=auto eol=lf`) normaliza al indexar. Se añade el salto de línea final que hoy falta en
`domain-story-vs-feature.md`.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Documento «Story vs Feature» | modificar: sección `## Dominio, capacidad y feature` (D-1) y diagrama (D-2) | `docs/domains/domain-story-vs-feature.md` | AC-1 |
| Jerarquía de work items | modificar: §1, §2, §5 y §11 (D-3, D-4) | `docs/domains/domain-work-item-hierarchy.md` | AC-1, AC-2 |
| Tabla de niveles del README | modificar: fila «Épica (L2)» y párrafo siguiente (D-5) | `README.md:207-210` | AC-1 |
| Glosario del dominio | solo lectura (fuente de las definiciones) | `docs/domains/glossary.md` | AC-1 |

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| Texto literal del glosario | Las tres frases de D-1 son subcadenas exactas de `docs/domains/glossary.md` (`grep -F` las encuentra en ambos archivos). | AC-1 |
| Enlaces entre documentos del dominio | Markdown relativo a `glossary.md`, `domain-story-vs-feature.md` y `domain-work-item-hierarchy.md`; sin wikilinks nuevos (D-4). | AC-1, AC-2 |
| Enlace del README | `docs/domains/glossary.md`, validado por `npm run verify:links`. | AC-1 |

## Esquema de datos

N/A — la historia no crea ni cambia frontmatter, esquemas ni archivos de configuración.

## Flujos clave

### F-1 — Lectura del modelo (escenario principal) // AC-1

El PO abre `domain-story-vs-feature.md`, lee las tres definiciones del glosario y ve en el diagrama Dominio →
Capacidad → Feature. En la jerarquía lee que las historias de una épica implementan features de esa jerarquía. En el
README, la fila «Épica (L2)» dice lo mismo. `git grep -n "Capacidad del sistema" -- docs README.md` no devuelve nada.

### F-2 — La feature no es un work item (escenario alternativo) // AC-2

El PO lee las tablas §3, §5 y §6 de la jerarquía: solo Epic (L2) y Story (L1). El invariante 7 de §5 dice que
dominio, capacidad y feature no tienen ID, estado ni directorio en `changes/`.

### F-3 — Degradación // P7

- Un visor sin soporte de Mermaid muestra el bloque como texto; las definiciones de D-1 siguen legibles fuera del
  diagrama.
- STORY-208 sin entregar no afecta: ningún texto nuevo describe el índice agrupado de `epic.md` (D-6).

### F-4 — Puntos de cambio // P6

- Si el glosario cambia una definición, el único texto literal que hay que actualizar está en
  `domain-story-vs-feature.md` (D-1); la jerarquía y el README solo enlazan.
- Cuando STORY-208 documente el índice agrupado en `domain-epic-lifecycle`, ningún documento de esta historia queda
  obsoleto: ninguno describe ese índice (D-6).

## Decisiones de complejidad justificada

- **Un único lugar con las definiciones literales (D-1):** es más simple que copiarlas en los tres documentos y basta
  para AC-1. Un enlace solo no bastaría, porque AC-1 pide que `domain-story-vs-feature.md` las defina.
- **Ninguna tabla nueva ni sección nueva en la jerarquía (D-3):** una oración, una fila de glosario y un invariante
  bastan para AC-1 y AC-2 sin reestructurar el documento.
- **Guardia de independencia con un `git grep` (D-6):** es el comando más simple que mantiene la historia libre de
  STORY-208.

## Contratos de verificación

Comandos sin efectos secundarios, ejecutados desde `REPO_ROOT` (forma de ADR-0024 para `tasks.md`).

1. **Sin «Capacidad del sistema»** — AC-1, Regla-2.
   `git grep -n "Capacidad del sistema" -- docs README.md` → sin salida, código de salida 1
2. **Definiciones del glosario** — AC-1, Regla-1.
   `grep -cE "un área funcional del producto, como compras|una capacidad reconocible dentro de ese dominio, como gestionar pedidos|un comportamiento dentro de una capacidad, como cancelar un pedido" docs/domains/domain-story-vs-feature.md` → 3
3. **Diagrama con Dominio y Capacidad** — AC-1.
   `grep -cE "DOM -->|CAP -->|Comportamiento dentro de una capacidad\)" docs/domains/domain-story-vs-feature.md` → 3
4. **Historias que implementan features en la jerarquía** — AC-1.
   `grep -c "Las historias de una épica implementan features" docs/domains/domain-work-item-hierarchy.md` → 1
5. **Fila «Épica (L2)»** — AC-1.
   `grep -c "^| Épica (L2) | Agrupar una parte entregable del plan (historias que implementan features)\. | " README.md` → 1
6. **Invariante de no-work-item** — AC-2.
   `grep -c "^7\. Dominio, capacidad y feature no son work items: no tienen ID, estado ni directorio en " docs/domains/domain-work-item-hierarchy.md` → 1
7. **Tablas de niveles sin cambios** — AC-2, Regla-3.
   `git diff -U0 -- docs/domains/domain-work-item-hierarchy.md | grep -cE "^[-+]\| (Epic|Story|Estratégico|L1|L2) "` → 0
8. **Sin wikilinks a archivos sin `slug:`** — AC-1, AC-2 (D-4).
   `git grep -nE "\[\[(glossary|domain-story-vs-feature)\]\]" -- docs/domains` → código de salida 1
9. **Independencia de STORY-208** — AC-1 (D-6).
   `git grep -nE "<Dominio>-<Capacidad>-<Feature>|Features/Historias" -- README.md docs/domains/domain-story-vs-feature.md docs/domains/domain-work-item-hierarchy.md` → código de salida 1
10. **Codificación** — D-7.
    `node -e` de solo lectura que comprueba en los tres archivos la ausencia de U+FEFF (código 65279) y el salto de
    línea final → `ok`
11. **Gate del repositorio** — AC-1 (enlace del README).
    `npm run verify:repository` → código de salida 0

El límite de `docs` no se comprueba con `git diff --name-only` sobre todo `docs/`. Otra historia en curso en el mismo
árbol de trabajo, como STORY-208, haría fallar ese comando sin que STORY-212 saliera de su límite. Cada tarea edita
uno de los tres archivos de cambio, y `/story-implement-tasks` avisa si una tarea toca un archivo fuera del límite
(ADR-0024, «Salida de la vía ligera»).

## Risks / Trade-offs

- **[Riesgo] El glosario cambia después** → las tres frases copiadas en `domain-story-vs-feature.md` quedan
  desactualizadas. Mitigación: es el único lugar con texto literal (F-4); el contrato 2 detecta la divergencia si se
  vuelve a ejecutar.
- **[Trade-off] La jerarquía no menciona el índice agrupado de `epic.md`.** Un lector que llegue a la jerarquía no
  verá cómo se escriben las features en una épica. Ese contenido es de `domain-epic-lifecycle` (STORY-208, CS-1).
  Enlazarlo desde aquí recrearía la dependencia (D-3, alternativa D).
- **[Trade-off] `docs/domains/` fuera de `verify:links`:** el gate no valida los enlaces relativos de la jerarquía ni
  los de «Story vs Feature». Mitigación: los destinos existen hoy, y el contrato 8 cubre los wikilinks.
- **[Trade-off] Gate del repositorio en un árbol compartido:** si STORY-208 está a medias en el mismo árbol de
  trabajo, `npm run verify:repository` puede fallar por sus cambios. No es una dependencia entre historias: el fallo
  se atribuye por la salida del gate.

## Open Questions

Ninguna.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 (tres documentos y el `git grep`) y AC-2 (tablas y frase de no-work-item) tienen al menos un
  elemento de diseño y un contrato de verificación. Regla-1 → D-1, D-5; Regla-2 → D-2 y contrato 1; Regla-3 → D-3 y
  contrato 7.
- **Ambigüedad:** cada cambio de texto está fijado en su redacción o en su ubicación exacta (sección y línea).
- **Consistencia de nombres:** se usan «dominio», «capacidad» y «feature» del glosario; «Capability» y «Domain»
  quedan solo dentro del glosario. «Implementan» es el verbo de la narrativa de STORY-208 y de la frase de D-1.
- **Estructura:** cada documento tiene una responsabilidad (definir, jerarquizar, resumir). Las dependencias apuntan
  al glosario, sin ciclos: el glosario no enlaza a ninguno. Ninguna apunta a STORY-208.

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: la versión anterior de AC-1 describía el agrupamiento por feature del índice de `epic.md`, que
  introduce STORY-208, y obligaba a implementar STORY-212 después (I = 2 en `finvest-evaluation-report.md`). A
  pedido del PO (2026-12-05), AC-1 pasó a describir que las historias implementan features, un modelo ya vigente.
- **Documento afectado**: story.md (Narrativa, Contexto, AC-1, Non-Goals, Notas), `epic.md` de EPIC-032 (línea de
  STORY-212, CS-8, Notas) y design.md (D-3, D-4, D-5, D-6)
- **Acción requerida**: ninguna en el plan. `finvest-evaluation-report.md` evalúa la versión anterior: volver a
  ejecutar `/story-evaluation STORY-212` si se quiere el score con la dependencia eliminada.
