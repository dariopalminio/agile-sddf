---
alwaysApply: false
type: story
id: STORY-231
kind: chore
slug: STORY-231-story-delivery-compacto
title: "story-delivery compacto"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-delivery compacto

## Narrativa
**Como** mantenedor de Agile-SDDF que entrega cada historia verificada con `/story-delivery`  
**Quiero** que `skills/story-delivery/SKILL.md` ocupe al menos un 30 % menos de bytes y menos de 500 líneas, con la descripción en 350 caracteres o menos  
**Para** que la entrega cueste menos tokens y que su descripción, que se paga en cada sesión, siga activando el skill con las mismas frases

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 528 líneas y 34 891 bytes, y su descripción tiene 606 caracteres: supera el presupuesto de 500 del guardrail de creación de skills, cuya meta es 350. Ya no tiene `triggers:`. El skill lleva una historia de `VERIFY/DONE` a `DELIVER/DONE` con confirmación humana, en los modelos batch y continuous, con `--dry-run` y `--force`.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-delivery/SKILL.md con 34 891 bytes y 528 líneas en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 24 423 bytes o menos y wc -l, menos de 500 líneas
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – Descripción breve con sus frases de invocación
```gherkin
Dado la descripción de 606 caracteres del skill
Cuando el mantenedor la reescribe
Entonces tiene 350 caracteres o menos
  Y conserva las frases de invocación "story-delivery", "entregar historia", "DELIVER", "DoD de entrega", "delivery-model continuous", "dry-run de entrega" y "forzar entrega"
```

### AC-3 - Escenario principal – Entrega por las mismas transiciones
```gherkin
Dado una historia en VERIFY/DONE que cumple el DoD de entrega
Cuando el usuario ejecuta /story-delivery sobre ella con el skill compactado y confirma la entrega
Entonces la historia queda en DELIVER/DONE por las mismas transiciones que con la versión original
```

### AC-4 - Escenario alternativo / error – Entrega bloqueada por el DoD
```gherkin
Dado una historia en VERIFY/DONE con un criterio incumplido del DoD de entrega
Cuando el usuario ejecuta /story-delivery sobre ella con el skill compactado, sin flags
Entonces la entrega queda bloqueada con el mismo mensaje que con la versión original, que sugiere --force
  Pero story.md no cambia
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La descripción MUST conservar las siete frases de invocación. → cubierta por [AC-2]
- **Regla-2:** La compactación MUST NOT cambiar estados, mensajes, flags (`--dry-run`, `--force`) ni la confirmación humana. → cubierta por [AC-3, AC-4]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-delivery --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Cambiar el DoD de entrega (`docs/guardrails/dod-story-deliver.md`) o los modelos batch y continuous.
- Compactar la plantilla de `delivery-report.md`: no es uno de los reportes de la épica.
- Compactar `story-complete` u otros skills de cierre.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-231 — story-delivery compacto

- **Dependencia:** STORY-223 (guía de redacción lean).
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-4, CS-6, CS-7 · SMOKE-1, SMOKE-3.
