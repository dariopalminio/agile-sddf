---
alwaysApply: false
type: story
id: STORY-230
kind: chore
slug: STORY-230-story-verify-compacto-y-verify-report-ejecutivo
title: "story-verify compacto y verify-report ejecutivo"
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

# 📖 Historia: story-verify compacto y verify-report ejecutivo

## Narrativa
**Como** mantenedor de Agile-SDDF que verifica cada historia con `/story-verify`  
**Quiero** que `skills/story-verify/SKILL.md` y su agente `qa-engineer.agent.md` ocupen al menos un 30 % menos de bytes y que `verify-report.md` registre cada comando con su exit code y una línea de resumen, sin pegar su salida  
**Para** que la fase VERIFY cueste menos tokens sin perder la evidencia que leen `story-delivery`, `epic-validate` y el rework

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 735 líneas y 46 789 bytes y conserva la clave muerta `triggers:`; `skills/story-verify/agents/qa-engineer.agent.md` tiene 4 700 bytes. La mediana de `verify-report.md` es de 5 597 bytes. Su plantilla es `skills/story-verify/assets/verify-report-template.md`, con `## Veredicto` como primera sección. Leen el reporte `story-delivery`, `epic-validate` y, en el rework, `story-implement` y `story-implement-tasks`.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md y agente compactados
```gherkin
Dado skills/story-verify/SKILL.md con 46 789 bytes y 735 líneas, y qa-engineer.agent.md con 4 700 bytes, en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor los compacta según la guía de redacción lean
Entonces SKILL.md da 32 752 bytes o menos con wc -c y menos de 500 líneas con wc -l
  Y qa-engineer.agent.md da 3 290 bytes o menos
  Y el frontmatter de SKILL.md no tiene la clave triggers: y su description no supera 350 caracteres
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – verify-report.md sin salida pegada
```gherkin
Dado una historia en CODE-REVIEW/DONE
Cuando el usuario ejecuta /story-verify sobre ella con el skill compactado
Entonces verify-report.md no supera el presupuesto de líneas declarado
  Y "## Veredicto" es su primera sección
  Y cada comando ejecutado ocupa una línea con su exit code y un resumen, sin su salida
  Y conserva las secciones y claves que leen story-delivery y epic-validate
```

### AC-3 - Escenario alternativo – Prueba que falla
```gherkin
Dado una historia en CODE-REVIEW/DONE cuyo comando de pruebas termina con un exit code distinto de 0
Cuando el usuario ejecuta /story-verify sobre ella con el skill compactado
Entonces el veredicto y el estado resultante son los mismos que con la versión original
  Y verify-report.md detalla el fallo como hallazgo, con el exit code y la prueba que falla, sin pegar la salida del comando
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `verify-report.md` MUST registrar cada comando con su exit code y una línea de resumen, y MUST NOT pegar su salida. → cubierta por [AC-2, AC-3]
- **Regla-2:** La compactación MUST NOT cambiar estados, mensajes, flags, veredictos ni el rework. → cubierta por [AC-1, AC-3]
- **Regla-3:** `verify-report.md` MUST conservar `## Veredicto` como primera sección y lo que leen sus consumidores. → cubierta por [AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-verify --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Reporte más corto:** el `verify-report.md` que escribe el skill compactado ocupa menos bytes que la mediana de la línea base (5 597 bytes), como pide SMOKE-3.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Trasladar `agents/` a `assets/agents/`.
- Cambiar la detección del modo de ejecución o los comandos que ejecuta el skill.
- Cambiar la plantilla de `fix-directives.md`.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-230 — story-verify compacto y verify-report ejecutivo

- **Dependencia:** STORY-223 (guía de redacción lean). Con STORY-229 cumple CS-3: los cinco agentes locales quedan en 31 962 bytes o menos.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-3, CS-4, CS-5, CS-6, CS-7 · SMOKE-1, SMOKE-3.
