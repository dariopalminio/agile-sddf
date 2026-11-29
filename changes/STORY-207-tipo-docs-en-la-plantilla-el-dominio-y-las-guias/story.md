---
alwaysApply: false
type: story
id: STORY-207
kind: feat
slug: STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
title: "Tipo docs en la plantilla, el dominio y las guías"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-202-revision-del-desglose-al-generar-historias
  - STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Tipo docs en la plantilla, el dominio y las guías

## Narrativa
**Como** Solo Builder que crea una historia que solo cambia documentación  
**Quiero** que `/story-creation` me ofrezca el tipo `docs` al preguntar el tipo de la historia, y que la plantilla de historia y los documentos y skills que enumeran `kind` lo definan junto a `feat`, `fix`, `chore` y `hotfix`, con las líneas opcionales `Archivos de cambio` y `Tamaño (ADR-0024)` en la plantilla  
**Para** que mis historias de documentación declaren desde su creación el tipo que activa la vía ligera de ADR-0024, sin editar `kind` a mano

## Contexto y valor *(si aplica)*
ADR-0024 añade `docs` a `kind` y define dos líneas de forma fija para las notas de `story.md`: `Archivos de cambio` y `Tamaño (ADR-0024)`. Hoy el grep de **CS-1** devuelve 15 líneas en 13 archivos que enumeran `feat`, `fix`, `chore` y `hotfix` sin `docs`, «Tipos de Story» no define el tipo y `domain-story-lifecycle` no describe la vía ligera. Las demás historias dependen de ese vocabulario: STORY-202 genera historias `kind: docs` y escribe `Archivos de cambio`, STORY-203 lee `Tamaño (ADR-0024)`, y STORY-205 y STORY-206 recorren la vía ligera que activa `docs`. Como lo verifica un mismo grep, va en una sola historia (C-4 de ADR-0024).

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Los documentos que enumeran kind nombran docs
```gherkin
Dado la documentación y los skills que enumeran los valores de "kind", actualizados por esta historia
Cuando el Solo Builder ejecuta `git grep -n -i -E "chore.{0,40}hotfix" -- README.md docs skills ':!docs/decisions' ':!docs/index.md' ':!**/evals.json' ':!skills/epic-generate-stories' ':!skills/epic-generate-all-stories'`
Entonces cada línea que devuelve nombra también "docs"
  Y «Tipos de Story» de "docs/guides/flight-leves-model.md" define el tipo Docs con su límite (los cuatro directorios que excluye ADR-0024) y su activación única con "kind: docs"
  Y la fila "PLAN" de la tabla de estados de "docs/domains/domain-story-lifecycle.md" dice que una historia "kind: docs" no genera "testcases.md" y que cada tarea declara su comando de verificación, y la fila "IMPLEMENT", que no ejecuta la fase RED y comprueba cada tarea con ese comando
```

### AC-2 - Escenario de plantilla – La plantilla admite docs y las líneas de ADR-0024
```gherkin
Dado la plantilla de historia actualizada
Cuando el Solo Builder abre "docs/templates/story-template.md"
Entonces su línea "kind" enumera "feat | fix | chore | hotfix | docs"
  Y sus notas adicionales tienen la línea opcional "Archivos de cambio", anotada con "escritor: defecto · autoría manual", y la línea opcional "Tamaño (ADR-0024)", anotada con "escritor: autoría manual"
  Y "skills/story-creation/assets/story-template.md" tiene el mismo contenido
```

### AC-3 - Escenario de creación – /story-creation propone docs para una necesidad de documentación
```gherkin
Dado una necesidad que solo cambia Markdown de "docs/guides/"
Cuando el usuario ejecuta "/story-creation" con esa necesidad y llega a la pregunta del tipo de la historia
Entonces "/story-creation" ofrece "docs" junto a "feat", "fix", "chore" y "hotfix" y lo propone para esa historia
  Y el "story.md" generado tiene "kind: docs" cuando el usuario acepta la propuesta
```

