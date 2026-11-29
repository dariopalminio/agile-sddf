---
alwaysApply: false
type: constitution
slug: constitution
title: "Constitución del Proyecto"
created: 2026-05-06
updated: 2026-11-29
---

# Constitución del Proyecto

> Este documento establece los principios técnicos inamovibles del proyecto. Es la fuente de verdad para todos los agentes IA y miembros del equipo. Todo lo que aquí se define debe respetarse en el diseño e implementación de cualquier historia.

## Flujo de autoridad

Este documento es la raíz de la gobernanza: vive en `docs/`, un nivel por encima de `policies/` y
`guardrails/`, porque no es una policy más sino el origen de todas.

```
AGENTS.md                     # punto de entrada IA
    ↓
docs/constitution.md          # principios supremos (este documento)
    ├──► docs/policies/       # reglas de gobernanza derivadas   (declaran derives-from: constitution)
    └──► docs/guardrails/     # restricciones verificables       (declaran originates-from: policy o constitución)
```

- Las [policies](policies/README.md) desarrollan estos principios en reglas de gobernanza; cada una declara de qué principio deriva.
- Los [guardrails](guardrails/README.md) los hacen verificables como checklists con severidad; su incumplimiento bloquea.
- Ante conflicto entre una policy o guardrail y este documento, prevalece la constitución.

---

## 🧱 Stack Tecnológico

<!-- Define el stack técnico del proyecto. Sé específico: lenguaje, versión, frameworks, runtime. -->

### Lenguaje principal

- **Lenguaje:** Markdown .md / TypeScript/Node.js/Js para scripts ejecutables (instalación, extracción de contexto, generación de diagramas, etc.)
- **Runtime / Entorno:** Node

Los skills y agentes se definen en Markdown, pero las partes ejecutables (scripts de instalación, extractores de contexto, generadores de diagramas, etc.) se implementan en TypeScript/Node.js para garantizar portabilidad y facilidad de empaquetado.

### Frameworks y librerías core

- **fs-extra:** Manejo avanzado de archivos (copia, eliminación, lectura recursiva).
- **yaml:** Parseo de frontmatter en archivos Markdown (si se usa) y configuraciones.
- **json:** Para manipulación de datos estructurados en memoria o configuraciones.

No se incluyen dependencias para los skills como skill-master (los skills son solo Markdown); las librerías son solo para la parte ejecutable del framework

### Infraestructura y despliegue

- **Base de datos:** No se usa, solo directorios y archivos como almacenamiento de datos.
- **Control de versiones:** Git (GitHub)
- **Contenedores:** Docker + docker-compose
- **SemVer:**  Semantic Versioning para gestión de versiones del paquete.
- **Paquete:** npm (`agile-sddf`) para distribuir el framework y herramientas relacionadas.

---

## Guardrails y reglas a seguir

