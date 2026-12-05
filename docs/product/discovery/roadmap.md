---
type: product
slug: roadmap
title: "Roadmap del producto (MVP)"
status: IN-PROGRESS
substatus: TODO
parent: null
created: 2026-10-10
updated: 2026-10-10
---

# Roadmap del producto (MVP)

> Origen: plan de épicas de `project-plan.md` (PROJ-01, eliminado), migrado por [[asegurar-dos-niveles-de-flujo-epics-stories]]. El objetivo de negocio vive en [[objectives]].
> La lista de épicas es una foto a la fecha de migración; no se sincroniza sola con el estado de cada épica.

## Épicas

Foto del 2026-10-10: 23 épicas. Valores copiados del frontmatter de cada epic.md.

| ID | Épica | Título | Status | Substatus |
|---|---|---|---|---|
| EPIC-00 | [[EPIC-00-estructura-base-y-mecanismo-de-templates]] | Release 00 — Estructura Base y Mecanismo de Templates | COMPLETED | DONE |
| EPIC-01 | [[EPIC-01-features-spec-builder]] | Release 01 — Features Spec Builder | COMPLETED | DONE |
| EPIC-02 | [[EPIC-02-project-spec-builder]] | Release 02 — Project Spec Builder (Pipeline de proyecto) | COMPLETED | DONE |
| EPIC-03 | [[EPIC-03-reverse-engineering]] | Release 03 — Reverse Engineering (Ingeniería inversa) | COMPLETED | DONE |
| EPIC-04 | [[EPIC-04-refactor-features-spec-builder]] | Release 04 — Refactor Features Spec Builder (Consolidación y calidad) | COMPLETED | DONE |
| EPIC-05 | [[EPIC-05-enhance-project-spec]] | Release 05 — Enhance Project Spec (Expansión project spec) | COMPLETED | DONE |
| EPIC-06 | [[EPIC-06-release-and-story-generator]] | Release 06 — Release & Story Generator | COMPLETED | DONE |
| EPIC-07 | [[EPIC-07-publicacion-framework-npm]] | Release 07 — Publicación del Framework SDDF como Paquete NPM | COMPLETED | DONE |
| EPIC-08 | [[EPIC-08-npm-install-locally]] | Release 08 — Npm Install locally | COMPLETED | DONE |
| EPIC-09 | [[EPIC-09-docs-and-wiki-builders]] | Release 09 — Docs and Wiki builders | COMPLETED | DONE |
| EPIC-10 | [[EPIC-10-mejora-estructura-artefactos-nuevos-skills]] | Mejora en estructura de artefactos y nuevos skills | COMPLETED | DONE |
| EPIC-11 | [[EPIC-11-centralizar-templates]] | Centralizar templates de spec en directorio compartido | COMPLETED | DONE |
| EPIC-12 | [[EPIC-12-story-sdd-workflow]] | Story SDD Workflow - comandos del flujo de story | COMPLETED | DONE |
| EPIC-13 | [[quality-gates-con-dod-en-story-workflow]] | Quality Gates con DoD en Story Workflow | COMPLETED | DONE |
| EPIC-14 | [[fabrica-de-skills]] | Fábrica de Skills | COMPLETED | DONE |
| EPIC-15 | [[e2e-capability]] | Skills de Testing Especializado y E2E Capability | COMPLETED | DONE |
| EPIC-16 | [[EPIC-16-enhancement-and-security]] | enhancement and security improvements for skills (Safe Enhancement & Fortify Skills) | COMPLETED | DONE |
| EPIC-17 | [[remediating-and-improvement]] | Remediating and Improvement | COMPLETED | DONE |
| EPIC-18 | [[workflow-hardening]] | Workflow Hardening — Robustecer el flujo de Story y Release | COMPLETED | DONE |
| EPIC-19 | [[EPIC-19-framework-consistency]] | Framework Consistency — Coherencia de vocabulario, instalación, seguridad y ciclo de corrección | COMPLETED | DONE |
| EPIC-20 | [[EPIC-20-memory-system]] | Memory System — Sistema de memoria unificado y agnóstico al harness | COMPLETED | DONE |
| EPIC-21 | [[EPIC-21-colapsar-specs-dos-niveles]] | Colapsar specs/ a dos niveles y eliminar 01-projects/ | COMPLETED | DONE |
| EPIC-22 | [[EPIC-22-epic-analyze]] | Skill `epic-analyze`: análisis de una épica antes de desarrollarla | COMPLETED | DONE |

