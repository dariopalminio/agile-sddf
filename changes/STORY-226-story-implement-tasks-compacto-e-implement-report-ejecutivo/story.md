---
alwaysApply: false
type: story
id: STORY-226
kind: chore
slug: STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo
title: "story-implement-tasks compacto e implement-report ejecutivo"
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-227-story-implement-compacto
---
[[EPIC-034-compactar-skills-criticos-y-reportes]]

# 📖 Historia: story-implement-tasks compacto e implement-report ejecutivo

## Narrativa
**Como** mantenedor de Agile-SDDF que implementa historias tarea por tarea con `/story-implement-tasks`  
**Quiero** que `skills/story-implement-tasks/SKILL.md` ocupe al menos un 30 % menos de bytes y que `implement-report.md` liste las tareas por ID y estado sin copiar `tasks.md`  
**Para** que implementar y revisar cada historia consuma menos tokens sin perder lo que leen `story-code-review` y `story-verify`

## Contexto y valor *(si aplica)*
En la línea base de la épica, `SKILL.md` tiene 994 líneas y 58 509 bytes y conserva la clave muerta `triggers:`. La mediana de `implement-report.md` es de 11 047 bytes, y su «Tabla de Estado por Tarea» copia la descripción de cada tarea de `tasks.md`: el reporte de STORY-219 la repite en 29 filas. `story-code-review` y `story-verify` leen del reporte, entre otras cosas, los encabezados `## Correcciones de fix-directives.md (ronda N)` para contar las rondas de rework. El skill ejecuta además la vía ligera de `kind: docs` (ADR-0024), cuya tabla «Verificación por tarea» registra el comando de cada tarea y su resultado. Va tercera en el orden sugerido de la épica.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – SKILL.md compactado sin perder anclas
```gherkin
Dado skills/story-implement-tasks/SKILL.md con 58 509 bytes en la línea base de la épica
  Y sus anclas inventariadas en el design.md de esta historia
Cuando el mantenedor lo compacta según la guía de redacción lean
Entonces wc -c da 40 956 bytes o menos
  Y el frontmatter no tiene la clave triggers: y su description no supera 350 caracteres
  Y todas las anclas inventariadas siguen presentes
  Y npm test y npm run verify:repository pasan, sin cambios en test/ ni en los casos existentes de evals.json
```

### AC-2 - Escenario principal – implement-report.md sin copias de tasks.md
```gherkin
Dado una historia en PLAN/DONE con tasks.md
Cuando el usuario ejecuta /story-implement-tasks sobre ella con el skill compactado
Entonces implement-report.md no supera el presupuesto de líneas declarado
  Y lista cada tarea por su ID y su estado, sin copiar su descripción de tasks.md
  Y detalla solo las tareas bloqueadas y los criterios DoD incumplidos, y resume lo que pasa
  Y conserva las secciones y claves que leen story-code-review y story-verify
```

### AC-3 - Escenario alternativo – Vía ligera de kind: docs
```gherkin
Dado una historia kind: docs en PLAN/DONE cuyas tareas declaran su comando de verificación
Cuando el usuario ejecuta /story-implement-tasks sobre ella con el skill compactado
Entonces implement-report.md conserva la tabla "Verificación por tarea" con las columnas Tarea, Comando, Esperado, Obtenido y Estado
  Y registra el resultado obtenido de cada comando sin pegar su salida
```

### AC-4 - Escenario de error – Estado no admitido
```gherkin
Dado una historia en PLAN/IN-PROGRESS
Cuando el usuario ejecuta /story-implement-tasks sobre ella con el skill compactado
Entonces la ejecución se detiene con el mismo mensaje que con la versión original, que lista los estados admitidos y sugiere /story-plan
  Pero story.md y tasks.md no cambian
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** La compactación MUST NOT cambiar estados, mensajes, flags ni la conducta del skill: solo recorta texto redundante o verboso. → cubierta por [AC-1, AC-4]
- **Regla-2:** `implement-report.md` MUST remitir a las tareas por ID y MUST NOT copiar su descripción de `tasks.md`. → cubierta por [AC-2]
- **Regla-3:** Con `kind: docs`, `implement-report.md` MUST conservar la tabla «Verificación por tarea» que fija ADR-0024. → cubierta por [AC-3]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Regresión con evals:** una corrida manual de `npm run test:eval -- story-implement-tasks --only <casos>` sobre los casos que elige el humano, con al menos un camino feliz y un caso de error, pasa y queda registrada en el `verify-report.md` de esta historia.
- **CNF-2 — Reporte más corto:** el `implement-report.md` de una historia implementada con el skill compactado ocupa menos bytes que la mediana de la línea base (11 047 bytes).

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Bajar `SKILL.md` de 500 líneas o dividirlo en núcleo y `references/`: queda para la épica siguiente.
- Cambiar la plantilla de `tasks.md`, la de `fix-directives.md` o la forma de los comandos de verificación.
- Compactar `/story-implement`: lo hace STORY-227.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
Generado automáticamente desde la épica: EPIC-034-compactar-skills-criticos-y-reportes/epic.md
Feature origen: STORY-226 — story-implement-tasks compacto e implement-report ejecutivo

- **Dependencia:** STORY-223 (guía de redacción lean). STORY-227 aplica el mismo criterio al `implement-report.md` de la vía TDD de `/story-implement`.
- **Instalación local:** al cerrar la historia, reinstalar las copias ignoradas de `.claude/skills/` y `.github/skills/` para que el resto de la épica use el skill compactado.
- **Criterios de la épica:** CS-2, CS-4, CS-5, CS-6, CS-7 · SMOKE-1.