- [Checklist de Seguridad de IA](guardrails/gr-ai-security-checklist.md)
- [Checklist de Seguridad de Código](guardrails/gr-code-security-checklist.md)
- [Checklist de Creación de Skills](guardrails/gr-skill-creation-checklist.md)
- [Checklist de Creación de Agentes](guardrails/gr-agent-creation-checklist.md)
- [Definition of Done para la Story](guardrails/README.md#transition-guardrails) (transition guardrails, un archivo `dod-story-<etapa>.md` por etapa)

## 📐 Convenciones de Código

<!-- Define las reglas de estilo y formato que todo el código debe seguir. -->

### Estilo y formato

- **Convención de nombres:** kebab-case


---

## 🏗️ Metodologías de Diseño y Desarrollo

<!-- Define el proceso que el equipo sigue para diseñar e implementar. -->

### Proceso de desarrollo

- **Metodología:** SDD con dos niveles de work item, epic y story, sobre la documentación fundacional de `product/` y `requirements/`.

---
## Jerarquía de desarrollo

La documentación fundacional (`docs/product/`, `docs/requirements/`) orienta las épicas; cada épica contiene varias historias.

epic (`changes/<EPIC-NAME>/epic.md`; archivada en `changes/archive/<YYYY-MM-DD>-<EPIC-NAME>/` al completarse o cancelarse, conservando su status, por `epic-complete` y solo con confirmación humana)
    └── story (`changes/<STORY-NAME>/story.md`; archivada en `changes/archive/<YYYY-MM-DD>-<STORY-NAME>/` al completarse o cancelarse, conservando su status)


---
## Reglas de framework

- **Estructura de directorios:** Seguir la jerarquía `epic → story` y la convención de nombres kebab-case.
- **`product/` y `requirements/` deben mantenerse actualizados:** Son documentos vivos; la visión, stakeholders, requisitos y roadmap reflejan el estado actual del producto.
- **epic.md debe mantenerse actualizado:** Reflejar siempre el estado actual de la épica antes de ser completada, incluyendo sus historias asociadas. Una vez completada se freeza.
- **story.md debe mantenerse actualizado:** Reflejar siempre el estado actual de la historia antes de ser completada, incluyendo sus tareas y subcomponentes asociados. Una vez completada se freeza.
- **Mantener estructura de directorios consistente:** Asegurarse de que la jerarquía `epic → story` se respete en todo momento y que los nombres de los directorios sigan la convención kebab-case.
- **Mantener constitution.md actualizado:** Asegurarse de que las políticas y convenciones del framework reflejadas en este documento estén siempre al día con las prácticas actuales del equipo y del proyecto.



## Estándares de construcción de Skills

Respetar el [Checklist de Creación de Skills](guardrails/gr-skill-creation-checklist.md).

### Patrones estructurales

#### 1. Estructura de directorios de skill

Todo skill sigue esta convención:

```
skill-name/
├── SKILL.md          # obligatorio — frontmatter YAML + instrucciones
├── assets/           # templates canónicos (fuente de verdad)
├── examples/         # casos de prueba input/output
├── scripts/          # código ejecutable (Python, Bash)
├── agents/           # subagentes locales que el skill invoca
└── evals/            # benchmarks de evaluación & quality gates (testing)
```

#### 2. Frontmatter YAML en SKILL.md

Todos los skills arrancan con frontmatter YAML estandarizado (campos: name, description, triggers, outputs, etc.).

#### 3. Layout fijo

Todo skill resuelve una vez `REPO_ROOT` y usa el layout fijo de ADR-0023: conocimiento en
`docs/`, especificación viva en `specs/`, work items (cambios en curso y su archivo) en
`changes/` y proceso en `workflow/`. No hay raíz de artefactos
configurable (`SDDF_ROOT`, la clave `root` de `sddf.config.yaml` y `SPECS_BASE` están
retirados). `skill-preflight` se reserva para el diagnóstico explícito y no forma parte del
hot path.

### Patrones de arquitectura

#### 4. Composición de skills + un solo salto de delegación

```
skill orquestador (sesión principal)
  ├── skill B (composición inline — misma sesión)
  ├── agent A (subagente — contexto aislado)
  └── agent C (subagente — contexto aislado)
  ```

Componer skills (inline) está permitido pero con cadenas cortas, porque el contexto se acumula. Delegar (subagentes) solo desde la sesión que ejecuta skills, nunca de subagente a subagente. El skill es el punto de entrada; los agentes especializados son subagentes que escriben su output en `.tmp/<skill-name>/` y devuelven el control.

Los subagentes no invocan skills orquestadores. Si un subagente necesita la lógica de un skill, el skill orquestador se la pasa como parte de su prompt (o referencia el archivo para que el subagente lo lea con `Read`). Los skills orquestadores solo se ejecutan en la sesión principal. Un subagente puede seguir un skill **worker** (sin interacción con el usuario, sin lanzar subagentes y sin depender de contexto conversacional no provisto en el prompt).

#### 5. Template como fuente de verdad dinámica

Los skills no hardcodean la estructura del output. En runtime leen el template correspondiente y extraen secciones, campos y preguntas dinámicamente. Si el template evoluciona, el skill se adapta solo.

#### 6. Skills como orquestadores sin lógica de negocio

La lógica de dominio vive en los templates (estructura) y en los agentes (criterios). El skill orquesta: lee contexto → delega → escribe output.

### Patrones de nomenclatura

#### 7. IDs jerárquicos

| Nivel | Patrón | Ejemplo |
|---|---|---|
| Épica | `EPIC-NNN-kebab` | `EPIC-12-story-sdd-workflow` |
| Historia | `STORY-NNN-kebab` | `STORY-042-login` |

Los requisitos usan `FR-NNN`/`NFR-NNN` y no son work items.

El prefijo del ID nombra el **nivel**, nunca el tipo de trabajo. El tipo de una historia
(`feat` / `fix` / `chore` / `hotfix` / `docs`) vive en el campo `kind` del frontmatter y en el prefijo
de su rama. No se admiten prefijos de ID por tipo (`BUG-`, `CHORE-`): rompen el globbing por nivel.

#### 8. Frontmatter YAML en documentos generados

```yaml
---
type: epic | story | product | requirement | srs | wiki
id: EPIC-NN | STORY-NNN | FR-NNN | NFR-NNN
kind: feat | fix | chore | hotfix | docs      # solo si type = story
kind: functional | non-functional             # solo si type = requirement
slug: nombre-kebab
status: BACKLOG | DISCOVERY | PLANNING | ...
substatus: TODO | IN-PROGRESS | DONE
parent: null | EPIC-NN
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

Los campos obligatorios por `type` los fija `header-aggregation`.

### Reglas de comportamiento

#### 9. Control WIP = 2 por nivel de work item

Solo una épica y una historia pueden tener `substatus: IN-PROGRESS` a la vez en su nivel. La documentación fundacional no tiene WIP: su avance lo decide el estado de las capas. El skill debe verificarlo antes de activar un nuevo ítem.

#### 10. Gates secuenciales con precondiciones
Cada skill verifica que el artefacto del paso anterior existe y está válido antes de ejecutar. Ejemplo: epic-generate-stories requiere que epic-format-validation haya pasado.

#### 11. Idempotencia declarada
Skills de inicialización (sddf-init, openspec-init-config) declaran explícitamente que no sobrescriben archivos existentes.

#### 12. Flags opcionales para modos alternativos
Los skills exponen flags para variantes de comportamiento: --quick, --update, --dry-run, --interactive, --from-files, --verbose.

### Patrones de output

#### 13. Rutas de output predecibles

docs/product/vision.md                                   → documentación fundacional
docs/product/stakeholders.md                             → documentación fundacional
docs/product/roadmap.md                                  → documentación fundacional
docs/requirements/functional/FR-NNN-<slug>.md            → requisitos funcionales
docs/requirements/non-functional/NFR-NNN-<slug>.md       → requisitos no funcionales
changes/<EPIC-NNN>-<slug>/epic.md                       → épicas
changes/<STORY-NNN>-<slug>/story.md                      → historias
changes/archive/<YYYY-MM-DD>-<STORY-NNN>-<slug>/         → historias COMPLETED o CANCELED archivadas
changes/archive/<YYYY-MM-DD>-<EPIC-NNN>-<slug>/          → épicas COMPLETED o CANCELED archivadas
specs/                                                   → especificación viva (formato pendiente)

#### 14. Versionado mediante substatus

El ciclo de vida de un artefacto se traza con status + substatus, no con versiones numéricas.

#### 15. Skills de validación antes de transformación

Existe un skill de validación explícito (epic-format-validation) que actúa como gate antes de que los skills de generación consuman el documento.

#### 16. Registro de decisiones en tres niveles

Las decisiones se registran en el nivel que corresponde a su alcance:

- **Decisiones de una historia** → sección `## Decisions` en el `design.md` de la historia (`changes/STORY-NNN-<slug>/design.md`)
- **Decisiones de un cambio OpenSpec** → `design.md` del change (`openspec/changes/`)
- **Decisiones transversales de arquitectura** → `docs/decisions/ADR-NNNN-slug.md` siguiendo `docs/decisions/adr-template.md`

Un ADR es obligatorio cuando la decisión afecta a más de un skill/módulo o restringe decisiones futuras. Los ADRs aceptados son inmutables: se reemplazan con un ADR nuevo (`superseded-by`), nunca se editan. Ver convención completa en `docs/decisions/README.md`.


## ✅ Principios Técnicos Inamovibles

Lista los principios que NO pueden violarse bajo ninguna circunstancia.

1. **El repositorio como sistema:** Las especificaciones, conocimiento necesario para desarrollo, polìticas y memorias de decisiones están dentro del repositorio, versionadas y accesibles para todos los agentes. Todo lo que un agente necesita para entender "cómo trabajamos" debe estar en el repositorio.
2. **Orquestación multiagente:** dividir el trabajo utilizando un patrón donde un agente líder (orquestador) administra las tareas y decide cuándo delegar el trabajo a subagentes especializados.
3. **Verificación y automejora:** se debe tener un sistema de verificación integrado (con mecanismos como "agentes revisadores" y "Quality Gates"), obligando a la IA a demostrar que algo funciona (por ejemplo, ejecutando tests automatizados) en lugar de solo decir que terminó.
4. **Mantenlo simple con las herramientas (KISS):** otorgarle a la IA herramientas muy sencillas del ecosistema y dejar que la IA deduzca cómo resolver los problemas.
5. **Gestión estricta de la memoria y el contexto:** la IA no debe acumular todo en su contexto; debe tener un sistema de memoria externa (ficheros locales o bases de datos) donde lea y escriba solo lo que necesita en cada momento.
6. **Evita el "teléfono descompuesto":** cuando el agente padre crea subagentes, no debe pasarles todo su contexto heredado, en su lugar, los subagentes deben escribir sus resultados de forma independiente en un directorio `.tmp/<skill-name>/` para que otros agentes lean exclusivamente lo que necesiten. Ver patrón detallado en `[[best-practices-for-skills]]`.
7. **Resolución segura y diagnóstico explícito:** La IA resuelve la raíz de artefactos localmente antes de escribir y se detiene ante una fuente explícita inválida. El skill `skill-preflight` proporciona un diagnóstico no mutante cuando el mantenedor lo solicita; no es una dependencia implícita de los workflows.
8. **Mantener buenas prácticas y estándares homogéneos:** El código base debe estar bien estructurado y definimos buenas prácticas y reglas claras para que los patrones de resultado esperado sean predecibles.
9. **Spec-first:** Escribes la spec antes de codificar, la usas para la tarea en curso, y luego la descartas. Es el nivel más básico.
10. **Spec-anchored:** La spec se mantiene después de completar la tarea y se usa para evolución y mantenimiento del feature.
11. TDD (Test-Driven Development) para skills: Define primero los casos de prueba (`evals/evals.json`) **antes** del `SKILL.md`.
12. **Veracidad de CLAUDE.md/AGENTS.md:** CLAUDE.md solo describe estructura verificable con el filesystem en el momento de la edición. Antes de actualizar la sección de estructura de directorios o la lista de agentes, verificar con `ls skills/` (la fuente de skills, con sus roles y subagentes locales, vive en la raíz, no en `.claude/`). Nunca listar archivos que no existen ni omitir directorios relevantes que sí existen.
13. **Todo campo declarado nombra a su escritor:** ningún template de `docs/templates/` puede declarar un campo (clave de frontmatter, línea de dato o sección) sin anotar junto a él qué skill lo escribe. Un campo cuyo escritor no existe se retira del template o se anota con el skill que pasará a escribirlo en la misma historia. La anotación usa la clave `escritor:` como comentario inline (YAML en frontmatter, HTML en el cuerpo) y no se copia a los documentos generados.
14. **Pruebas de regresión manuales:** Las pruebas de regresión deben ejecutarse manualmente para cada cambio que afecte a un skill, asegurando que las modificaciones no rompan funcionalidades existentes. No se ejecutan automáticamente porque consumen mucha cuota de suscripción. El **coste real por historia es muy sensible al runner de evals LLM** por lo que prohibe correr automáticamente las pruebas de regresión.

---

## 📎 Notas adicionales

<!-- Cualquier regla técnica que no encaja en las secciones anteriores. -->

[Por completar]
