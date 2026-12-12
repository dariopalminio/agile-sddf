---
alwaysApply: false
type: story
id: STORY-229
kind: chore
slug: STORY-229-revisores-de-story-code-review-compactos
title: "Revisores de story-code-review compactos"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: Revisores de story-code-review compactos

## Narrativa
**Como** mantenedor de Agile-SDDF cuyo `/story-code-review` lanza cuatro revisores en cada historia  
**Quiero** que los cuatro `skills/story-code-review/agents/*.agent.md` ocupen en conjunto al menos un 30 % menos de bytes, con sus secciones compartidas idénticas entre sí  
**Para** que cada revisión cargue menos tokens en los cuatro subagentes sin cambiar sus criterios ni lo que lee el árbitro

## Contexto y valor *(si aplica)*
En la línea base de la épica, los cuatro revisores suman 40 960 bytes: `integration-reviewer` 10 235, `product-owner-reviewer` 9 736, `security-reviewer` 12 136 y `tech-lead-reviewer` 8 853. Los cuatro se cargan en cada revisión. Las pruebas de `test/` exigen que las secciones `## Guía de revisión (REVIEW.md)` y `## Evidencia de hallazgos bloqueantes` sean idénticas en los cuatro y que cada uno nombre `$REVIEW_PATH`. CS-3 mide los cinco agentes locales en conjunto (31 962 bytes o menos): con un 30 % menos aquí y en `qa-engineer.agent.md` (STORY-230), se cumple.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Revisores compactados
```gherkin
Dado los cuatro revisores con 40 960 bytes en conjunto en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor los compacta según la guía de redacción lean
Entonces la suma de wc -c de los cuatro da 28 672 bytes o menos
  Y "## Guía de revisión (REVIEW.md)" y "## Evidencia de hallazgos bloqueantes" siguen idénticas en los cuatro
  Y cada revisor sigue nombrando $REVIEW_PATH
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – Misma revisión con revisores compactados
```gherkin
Dado una historia implementada y su revisión de referencia hecha con los revisores originales
Cuando el usuario ejecuta /story-code-review sobre ella con los revisores compactados
Entonces cada revisor escribe su informe parcial con las secciones que lee el árbitro
  Y el veredicto coincide con el de la referencia
```

### AC-3 - Escenario alternativo / error – Sección compartida que diverge
```gherkin
Dado un revisor compactado cuya sección "## Evidencia de hallazgos bloqueantes" difiere de la de los otros tres
Cuando se ejecuta npm test
Entonces la prueba de secciones idénticas falla y nombra el revisor que difiere
  Y npm test termina con un código distinto de 0
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** Las secciones compartidas de los cuatro revisores MUST quedar idénticas entre sí. → cubierta por [AC-1, AC-3]
- **Regla-2:** La compactación MUST NOT cambiar los criterios de revisión, las severidades ni las secciones del informe parcial que lee el árbitro. → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-code-review --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Compactar `skills/story-code-review/SKILL.md` o la plantilla de su reporte: lo hace STORY-228.
- Trasladar `agents/` a `assets/agents/`.
- Cambiar cómo se invocan los revisores o lo que devuelven al orquestador.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-229 — Revisores de story-code-review compactos

- **Dependencia:** STORY-223 (guía de redacción lean). Comparte pruebas con STORY-228.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use los revisores compactados.
- **Criterios de la épica:** CS-3, CS-6, CS-7 · SMOKE-1, SMOKE-3.