### AC-4 - Escenario alternativo / error – Una necesidad fuera del límite de docs
```gherkin
Esquema del escenario: Una necesidad que cambia Markdown o skills fuera del límite de docs
  Dado una necesidad que cambia "<archivo>"
  Cuando el usuario ejecuta "/story-creation" con esa necesidad y llega a la pregunta del tipo de la historia
  Entonces "/story-creation" ofrece "docs" entre los tipos
    Pero no lo propone, porque "<archivo>" sale del límite de "docs" de ADR-0024, y propone "feat" como hasta ahora
Ejemplos:
  | archivo                                      |
  | skills/story-split/SKILL.md                  |
  | docs/policies/validation-contract-policy.md  |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** cada documento o skill que enumera los valores de `kind` MUST nombrar `docs` junto a `feat`, `fix`, `chore` y `hotfix`, sin cambiar el significado de esos cuatro → cubierta por [AC-1, AC-2]
- **Regla-2:** la definición del tipo Docs MUST citar el límite de ADR-0024 (solo archivos `*.md` fuera de `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/`) y que la vía ligera se activa solo con `kind: docs` → cubierta por [AC-1, AC-4]
- **Regla-3:** la línea de nombres de ramas de la guía de ramas MUST nombrar `docs/` como prefijo de la rama de una historia `docs` (`docs/<STORY-NNN>-<slug>`). Su prefijo de Conventional Commits, `docs:`, ya lo nombra la guía (`docs/guides/branching-strategy-sddf-git-flow.md:71`) → cubierta por [AC-1]
- **Regla-4:** `/story-creation` MUST ofrecer `docs` al preguntar el tipo de la historia y proponerlo solo cuando todos los archivos de cambio de la necesidad caen dentro del límite de `docs`. Si la necesidad no permite identificar sus archivos de cambio, no lo propone y conserva la propuesta por defecto (`feat`) → cubierta por [AC-3, AC-4] y, para la necesidad sin archivos identificables, por un eval de CNF-1
- **Regla-5:** las dos copias de la plantilla de historia MUST seguir siendo idénticas → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos del tipo `docs`, incluida una necesidad sin archivos de cambio identificables, se escriben en `skills/story-creation/evals/evals.json` y `skills/header-aggregation/evals/evals.json` antes de cambiar sus `SKILL.md` (principio 11 de la constitución); `npm run test:eval` de esos skills se ejecuta a mano (principio 14).

- **CNF-2 — Cambio aditivo:** ninguna historia existente cambia de `kind`, y `feat`, `fix`, `chore` y `hotfix` conservan su significado, su rama y su recorrido.

- **CNF-3 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- La línea de `kind` de `/epic-generate-stories` y `/epic-generate-all-stories`, que el grep también devuelve: la cambia STORY-202, para que cada `SKILL.md` lo cambie una sola historia.
- Añadir `story-split` a la anotación `escritor:` de la línea `Tamaño (ADR-0024)`: STORY-203.
- Que `/story-plan`, `/story-implement-tasks`, `/story-implement` y `/story-verify` recorran la vía ligera: STORY-205 y STORY-206.
- Editar ADR-0024, ya aceptado e inmutable, o ADR-0005, que se complementa sin reemplazarse.
- Reclasificar como `docs` las historias existentes, o editar `changes/archive/` y las entradas anteriores de `CHANGELOG.md`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** creada el 2026-11-28 a pedido del PO para cubrir el criterio de salida que había quedado sin historia; su línea se añadió al índice de la épica y la historia se generó con el flujo de `/epic-generate-stories`.
- Cubre **CS-1** de la épica, salvo las dos líneas de `kind` que su grep devuelve en `epic-generate-stories` y `epic-generate-all-stories` (STORY-202), y de **CS-7**, los `evals.json` de `story-creation` y `header-aggregation`.
- **Orden:** va primero (épica, «Orden y coordinación»). Es la «historia del ADR» que nombran esa nota y la sección «Reparto entre las historias de EPIC-031» de ADR-0024; las demás historias de la épica dependen de su vocabulario.
- **Supuesto:** que `/story-creation` escriba la línea `Archivos de cambio` al crear una historia lo decide `story-design`; la plantilla la anota como `escritor: defecto · autoría manual`.
- **Supuesto (veracidad entre entregas):** las filas `PLAN` e `IMPLEMENT` de `domain-story-lifecycle` describirán la vía ligera antes de que STORY-205 y STORY-206 la implementen. Con `delivery-model: batch` (`sddf.config.yaml`), la épica se libera entera y ninguna versión publicada muestra el dominio por delante de los skills. En la rama de la épica, sí.
- **Punto de partida (medido el 2026-11-28):** el grep de CS-1 devuelve 15 líneas en 13 archivos, 2 de ellas de STORY-202. `README.md:518` está en la guía de migración desde 1.x: el diseño decide si nombra `docs` o deja de enumerar los valores.
- **Plantilla compartida con STORY-203:** allí el cambio de las dos copias es mecánico (una anotación `escritor:`), así que C-1 de ADR-0024 no obliga a fusionarlas; DES-01 lo avisará igual, porque no mira la complejidad del cambio.
- **Rúbrica FINVEST:** se especifica con la rúbrica actual; si obtiene `SPLIT` antes de que se entregue STORY-203, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md`, `skills/story-creation/SKILL.md`, `skills/story-creation/evals/evals.json`, `skills/header-aggregation/SKILL.md`, `skills/header-aggregation/evals/evals.json`, `skills/header-aggregation/examples/con-frontmatter/changes/STORY-903-fixture-kind-docs/story.md`, `docs/constitution.md`, `docs/domains/domain.md`, `docs/domains/domain-story-lifecycle.md`, `docs/requirements/non-functional/NFR-009-metadatos-de-trazabilidad-en-todos-los-documentos.md`, `README.md`, `docs/guides/flight-leves-model.md`, `docs/guides/branching-strategy-sddf-git-flow.md`, `docs/guides/organization-of-artifacts.md`, `docs/guides/skill-structural-pattern.md`
