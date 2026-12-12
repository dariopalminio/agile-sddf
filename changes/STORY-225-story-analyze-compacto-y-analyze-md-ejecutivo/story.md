---
alwaysApply: false
type: story
id: STORY-225
kind: chore
slug: STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
title: "story-analyze compacto y analyze.md ejecutivo"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-224-story-design-compacto-y-design-md-acotado
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-analyze compacto y analyze.md ejecutivo

## Narrativa
**Como** mantenedor de Agile-SDDF que audita el planning de cada historia con `/story-analyze`  
**Quiero** que `skills/story-analyze/SKILL.md` ocupe al menos un 30 % menos de bytes y que `analyze.md` detalle solo hallazgos y criterios incumplidos y resuma las comprobaciones superadas  
**Para** que el gate de PLAN cueste menos tokens sin perder lo que leen `story-fix-plan`, `story-plan`, `story-refine` y `epic-analyze`

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 784 líneas y 39 246 bytes y conserva la clave muerta `triggers:`. La mediana de `analyze.md` es de 10 483 bytes en 83 historias archivadas. Su plantilla es `skills/story-analyze/assets/analyze-report-template.md` y, como reporte de validación, `## Veredicto` debe seguir siendo su primera sección (`scripts/verify-validation-contract.js`). Va segunda en el orden sugerido de la épica, junto a `story-design`, porque las historias siguientes leen su salida.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-analyze/SKILL.md con 39 246 bytes en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 27 472 bytes o menos
  Y el frontmatter no tiene la clave triggers: y su description no supera 350 caracteres
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – analyze.md ejecutivo
```gherkin
Dado una historia con story.md, design.md y tasks.md cuyo planning tiene un hallazgo y varias comprobaciones superadas
Cuando el usuario ejecuta /story-analyze sobre ella con el skill compactado
Entonces analyze.md no supera el presupuesto de líneas declarado
  Y "## Veredicto" es su primera sección
  Y detalla el hallazgo y cada criterio incumplido, y resume las comprobaciones superadas sin detallarlas
  Y conserva las secciones y claves que leen story-fix-plan, story-plan, story-refine y epic-analyze
```

### AC-3 - Escenario alternativo / error – Rechazo sin cambios
```gherkin
Dado una historia con story.md y design.md, pero sin testcases.md ni tasks.md
Cuando el usuario ejecuta /story-analyze sobre ella con el skill compactado
Entonces la ejecución se detiene con el mismo error que con la versión original
  Pero no se escribe analyze.md
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La compactación MUST NOT cambiar estados, mensajes, flags ni la conducta del skill: solo recorta texto redundante o verboso. → cubierta por [AC-1, AC-3]
- **Regla-2:** `analyze.md` MUST detallar solo hallazgos y criterios incumplidos y MUST resumir las comprobaciones superadas. → cubierta por [AC-2]
- **Regla-3:** `analyze.md` MUST conservar `## Veredicto` como primera sección y las secciones y claves que leen sus consumidores. → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-analyze --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Mismo análisis, más corto:** sobre la historia de referencia de SMOKE-2, el `analyze.md` que genera el skill compactado ocupa al menos un 30 % menos de bytes que el de referencia y no reporta más ERROR que él.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Bajar `SKILL.md` de 500 líneas o dividirlo en núcleo y `references/`: queda para la épica siguiente.
- Cambiar los códigos, las severidades o el veredicto de los hallazgos de `/story-analyze`.
- Compactar `story-fix-plan`, `story-plan`, `story-refine` o `epic-analyze`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-225 — story-analyze compacto y analyze.md ejecutivo

- **Dependencia:** STORY-223 (guía de redacción lean). Comparte con STORY-224 la referencia de SMOKE-2.
- **Supuesto:** la referencia de SMOKE-2 se guarda con los skills originales antes de compactar `story-design` y `story-analyze`.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.
