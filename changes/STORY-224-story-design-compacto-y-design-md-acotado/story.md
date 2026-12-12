---
alwaysApply: false
type: story
id: STORY-224
kind: chore
slug: STORY-224-story-design-compacto-y-design-md-acotado
title: "story-design compacto y design.md acotado"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-design compacto y design.md acotado

## Narrativa
**Como** mantenedor de Agile-SDDF que planifica cada historia con `/story-design`  
**Quiero** que `skills/story-design/SKILL.md` ocupe al menos un 30 % menos de bytes y que `design.md` tenga un presupuesto de líneas, sin repetir `story.md` ni la plantilla  
**Para** que cada historia pague menos tokens al cargar el skill y al releer `design.md`, la salida más grande del pipeline

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 561 líneas y 24 324 bytes y conserva la clave muerta `triggers:`. `design.md` es la salida más grande del pipeline, con una mediana de 29 640 bytes en 83 historias archivadas, y dentro de una misma historia la releen hasta seis skills posteriores, como `story-tasking`, `story-testcases`, `story-analyze` y los dos skills de implementación. Buena parte de ese tamaño son copias de `story.md` y del texto de la plantilla (`skills/story-design/assets/design-template.md`). Las historias siguientes de esta épica leen el `design.md` que produce este skill, por eso va segunda en el orden sugerido.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-design/SKILL.md con 24 324 bytes y 561 líneas en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 17 026 bytes o menos y wc -l, menos de 500 líneas
  Y el frontmatter no tiene la clave triggers: y su description no supera 350 caracteres
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – design.md acotado y sin copias
```gherkin
Dado una historia con story.md y sus criterios de aceptación
Cuando el usuario ejecuta /story-design sobre ella con el skill compactado
Entonces design.md no supera el presupuesto de líneas declarado
  Y remite por ID a los AC y las reglas de story.md en lugar de copiar su texto
  Y no copia el texto de guía de la plantilla
  Y conserva las secciones y claves que leen los skills posteriores, inventariadas en el design.md de esta historia
```

### AC-3 - Escenario alternativo / error – Rechazo sin cambios
```gherkin
Dado un directorio de historia sin story.md
Cuando el usuario ejecuta /story-design sobre él con el skill compactado
Entonces la ejecución se detiene con el mismo mensaje que con la versión original
  Pero no se escribe design.md
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La compactación MUST NOT cambiar estados, mensajes, flags ni la conducta del skill: solo recorta texto redundante o verboso. → cubierta por [AC-1, AC-3]
- **Regla-2:** `design.md` MUST remitir por ID (`AC-n`, `Regla-n`) a `story.md` en lugar de copiar su texto. → cubierta por [AC-2]
- **Regla-3:** `design.md` MUST conservar las secciones y claves que leen sus consumidores. → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-design --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Planning más corto:** sobre la historia de referencia de SMOKE-2, el `design.md` que genera el skill compactado ocupa al menos un 30 % menos de bytes que el de referencia.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Compactar `story-tasking`, `story-testcases`, `story-plan` u otros skills que leen `design.md`.
- Cambiar mensajes, estados o flags de `/story-design`.
- Dividir `SKILL.md` en núcleo y `references/`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-224 — story-design compacto y design.md acotado

- **Dependencia:** STORY-223 (guía de redacción lean).
- **Supuesto:** antes de compactar `story-design` y `story-analyze` se guarda como referencia el planning de una historia hecho con los skills originales (SMOKE-2). Lo guarda la primera de STORY-224 y STORY-225 que se implemente.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-2.
