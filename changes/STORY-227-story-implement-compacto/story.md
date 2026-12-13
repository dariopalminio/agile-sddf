---
alwaysApply: false
type: story
id: STORY-227
kind: chore
slug: STORY-227-story-implement-compacto
title: "story-implement compacto"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-13
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-implement compacto

## Narrativa
**Como** mantenedor de Agile-SDDF que implementa historias con el ciclo TDD de `/story-implement`  
**Quiero** que `skills/story-implement/SKILL.md` ocupe al menos un 30 % menos de bytes y que su `implement-report.md` siga el mismo criterio ejecutivo que el de `/story-implement-tasks`  
**Para** que el skill más grande del pipeline cueste menos tokens en cada historia sin romper el rework ni los contratos con sus subagentes

## Contexto y valor *(si aplica)*
`SKILL.md` es el mayor de los siete skills de la épica: 1355 líneas y 93 374 bytes en la línea base, con la clave muerta `triggers:`. Coordina sus subagentes por fases mediante `results.json`, `red-phase-status.json` y `cycle-status.json`, y su rework lee `fix-directives.md` y su lista blanca. `story-code-review` y `story-verify` leen de su `implement-report.md` los encabezados `## Ciclo de corrección — ronda N` para contar las rondas de rework, y el reporte registra en `### Archivos fuera de lista blanca` lo que el rework tocó fuera de la lista. Va última en el orden sugerido de la épica, con los patrones de recorte ya probados. Bajar de 500 líneas solo comprimiendo exigiría perder el 63 % de sus líneas: esa meta queda para la épica siguiente.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-implement/SKILL.md con 93 374 bytes en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 65 361 bytes o menos
  Y el frontmatter no tiene la clave triggers: y su description no supera 350 caracteres
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – Contratos con los subagentes intactos
```gherkin
Dado una historia en PLAN/DONE con testcases.md
Cuando el usuario ejecuta /story-implement sobre ella con el skill compactado
Entonces las fases RED, GREEN y REFACTOR intercambian results.json, red-phase-status.json y cycle-status.json con los campos inventariados en el design.md de esta historia
  Y la historia termina en IMPLEMENT/DONE, o en IMPLEMENT/IN-PROGRESS si hay DoD-ERRORs
```

### AC-3 - Escenario principal – implement-report.md ejecutivo de la vía TDD
```gherkin
Dado el ciclo TDD de una historia terminado con el skill compactado
Cuando /story-implement escribe implement-report.md
Entonces el reporte no supera el presupuesto de líneas que el SKILL.md compactado declara en el Paso 11b
  Y remite por ID a las tareas y los casos de prueba sin copiarlos ni pegar la salida de los comandos
  Y conserva las secciones y claves que leen otros skills
```

### AC-4 - Escenario alternativo – Rework desde fix-directives.md
```gherkin
Dado una historia en IMPLEMENT/TODO devuelta por story-code-review con fix-directives.md
Cuando el usuario ejecuta /story-implement sobre ella con el skill compactado
Entonces aplica las correcciones dentro de la lista blanca, como con la versión original
  Y implement-report.md agrega la sección "## Ciclo de corrección — ronda N" con la forma que leen story-code-review y story-verify
```

### AC-5 - Escenario de error – Estado no admitido
```gherkin
Dado una historia en PLAN/IN-PROGRESS
Cuando el usuario ejecuta /story-implement sobre ella con el skill compactado
Entonces la ejecución se detiene con "❌ La historia {story_id} no está en un estado válido para implementar", la lista de estados admitidos y la sugerencia de /story-plan
  Pero story.md y .tmp/ no cambian y no se invoca ningún subagente
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La compactación MUST NOT cambiar estados, mensajes, flags ni la conducta del skill: solo recorta texto redundante o verboso. → cubierta por [AC-1, AC-2, AC-4, AC-5]
- **Regla-2:** Los contratos con los subagentes (`results.json`, `red-phase-status.json` y `cycle-status.json`) MUST conservar sus campos y su significado. → cubierta por [AC-2]
- **Regla-3:** `implement-report.md` MUST seguir el criterio ejecutivo que STORY-226 fija para `/story-implement-tasks`. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-implement --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Reporte más corto:** el `implement-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (11 047 bytes), como pide SMOKE-3.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Bajar `SKILL.md` de 500 líneas o dividirlo en núcleo y `references/`: queda para la épica siguiente.
- Cambiar la delegación en subagentes o lo que devuelven al orquestador.
- Cambiar la plantilla de `fix-directives.md` o los generadores de `sddf.config.yaml`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-227 — story-implement compacto

- **Dependencia:** STORY-223 (guía de redacción lean) y STORY-226, que fija el criterio del `implement-report.md`. Solo AC-3 depende de STORY-226: si aún no ha cerrado, AC-3 toma el criterio de su Regla-2 y su AC-2, ya aprobados. AC-1, AC-2, AC-4 y AC-5 no dependen de ella.
- **Anclas conocidas (mínimo del inventario):** en `SKILL.md`, el encabezado `## Ciclo de corrección — ronda {N}` (línea 1099), la subsección `### Archivos fuera de lista blanca` (línea 1110), el campo `out_of_scope_files` de `cycle-status.json` y el mensaje de estado no admitido (líneas 304 y 1257). Los consumidores del encabezado de rework son `story-code-review/SKILL.md:709` y `story-verify/SKILL.md:608`.
- **Orden:** última historia de la épica. Tras ella se pueden ejecutar SMOKE-1 y SMOKE-3 con los siete skills compactados.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/`.
- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.
