---
type: epic                # escritor: epic-creation · epic-from-project-plan (valor fijo)
id: <EPIC-NN>             # escritor: epic-creation · epic-from-project-plan
slug: <nombre-del-directorio-de-la-epica>   # escritor: epic-creation · epic-from-project-plan
title: "<título de la épica>"   # escritor: epic-creation · epic-from-project-plan
status: DEFINE            # escritor: epic-creation · epic-from-project-plan (inicial)
substatus: IN-PROGRESS    # escritor: epic-creation (TODO por WIP=1) · epic-from-project-plan (inicial)
parent: null              # escritor: epic-creation (valor del template) · epic-from-project-plan (null)
created: <YYYY-MM-DD>     # escritor: epic-creation · epic-from-project-plan
updated: <YYYY-MM-DD>     # escritor: todo skill que edite el archivo
related: []               # escritor: epic-creation · epic-from-project-plan
---

# Épica: [Nombre]

## Objetivo <!-- sección obligatoria · clave: objetivo · escritor: epic-creation · epic-from-project-plan · memory-system (migrate --from=epic-template-v1) · epic-improve -->
<!-- El objetivo resumido en una oración precisa y concisa, que explique qué se busca lograr con esta épica (el porqué, no el cómo). -->

## Alcance <!-- sección obligatoria · clave: alcance · escritor: epic-creation · epic-from-project-plan · memory-system (migrate --from=epic-template-v1) · epic-improve -->
<!-- Output-oriented: qué se construye (2-4 líneas). El valor de negocio vive en product/vision.md o requirements/. -->

## Fuera de alcance <!-- sección opcional · clave: fuera-de-alcance · escritor: epic-creation -->
<!-- Opcional: solo si conviene dejar explícito qué NO abordará esta épica. -->
- [Lo que explícitamente NO cubre esta épica]

## Features/Historias <!-- sección obligatoria · clave: historias · escritor: epic-creation (F1) · epic-from-project-plan (F1/F2/F3) · epic-generate-stories · epic-generate-all-stories (F1 → F2) · story-implement · story-implement-tasks (F2 → F3) · memory-system (migrate --from=epic-template-v1) · epic-improve · epic-refine (INT-02, INT-03; COH: reemplaza slugs obsoletos) -->
<!-- Agrupa las historias bajo la feature que implementan, con un encabezado `### <Dominio>-<Capacidad>-<Feature>:` (tres partes sin guiones internos). Dominio: área funcional del producto (p. ej. Compras) · capacidad: capacidad reconocible dentro del dominio (p. ej. Gestionar pedidos) · feature: comportamiento concreto dentro de la capacidad (p. ej. Cancelar pedido) · historia: unidad de trabajo que implementa la feature. Toda feature agrupa al menos una historia; una lista sin encabezados de feature también es válida.
     Las líneas de historia, bajo una feature o sin ella, conservan los formatos F1/F2/F3 — Planificada (F1): `- [Nombre]: [desc]` · Creada (F2): `- [ ] **STORY-NNN** — [Nombre]: [desc]` · Completada (F3): `- [x] **STORY-NNN** — [Nombre]: [desc]`. epic-generate-stories asigna el ID (F1 → F2); story-implement marca [x] (F2 → F3). -->
### [Dominio]-[Capacidad]-[Feature 1]:
- [Nombre historia 1]: [descripción breve]
### [Dominio]-[Capacidad]-[Feature 2]:
- [Nombre historia 2]: [descripción breve]

## Criterios de salida <!-- sección obligatoria · clave: criterios-salida · escritor: epic-creation · epic-from-project-plan · memory-system (migrate --from=epic-template-v1) · epic-improve -->
<!-- Criterios técnicos verificables de "épica terminada". No son criterios de éxito de negocio. -->
- [ ] **CS-N** — [Criterio técnico verificable]

## Smoke tests <!-- sección obligatoria · clave: smoke-tests · escritor: epic-creation · epic-from-project-plan · memory-system (migrate --from=epic-template-v1) · epic-improve -->
<!-- Si uno falla: detener el despliegue o rollback. IDs SMOKE-N estables: no renumerar al insertar o eliminar. Con un único escenario la numeración es opcional. -->
### SMOKE-1 — [Nombre descriptivo]
```gherkin
Escenario: [Nombre descriptivo]
  Dado [contexto inicial]
  Cuando [acción]
  Entonces [resultado esperado]
```

## Notas <!-- sección obligatoria · contenido opcional · clave: notas · escritor: epic-creation · epic-from-project-plan · memory-system (migrate --from=epic-template-v1) · epic-improve -->
<!-- Opcional: decisiones emergentes, cambios de alcance y acuerdos, a medida que aparezcan. -->
