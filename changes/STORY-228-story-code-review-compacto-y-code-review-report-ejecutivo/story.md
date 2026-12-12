---
alwaysApply: false
type: story
id: STORY-228
kind: chore
slug: STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo
title: "story-code-review compacto y code-review-report ejecutivo"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-229-revisores-de-story-code-review-compactos
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-code-review compacto y code-review-report ejecutivo

## Narrativa
**Como** mantenedor de Agile-SDDF que revisa cada historia implementada con `/story-code-review`  
**Quiero** que `skills/story-code-review/SKILL.md` ocupe al menos un 30 % menos de bytes, con la descripción en 350 caracteres o menos, y que `code-review-report.md` dé una línea por hallazgo  
**Para** que el quality gate cueste menos tokens sin perder el árbitro, el rework ni las anclas que verifican sus pruebas

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 980 líneas y 84 243 bytes, conserva la clave muerta `triggers:` y su descripción tiene 399 caracteres. La mediana de `code-review-report.md` es de 9 437 bytes. Siete archivos de `test/` leen literales del skill (`dod-story-code-review.test.js` y los seis `story-code-review-*.test.js`), entre ellos los encabezados `#### 4a.3.` y `#### 4a.4.`, `$REVIEW_PATH` y los mensajes de lanzamiento con `[n/4]`. La plantilla del reporte es `skills/story-code-review/assets/code-review-report-template.md`: `## Veredicto` es su primera sección y `test/story-code-review-review-md.test.js` fija sus encabezados de nivel 2 y 3.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-code-review/SKILL.md con 84 243 bytes en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 58 970 bytes o menos
  Y el frontmatter no tiene la clave triggers:
  Y conserva los encabezados "#### 4a.3." y "#### 4a.4.", $REVIEW_PATH, los mensajes de lanzamiento con [n/4] y las demás anclas inventariadas
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – Descripción breve con sus frases de invocación
```gherkin
Dado la descripción de 399 caracteres del skill
Cuando el mantenedor la reescribe
Entonces tiene 350 caracteres o menos
  Y conserva las frases de invocación "code review", "revisar código", "story-code-review", "quality gate post-implement" y "validar implementación"
```

### AC-3 - Escenario principal – code-review-report.md con una línea por hallazgo
```gherkin
Dado una historia implementada cuya revisión da hallazgos de varios revisores
Cuando el usuario ejecuta /story-code-review sobre ella con el skill compactado
Entonces code-review-report.md no supera el presupuesto de líneas declarado
  Y "## Veredicto" es su primera sección
  Y cada hallazgo ocupa una línea, con su Archivo:Línea en lugar del código copiado
  Y conserva los encabezados de la plantilla y lo que leen story-implement y story-implement-tasks
```

### AC-4 - Escenario alternativo – Rework con NEEDS-CHANGES
```gherkin
Dado una revisión con un hallazgo bloqueante verificado
Cuando el árbitro consolida los informes con el skill compactado
Entonces el veredicto es NEEDS-CHANGES, como con la versión original
  Y fix-directives.md conserva su plantilla y su lista blanca de archivos
  Y la historia vuelve a IMPLEMENT/TODO
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La compactación MUST NOT cambiar estados, mensajes, flags, veredictos ni la conducta del árbitro. → cubierta por [AC-1, AC-4]
- **Regla-2:** La descripción MUST conservar sus frases de invocación. → cubierta por [AC-2]
- **Regla-3:** `code-review-report.md` MUST dar una línea por hallazgo y conservar `## Veredicto` como primera sección. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-code-review --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Reporte más corto:** el `code-review-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (9 437 bytes), como pide SMOKE-3.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Compactar los cuatro revisores de `agents/`: lo hace STORY-229.
- Un consolidador de `story-code-review` o cambios en la delegación: lanzamiento de los revisores, modo `--sequential` y bloque de contexto.
- Bajar `SKILL.md` de 500 líneas o dividirlo en núcleo y `references/`: queda para la épica siguiente.
- Cambiar la plantilla de `fix-directives.md`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-228 — story-code-review compacto y code-review-report ejecutivo

- **Dependencia:** STORY-223 (guía de redacción lean). Comparte pruebas con STORY-229: las dos deben dejar pasar `npm test`.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.
