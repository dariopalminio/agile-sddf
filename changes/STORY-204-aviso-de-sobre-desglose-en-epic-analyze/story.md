---
alwaysApply: false
type: story
id: STORY-204
kind: feat
slug: STORY-204-aviso-de-sobre-desglose-en-epic-analyze
title: "Aviso de sobre-desglose en epic-analyze"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-202-revision-del-desglose-al-generar-historias
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Aviso de sobre-desglose en epic-analyze

## Narrativa
**Como** PO que revisa una épica antes de aprobarla  
**Quiero** que `/epic-analyze` emita un hallazgo WARNING cuando dos o más historias hijas cambian el mismo archivo, con el archivo y las historias  
**Para** reagrupar antes de planificar y no pagar varias veces el diseño, la revisión y la verificación del mismo `SKILL.md`

## Contexto y valor *(si aplica)*
En EPIC-029, aun después de reagrupar de 14 a 8 historias, STORY-188 a STORY-191 cambiaron `skills/story-implement/SKILL.md` y `skills/story-implement-tasks/SKILL.md`, y cada una volvió a leer, diseñar, probar y revisar los mismos archivos (ADR-0024). Hoy `/epic-analyze` cruza el índice de la épica, su contrato de salida y la madurez de las historias hijas, pero no compara sus superficies de cambio. Se ejecuta antes de que el PO apruebe la épica, cuando las historias todavía no tienen `design.md`: reagruparlas ahí evita pagar dos veces la planificación del mismo archivo.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Dos historias hijas cambian el mismo SKILL.md
```gherkin
Dado una épica con dos historias hijas en "SPECIFY/DONE" cuyas líneas "Archivos de cambio" citan "skills/<skill>/SKILL.md"
  Y una línea F1 en su índice
Cuando el usuario ejecuta "/epic-analyze" sobre la épica
Entonces "epic-analyze-report.md" tiene un hallazgo WARNING "DES-01" con la ruta "skills/<skill>/SKILL.md" y la ubicación "<ruta del story.md>:<línea>" de cada historia
  Y ese hallazgo precede en el reporte al "INT-05" de la línea F1
  Y "epic.md" y los dos "story.md" no cambian
```

### AC-2 - Escenario alternativo / error – Archivos índice y referencias de contexto
```gherkin
Dado una épica con dos historias hijas cuyas líneas "Archivos de cambio" solo comparten "docs/index.md"
  Y que citan el mismo "skills/<skill>/SKILL.md" solo en sus criterios de aceptación
  Y una tercera historia hija, sin la línea "Archivos de cambio", que cita ese "SKILL.md" en sus notas adicionales
Cuando el usuario ejecuta "/epic-analyze" sobre la épica
Entonces "epic-analyze-report.md" no tiene hallazgos "DES-01"
  Y los hallazgos de las familias INT, SAL y MAD son los mismos que sin la familia DES
```

### AC-3 - Escenario con datos – Un hallazgo por archivo, solo con historias en changes/
```gherkin
Escenario: Un hallazgo DES-01 por archivo compartido
  Dado una épica con tres historias hijas cuyas líneas "Archivos de cambio" citan "skills/<skill>/SKILL.md"
    Y <archivadas> de ellas archivadas en "changes/archive/"
  Cuando el usuario ejecuta "/epic-analyze" sobre la épica
  Entonces "epic-analyze-report.md" tiene <resultado>
Ejemplos:
  | archivadas | resultado                                                     |
  | ninguna    | un solo hallazgo "DES-01" para ese archivo, con tres ubicaciones |
  | dos        | ningún hallazgo "DES-01"                                      |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** `/epic-analyze` MUST emitir un hallazgo DES-01 (WARNING) por cada archivo de cambio que no es índice y que aparece en la línea `Archivos de cambio` de dos o más historias hijas que siguen en `changes/`: uno por archivo, no uno por pareja de historias → cubierta por [AC-1, AC-3]
- **Regla-2:** solo cuentan las rutas de la línea `Archivos de cambio`; las rutas citadas en otras secciones, los artefactos de la propia historia y los archivos índice (`docs/index.md`, `docs/decisions/README.md` y `CHANGELOG.md`) MUST NOT producir DES-01, y una historia sin esa línea no produce hallazgos DES → cubierta por [AC-2]
- **Regla-3:** DES-01 MUST NOT modificar `epic.md` ni los `story.md` ni cambiar las reglas de las familias INT, SAL y MAD; en el orden determinista de hallazgos, `DES-` precede a `INT-` → cubierta por [AC-1, AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos de DES-01 se escriben en `skills/epic-analyze/evals/evals.json` antes de cambiar `skills/epic-analyze/SKILL.md` (principio 11 de la constitución); `npm run test:eval -- epic-analyze` se ejecuta a mano (principio 14).

- **CNF-2 — Determinismo:** con las mismas fuentes, `/epic-analyze` produce los mismos hallazgos DES-01 y en el mismo orden.

- **CNF-3 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Que `/epic-refine` corrija los avisos de sobre-desglose, o un skill que fusione historias ya creadas: tras asignar IDs, la reagrupación sigue siendo manual.
- Inferir los archivos de cambio de las rutas citadas en los criterios de aceptación o en el «Quiero», alternativa que descarta ADR-0024 por sus falsos positivos.
- Escribir la línea `Archivos de cambio` en los `story.md` que genera `/epic-generate-stories`: STORY-202.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** generada por `/epic-generate-stories` el 2026-11-28 desde `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, historia «Aviso de sobre-desglose en epic-analyze».
- Cubre **CS-4** y **SMOKE-3** de la épica, y de **CS-7**, el `evals.json` de `epic-analyze`. Los requisitos que nombra la épica no incluyen uno de `/epic-analyze`: ninguno de `docs/requirements/` lo describe.
- **Dependencia:** ADR-0024 fija el código, la severidad y el orden de DES-01 («Aviso de sobre-desglose en `epic-analyze`»). DES-01 solo ve las historias que declaran la línea `Archivos de cambio`, que STORY-207 añade a la plantilla y escriben `/epic-generate-stories` (STORY-202) o el autor a mano.
- **Punto de partida:** el veredicto de `/epic-analyze` es una función pura de los conteos de todas las familias (`skills/epic-analyze/SKILL.md:276`), así que cada DES-01 suma al umbral de WARNING que da `NEEDS-REFINEMENT`.
- **Rúbrica FINVEST:** se especifica con la rúbrica actual; si obtiene `SPLIT` antes de que se entregue STORY-203, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `skills/epic-analyze/SKILL.md`, `skills/epic-analyze/evals/evals.json`