## Plan original (2026-04-20)

> Histórico. Plan de épicas aprobado el 2026-04-20; no refleja el estado actual. Las épicas vigentes están en [Épicas](#épicas).

### Backlog de historias

- [ ] **STORY-001: Captura de Intención Inicial** — El sistema conduce una entrevista guiada para capturar nombre, problema, visión, criterios de éxito y restricciones del proyecto, escribiendo el resultado en `project-intent.md`. _(deps: —)_
- [ ] **STORY-002: Extracción Dinámica de Templates** — Los agentes leen los headers `##` y comentarios `<!-- -->` de los templates en runtime para derivar preguntas y completar secciones, sin lógica hardcodeada. _(deps: —)_
- [ ] **STORY-003: Especificación de Requisitos por Entrevista** — El sistema conduce una entrevista de descubrimiento de perfiles de usuario y especificación de requisitos funcionales y no funcionales sección por sección, escribiendo el resultado en `requirement-spec.md`. _(deps: STORY-001, STORY-002)_
- [ ] **STORY-004: Planificación de Releases con Features STORY-NNN** — El sistema extrae features atómicas con IDs STORY-NNN desde `requirement-spec.md`, las prioriza y las agrupa en releases incrementales, escribiendo el resultado en `project-plan.md`. _(deps: STORY-003)_
- [ ] **STORY-005: User Story Mapping Interactivo** — El sistema conduce una sesión colaborativa para identificar personas, construir el backbone de actividades, definir el walking skeleton y trazar release slices, escribiendo el resultado en `story-map.md`. _(deps: STORY-003)_
- [ ] **STORY-006: Creación de Historias de Usuario** — El sistema genera historias completas (en fase SPECIFY de story) en formato Como/Quiero/Para con criterios de aceptación Gherkin (mínimo 1 escenario principal y 1 alternativo), guardando el resultado en `story-{slug}.md`. _(deps: —)_
- [ ] **STORY-007: Evaluación de Calidad con Rúbrica FINVEST** — El sistema evalúa historias de usuario (en fase SPECIFY de story) aplicando la rúbrica FINVEST (Formato + INVEST) con scores Likert 1-5 por dimensión y produce una decisión APROBADA / REFINAR / RECHAZAR / DIVIDIR. _(deps: STORY-006)_
- [ ] **STORY-008: Control WIP=1 en el Pipeline** — El sistema detecta documentos con `Estado: IN-PROGRESS` al inicio de cada pipeline y ofrece exactamente dos opciones al usuario: Sobrescribir o Retomar, sin permitir proyectos activos simultáneos. _(deps: STORY-001)_
- [ ] **STORY-009: Retoma de Proyecto Interrumpido** — El sistema detecta automáticamente el campo `Estado` de los documentos existentes y reanuda el trabajo desde la sección incompleta sin re-preguntar secciones ya completadas. _(deps: STORY-008)_
- [ ] **STORY-010: Gates de Revisión Humana entre Fases** — El sistema presenta un resumen del documento generado y solicita confirmación del usuario antes de avanzar a la siguiente fase; el documento avanza a `Estado: Ready` solo tras confirmación. _(deps: STORY-003, STORY-004)_
- [ ] **STORY-011: Integración Story Map en Planning** — El sistema detecta si existe `story-map.md` durante la fase de Planning y lo usa como guía estructural para agrupar features en releases respetando el backbone. _(deps: STORY-004, STORY-005)_
- [ ] **STORY-012: División de Historias con 8 Patrones de Splitting** — El sistema divide historias grandes en historias más pequeñas e independientes (en fase SPECIFY de story) aplicando uno de los 8 patrones de splitting (pasos de flujo, variaciones de reglas, datos, complejidad, esfuerzo, dependencias externas, DevOps, TADs). _(deps: STORY-006)_
- [ ] **STORY-013: Ciclo Iterativo de Refinamiento de Historias** — El sistema orquesta el ciclo completo creación → evaluación → split → mejora con gate anti-bucle que solicita confirmación antes de reiterar y ofrece tres salidas explícitas. _(deps: STORY-006, STORY-007, STORY-012)_
- [ ] **STORY-014: Búsqueda de Historias por Término** — El sistema permite invocar skills de historia con un término corto, busca automáticamente en `$SPECS_BASE/specs/stories/` el archivo correspondiente y solicita selección si hay múltiples coincidencias. _(deps: STORY-006)_
- [ ] **STORY-015: Pipeline Completo en una Sola Sesión** — El skill `project-flow` ejecuta las tres fases (Begin Intention → Discovery → Planning) en una sesión continua con detección automática del estado actual del pipeline y gates entre etapas. _(deps: STORY-001, STORY-003, STORY-004, STORY-009, STORY-010)_
- [ ] **STORY-016: Backlog de Historias con Trazabilidad** — El sistema mantiene un registro de backlog de sesión con ID, archivo, origen (original o derivado de split), estado y decisión FINVEST, con trazabilidad mediante IDs únicos ST-00X. _(deps: STORY-007, STORY-012)_
- [ ] **STORY-017: Ingeniería Inversa de Repositorios** — El sistema analiza un repositorio existente mediante 4 agentes especializados en paralelo y un agente sintetizador para generar automáticamente `requirement-spec.md`, marcando secciones sin datos como `<!-- PENDING MANUAL REVIEW -->`. _(deps: STORY-002)_
- [ ] **STORY-018: Análisis de Arquitectura Técnica del Repositorio** — El agente `reverse-engineer-architect` detecta stack tecnológico, dependencias, frameworks, patrones arquitectónicos y puntos de integración con niveles de confianza DIRECT / INFERRED / SUGGESTED. _(deps: STORY-017)_
- [ ] **STORY-019: Extracción de Features desde Perspectiva del Usuario** — El agente `reverse-engineer-product-discovery` analiza rutas, endpoints, textos de UI y componentes del repositorio para producir un inventario de features agrupado por dominio de negocio. _(deps: STORY-017)_
- [ ] **STORY-020: Extracción de Reglas de Negocio desde el Código** — El agente `reverse-engineer-business-analyst` analiza validaciones, permisos, workflows y lógica condicional del repositorio para producir un catálogo de reglas de negocio clasificadas por tipo. _(deps: STORY-017)_
- [ ] **STORY-021: Reconstrucción del Mapa de Navegación** — El agente `reverse-engineer-ux-flow-mapper` mapea la estructura de navegación del repositorio (rutas, pantallas, guards, flujos) y produce un árbol ASCII compatible con el template de requisitos. _(deps: STORY-017)_
- [ ] **STORY-022: Creación de Nuevas Skills con Ciclo Iterativo** — El sistema permite crear nuevas skills mediante el ciclo: captura de intención → redacción del SKILL.md → generación de casos de prueba → ejecución paralela → review del usuario → mejora hasta satisfacción. _(deps: —)_
- [ ] **STORY-023: Análisis con Scope Acotado (--focus)** — El sistema permite limitar el análisis de ingeniería inversa a una ruta específica del repositorio usando el flag `--focus <path>`. _(deps: STORY-017)_
- [ ] **STORY-024: Modo Incremental de Actualización (--update)** — El sistema re-analiza solo las secciones marcadas como `<!-- PENDING MANUAL REVIEW -->` en el documento existente, preservando verbatim las secciones ya completas. _(deps: STORY-017)_
- [ ] **STORY-025: Benchmarking Comparativo de Versiones de Skills** — El sistema ejecuta casos de prueba en paralelo (con skill vs sin skill), gradea resultados contra aserciones y genera un viewer HTML para comparación cualitativa y cuantitativa. _(deps: STORY-022)_
- [ ] **STORY-026: Empaquetado y Distribución de Skills** — El sistema permite empaquetar una skill finalizada en un archivo `.skill` para distribuirla e instalarla en otros entornos. _(deps: STORY-022)_
- [ ] **STORY-027: Validación de Formato de Release** — El sistema valida que un archivo de especificación de release cumple la estructura obligatoria del template `release-spec-template.md`, produciendo resultado APROBADO, REFINAR o RECHAZADO. _(deps: STORY-004)_
- [ ] **STORY-028: Generación de Especificaciones de Release** — El skill `releases-from-project-plan` crea `release-[ID]-[Nombre].md` a partir de `project-plan.md` usando el template `release-spec-template.md`. _(deps: STORY-004, STORY-027)_
- [ ] **STORY-029: Generación de Historias desde Release** — El skill `release-generate-stories` crea `story-[ID]-[Nombre].md` a partir del archivo de release usando el template `story-template.md`. _(deps: STORY-028, STORY-006)_
- [ ] **STORY-030: **Soporte Atlassian Rovo**: Agente `story-creator-agent.md` para el runtime Rovo. _(deps: STORY-006)_
- [ ] **STORY-031: Soporte Atlassian Rovo expandido** — Agente `story-creator-agent.md` actualizado para operar con el conjunto completo de skills (creation, evaluation, split) en el runtime Rovo. _(deps: STORY-030)_
- [ ] **STORY-032: Soporte Atlassian Rovo para Validar Release** — Agente `release-validator-agent.md` para el runtime Rovo. _(deps: STORY-027, STORY-030)_
- [ ] **STORY-033: Soporte Atlassian Rovo para crear Epic Release** — Agente `release-creator-agent.md` para el runtime Rovo. _(deps: STORY-027, STORY-030)_
- [ ] **STORY-034: Rovo Agent: Release Reverse Generator from children** — Agente `release-reverse-generator.md` para el runtime Rovo. _(deps: STORY-027, STORY-030)
- [ ] **STORY-035: Generar todas las stories desde todos los archivo de release**: Skill `release-generate-all-stories` que itera sobre todos los archivos de release en `$SPECS_BASE/specs/epics/` y genera las stories correspondientes para cada uno, siguiendo el mismo proceso que `release-generate-stories`.
- [ ] **STORY-036: Skill openspec-load-context** Skill openspec-load-context para cargar el contexto del proyecto para openspec en el archivo openspec\config.yaml. _(deps: STORY-001, STORY-003, STORY-004)_
- [ ] **STORY-037: Skill openspec-generate-baseline** Skill `openspec-generate-baseline` para que haciendo ingeniería inversa genere una línea base del proyecto como propuesta y luego lo archive para que quede una lìnea base especificada. _(deps: STORY-037)_
- [ ] **STORY-039: Publicar el framework Agile Spec-Driven-Development (SDDF) como paquete NPM para instalación global** — Empaquetar y publicar todos los skills, agentes y templates del framework en NPM para instalación global con npm install -g @sddf/core. _(deps: —)_
- [ ] **STORY-040: Instalar skills via postinstall (script)** — Configurar el script `postinstall` para copiar automáticamente los skills y agentes a `~/.claude/` tras la instalación global. Implica crear un script Node.js (scripts/postinstall.js) que npm ejecuta automáticamente al hacer npm install -g.  _(deps: STORY-039)_
- [ ] **STORY-041: Npm Install locally** — Permitir instalación local del framework con npm install @sddf/core, copiando los skills y agentes a `./.claude/` para uso en proyectos específicos sin afectar la instalación global. _(deps: STORY-039, STORY-040)_
- [ ] **STORY-042: README.md builder** — Skill `readme-builder` que genera o sobreescribe un README.md completo para el proyecto a partir de los documentos de intención, requisitos, plan o analizando todo el proyecto actual, usando un template específico para README. _(deps: STORY-001, STORY-003, STORY-004)_
- [ ] **STORY-043: Encabezado de archivos spec con metadata de estado** — Añadir un encabezado YAML a cada archivo de especificación (`project-intent.md`, `requirement-spec.md`, `project-plan.md`, `release*`, `story*`) con campos específicos estandarizados para trazabilidad y linkeo entre nodos. _(deps: STORY-008)_
- [ ] **STORY-044: Directorio docs tipo wiki** — Reorganizar el directorio `docs/` para que funcione como una wiki de documentación del proyecto (memoria a largo plazo del proyecto), con subdirectorio specs (memoria de especificaciones) para los artefactos principales de desarrollo, un directorio wiki/ para información de conocimiento profundo (guías, artículos, etc.) y un índice principal que enlace a cada documento. La fuente de verdad son archivos dentro del mismo repositorio. Cada nodo documento es un archivo markdown con frontmatter YAML. Los links internos usan la sintaxis `[[slug]]` (wikilinks). El índice (index.md) es el cursor principal: Los clientes LLMs IA como Copilot, Claude u Opencode lo leen primero en cada operación para decidir qué nodos abrir, sin leer toda la wiki de una vez. La clave está en que Claude lee el índice primero en cada operación, haciendo que la recuperación sea O(índice) y no O(todos-los-archivos). Se sigue el patrón LLM Wiki - Karpathy. _(deps: STORY-001, STORY-003, STORY-004)_
- [ ] **STORY-045: Sill de generación de diagramas de arquitacture** — Skill `architecture-diagram-generator` que genera diagramas de arquitectura técnica (C4, secuencia) a partir del análisis del repositorio, la información proporcionada en los documentos de requisitos e interacción con el usuario. _(deps: STORY-018)_
- [ ] **STORY-046: GitHub Actions CI/CD for npm** — **Como** Mantenedor del Harness (dogfood) **Quiero** que al crear un release en GitHub se publique automáticamente la nueva versión en npm **Para** distribuir cada versión del framework sin pasos manuales de publicación.
- [ ] **STORY-047: Skills con templates Multicliente y rutas relativas** — Asegurar que los skills sean independientes de los clientes llm, haciendo que sean portables y multicliente. _(deps: STORY-001, STORY-003, STORY-004)_
- [ ] **STORY-048: Skill builder** — Crear un skill `skill-master` que pueda crear skills nuevos facilitando la creación de nuevos skills siguiendo las mejores prácticas establecidas y basados en templates. _(deps: STORY-001, STORY-003, STORY-004)_
- [ ] **Inicializar entorno SDDF:** Skill para inicializar el entorno SDDF, configurando variables de entorno y preparando directorios necesarios para la ejecución de otros skills.
- [ ] **Project policies**: crear un skill llamado project-policies-generation para definir las políticas de proyecto como el definition-of-done y constitución del proyecto.
- [ ] **Skill para Diseño:** crear un skill para diseño (en fase PLANNING de story) llamado `story-design` (algo equivalente al comando speckit.plan de speckit o a el design.md de openspec que se ejecuta cuando se llama a proposal).
- [ ] **Skill para Tasking:** crear un skill generador de tareas para planificar (en fase PLANNING de story) tareas de implementación llamado `story-tasking` (algo equivalente al comando speckit.task de speckit o a el tasks.md de openspec que se crea cuando se llama a proposal).
- [ ] **Comando de análisis transversal:** crear un comando llamado `/story-analyze` (similar a /speckit.analyze) que se ejecute idealmente después de `/story-tasking` y antes de `/story-implement` (en fase  PLANNING de story). Su objetivo es identificar inconsistencias y omisiones entre los artefactos clave (story.md, design.md, tasks.md) y verificar su alineación con el release y el contexto del proyecto.
- [ ] **Orquestación del plan:** crear un skill de orquestación llamado `story-plan` (en la fase de PLANNING de story) que ejecute los skills anteriores en secuencia (story-design --> story-tasking --> story-analyze) para una historia objetivo `story.md`. Al ejecutar `/story-plan`, debe generar primero el `design.md`, luego el `tasks.md`, y finalmente `/story-analyze`.
- [ ] **Skill de implementación (El programador autónomo):** crear un skill llamado `story-implement` (similar a /speckit.implement) que se encargue de la fase de implementación de la historia `story.md` (en fase IMPLEMENT de story). Se encarga de ejecutar las tareas y generar el código automáticamente de historias que están esperando ser implementadas (fase READY-FOR-IMPLEMENT).
- [ ] **Status management on workflow:** mejorar todos los skills de story para que actualicen el estado de la historia en el frontmatter de story.md, reflejando el progreso a través de los estados: "specify", "design", "tasking", "analyzing", "IMPLEMENT".
- [ ] **Skill de Code Review:** La capacidad /story-code-review (en fase post IMPLEMENT de story) implementa una revisión de código automatizada mediante un equipo de tres agentes especializados (Calidad, Requisitos e Integración + un árbitro), garantizando que la implementación de una historia de usuario cumple con los criterios de aceptación (Gherkin), los estándares técnicos y la coherencia arquitectónica.



#### Propuesta de épicas
#### Épica 00 — Estructura Base y Mecanismo de Templates

**Objetivo:** Establecer la estructura fundacional del framework: convenciones de directorios, configuración de entornos reproducibles y el mecanismo de extracción dinámica de templates que habilita a todos los agentes a generar preguntas contextuales en runtime sin lógica hardcodeada.

- [ ] STORY-002 - Extracción Dinámica de Templates

**Ítems de soporte (sin historia propia):**
- Estructura inicial de directorios `.claude/skills/`, `.claude/agents/`, `$SPECS_BASE/specs/`
- Convenciones CLAUDE.md y AGENTS.md del framework
- Configuración de entorno Docker con imagen `debian:bookworm-slim`
- Soporte multi-runtime inicial: Claude Code (`.claude/`), GitHub Copilot (`.github/`), Codex/Cursor (`.agents/`)

**Criterios de éxito:**
- [ ] Modificar un comentario `<!-- -->` o header `##` en un template produce un cambio observable en las preguntas generadas por el agente sin modificar el SKILL.md del agente.
- [ ] El entorno Docker permite reproducir el entorno de desarrollo sin dependencias locales.

#### Épica 01 — Features Spec Builder

**Estado:** Ready | **Fecha:** 2026-04-09

**Objetivo:** Primera versión funcional del framework. Establece el ciclo completo de gestión de historias de usuario: creación, evaluación de calidad con FINVEST y división de épicas, demostrando que el ciclo puede automatizarse con skills Markdown y agentes de IA, sin código ejecutable propio.

- [ ] STORY-006 - Creación de Historias de Usuario
- [ ] STORY-007 - Evaluación de Calidad con Rúbrica FINVEST
- [ ] STORY-012 - División de Historias con 8 Patrones de Splitting

**Ítems de soporte (sin historia propia):**
- Agente `story-creator-agent.md` para el runtime Atlassian Rovo
- Template `story-template.md` para historias de usuario

**Criterios de éxito:**
- [ ] El skill `story-creation` genera una historia en formato Como/Quiero/Para con al menos 1 escenario principal y 1 alternativo en Gherkin para cualquier input de usuario válido.
- [ ] El skill `story-evaluation` aplica la rúbrica FINVEST y produce una decisión (APROBADA / REFINAR / RECHAZAR / DIVIDIR) con score numérico Likert 1-5 por dimensión.
- [ ] El skill `story-split` divide una historia grande en historias más pequeñas aplicando uno de los 8 patrones de splitting.

#### Épica 02 — Project Spec Builder

**Estado:** Ready | **Fecha:** 2026-04-16

**Objetivo:** Incorporar el pipeline completo de especificación de proyectos (ProjectSpecFactory): captura de intención, discovery de usuarios, especificación de requisitos y planificación de releases. Se añaden tres agentes especializados y el control WIP=1 para impedir proyectos activos simultáneos.

- [ ] STORY-001 - Captura de Intención Inicial
- [ ] STORY-003 - Especificación de Requisitos por Entrevista
- [ ] STORY-004 - Planificación de Releases con Features STORY-NNN
- [ ] STORY-008 - Control WIP=1 en el Pipeline
- [ ] STORY-010 - Gates de Revisión Humana entre Fases

**Ítems de soporte (sin historia propia):**
- Agentes `project-pm`, `project-architect`, `project-ux`
- Templates canónicos: `project-intent-template.md`, `project-template.md`, `project-plan-template.md`
- Soporte Google Gemini Gems: prompts en `gem/prompts/`
- Documentos de ejemplo del pipeline aplicado al propio proyecto SDDF

**Criterios de éxito:**
- [ ] El pipeline ProjectSpecFactory produce los 3 documentos canónicos (`project-intent.md`, `requirement-spec.md`, `project-plan.md`) en una sesión continua sin errores, con `Estado: Ready` en cada documento al finalizar.
- [ ] El control WIP=1 impide la creación de múltiples proyectos activos sin confirmación explícita; ante un documento con `Estado: IN-PROGRESS`, el sistema presenta exactamente las opciones "Sobrescribir" y "Retomar".

#### Épica 03 — Reverse Engineering

**Estado:** Ready | **Fecha:** 2026-04-16

**Objetivo:** Añadir la capacidad de ingeniería inversa: dado un repositorio existente, el sistema genera automáticamente un `requirement-spec.md` completo mediante análisis paralelo de 4 agentes especializados y un sintetizador. Incluye soporte de scope acotado (`--focus`) y modo incremental (`--update`).

- [ ] STORY-017 - Ingeniería Inversa de Repositorios
- [ ] STORY-018 - Análisis de Arquitectura Técnica del Repositorio
- [ ] STORY-019 - Extracción de Features desde Perspectiva del Usuario
- [ ] STORY-020 - Extracción de Reglas de Negocio desde el Código
- [ ] STORY-021 - Reconstrucción del Mapa de Navegación
- [ ] STORY-023 - Análisis con Scope Acotado (--focus)
- [ ] STORY-024 - Modo Incremental de Actualización (--update)

**Ítems de soporte (sin historia propia):**
- Agente `reverse-engineer-synthesizer` (fusión de outputs en `requirement-spec.md`)
- Niveles de confianza DIRECT / INFERRED / SUGGESTED en hallazgos
- Archivos intermedios `.tmp/rfc-*.md`
- `project-template.md` actualizado con campo "Es un"

**Criterios de éxito:**
- [ ] El skill `reverse-engineering` genera un `requirement-spec.md` completo a partir de un repositorio existente con al menos el 80% de secciones completadas automáticamente; las secciones sin datos suficientes se marcan como `<!-- PENDING MANUAL REVIEW -->`.
- [ ] El flag `--focus <path>` limita el análisis al subdirectorio especificado.
- [ ] El flag `--update` re-analiza únicamente las secciones marcadas como `<!-- PENDING MANUAL REVIEW -->` y preserva verbatim el resto del documento existente.

#### Épica 04 — Refactor Features Spec Builder

**Estado:** Ready | **Fecha:** 2026-04-17

**Objetivo:** Release de consolidación y calidad. Se renombran skills para mayor consistencia semántica, se refuerzan las restricciones de input, se mejoran los ejemplos few-shot y se amplía el soporte multi-runtime. No añade nuevas funcionalidades sino que afina las herramientas existentes para producir evaluaciones más precisas y reducir errores de uso.

**Mejoras sobre features existentes:**
- Mejora de STORY-007: renombrado `story-finvest-evaluation` → `story-evaluation`, gate explícito para imágenes adjuntas, actualización de `example-refinar.md` para representar con mayor fidelidad el caso INVEST aceptable con formato parcial.
- Mejora de STORY-006 y STORY-012: sincronización de skills `story-creation` y `story-split` entre `.claude/skills/`, `.agents/skills/` y `.github/skills/` para garantizar paridad entre runtimes.

**Ítems de soporte (sin historia propia):**
- Agente `story-creator-agent.md` actualizado para operar con el conjunto completo de skills en Atlassian Rovo
- README y CLAUDE.md revisados para reflejar la arquitectura definitiva del módulo de gestión de historias

**Criterios de éxito:**
- [ ] El skill `story-evaluation` rechaza imágenes adjuntas con un mensaje explícito solicitando el texto de la historia.
- [ ] Los tres skills de historia (`story-creation`, `story-evaluation`, `story-split`) producen resultados idénticos independientemente del runtime usado (Claude Code, GitHub Copilot, Codex/Cursor).

#### Épica 05 — Enhance Project Spec

**Estado:** Ready | **Fecha:** 2026-04-18

**Objetivo:** Expandir el pipeline de especificación con orquestación de sesión completa, story mapping según Jeff Patton como fase pre-planning, refinamiento iterativo de historias con gate anti-bucle, y centralización de templates compartidos. También incluye la primera auto-especificación del framework mediante ingeniería inversa.

- [ ] STORY-005 - User Story Mapping Interactivo
- [ ] STORY-011 - Integración Story Map en Planning
- [ ] STORY-013 - Ciclo Iterativo de Refinamiento de Historias
- [ ] STORY-015 - Pipeline Completo en una Sola Sesión

**Ítems de soporte (sin historia propia):**
- Agentes `project-story-mapper` y `story-product-owner`
- Estandarización de assets por skill en `./.claude/skills/*/assets/`
- Limpieza de directorios legacy `.agents/` y `.github/` desactualizados
- Auto-especificación del framework SDDF: `$SPECS_BASE/specs/01-projects/project.md` generado por `/reverse-engineering` con 30 FRs, 13 NFRs, árbol de navegación ASCII y gaps identificados

**Criterios de éxito:**
- [ ] El skill `project-flow` ejecuta las tres fases del pipeline en una sesión continua detectando automáticamente el estado actual y aplicando los gates de revisión sin intervención manual.
- [ ] El skill `project-story-mapping` produce `story-map.md` con backbone, walking skeleton y al menos 2 release slices a partir de `requirement-spec.md`.
- [ ] El skill `story-refine` orquesta el ciclo creación → evaluación → split → mejora y activa el gate anti-bucle antes de cada iteración adicional, ofreciendo las tres salidas explícitas al usuario.

#### Épica 06 — Release & Story Generator & Soporte Atlassian Rovo

**Estado:** IN-PROGRESS | **Fecha:** 2026-04-20

**Objetivo:** Automatizar la creación de los dos artefactos clave posteriores al planning: el documento de release (a partir de `project-plan.md`) y las historias de usuario derivadas (a partir del release generado), cerrando el ciclo desde el plan hasta el backlog de historias listo para desarrollo.

- [ ] STORY-027 - Validación de Formato de Release
- [ ] STORY-028 - Generación de Especificaciones de Release
- [ ] STORY-029 - Generación de Historias desde Release

**Criterios de éxito:**
- [ ] El skill `release-format-validation` produce APROBADO, REFINAR (con lista de secciones faltantes) o RECHAZADO para cualquier archivo de release dado.
- [ ] El skill `generate-release` produce un `release-[ID]-[Nombre].md` válido que supera la validación de formato a partir de la información de `project-plan.md`.
- [ ] El skill `generate-stories` produce al menos una `story-[ID]-[Nombre].md` por feature del release, con formato Como/Quiero/Para y criterios Gherkin, que supera la evaluación FINVEST con decisión APROBADA.

#### Épica 07 — Robustez y Trazabilidad (Planificado)

**Objetivo:** Completar la resiliencia del pipeline ante interrupciones, añadir búsqueda de historias por término y establecer trazabilidad bidireccional del backlog con IDs únicos ST-00X.

- [ ] STORY-009 - Retoma de Proyecto Interrumpido
- [ ] STORY-014 - Búsqueda de Historias por Término
- [ ] STORY-016 - Backlog de Historias con Trazabilidad

**Criterios de éxito:**
- [ ] Al retomar un proyecto interrumpido, el agente no re-pregunta ninguna sección ya completada y reanuda desde la primera sección con contenido ausente o incompleto.
- [ ] El sistema encuentra el archivo de historia correcto con un término corto y solicita selección cuando hay múltiples coincidencias.
- [ ] El backlog de sesión mantiene IDs únicos ST-00X con origen (original / split), estado y decisión FINVEST para cada historia.

#### Épica 08 — Meta-Framework y Distribución (Planificado)

**Objetivo:** Incorporar las herramientas para crear, benchmarkear y distribuir nuevas skills, convirtiendo al framework en un meta-framework extensible por la comunidad.

- [ ] STORY-022 - Creación de Nuevas Skills con Ciclo Iterativo
- [ ] STORY-025 - Benchmarking Comparativo de Versiones de Skills
- [ ] STORY-026 - Empaquetado y Distribución de Skills

**Criterios de éxito:**
- [ ] El sistema `skill-master` permite crear una nueva skill completa (SKILL.md + casos de prueba) en una sesión guiada.
- [ ] El benchmarking ejecuta casos de prueba en paralelo (con skill vs sin skill) y genera un viewer HTML con comparación cualitativa y cuantitativa.
- [ ] Una skill empaquetada como `.skill` puede instalarse en otro entorno con un único comando.

### Resumen

| Métrica | Valor |
|---------|-------|
| Total Features | 29 |
| Features en Épica 00 | 1 |
| Features en Épica 01 | 3 |
| Features en Épica 02 | 5 |
| Features en Épica 03 | 7 |
| Features en Épica 04 | 0 (calidad) |
| Features en Épica 05 | 4 |
| Features en Épica 06 | 3 |
| Features en Épica 07 | 3 |
| Features en Épica 08 | 3 |
| Épicas planificadas | 9 |

Volver al mapa: [[index]].

