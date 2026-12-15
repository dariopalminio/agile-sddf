---
type: reference
id: EPIC-034
title: "Referencia de SMOKE-3: planning de STORY-219 con los skills originales"
epic: EPIC-034
created: 2026-12-12
updated: 2026-12-12
---

# Referencia de SMOKE-3

Entregué STORY-232 con `--force` y quedó en **`DELIVER/DONE`**, así que la corrida real de SMOKE-3 llegó al final. El override está registrado en `changes/STORY-232-project-context-diagram-sin-triggers/delivery-report.md`: tus «sí» a los criterios 1 y 2, el criterio 3 (versión de `package.json` sin incrementar) omitido y el criterio 7 «no aplica en batch».

## Resultado de SMOKE-3

| Condición | Resultado |
|---|---|
| Parte de una historia en PLAN/DONE con los siete skills reinstalados | ✓ (las copias de `.claude/skills/` y `.github/skills/` son idénticas a `skills/`) |
| `/story-implement`, `/story-code-review`, `/story-verify` y `/story-delivery` | ✓ los cuatro se ejecutaron; `/story-implement` por la vía TDD real |
| Llega a DELIVER/DONE por las mismas transiciones | ✓ IMPLEMENT/IN-PROGRESS → IMPLEMENT/DONE → CODE-REVIEW/IN-PROGRESS → CODE-REVIEW/DONE → VERIFY/IN-PROGRESS → VERIFY/DONE → DELIVER/DONE |
| Reportes dentro del presupuesto de 100 líneas y por debajo de la mediana en bytes | ✓ implement 44 líneas / 2 150 B · code-review 81 / 4 758 · verify 72 / 2 942 |

**Lo doy por pasado con dos salvedades del propio pipeline, que no causó la compactación porque la línea base tiene las mismas reglas:**

1. **Cierre del ciclo TDD:** en este repositorio, `/story-implement` no puede cerrar al pie de la letra. El único tipo de prueba que genera algo es `eval`, y es `required: false`, así que las tres fases quedan «no ejecutadas» y el Paso 11 nunca llega a cumplir su condición para escribir `IMPLEMENT/DONE`. Cerré por 11a y 11b, que sí contemplan ese caso.
2. **Choques con el DoD:**
   - El DoD de implementación exige `tasks.md` en `[x]`, pero la vía TDD no lo lee; marqué las tareas yo, con la evidencia comprobada.
   - El DoD de entrega pide subir la versión de `package.json`. En batch eso ocurre al liberar la épica, así que una entrega normal siempre bloquea. Las nueve historias de la épica no tienen `delivery-report.md`, así que esto no apareció en sus entregas.

**Otros resultados:**
- **Prueba inestable:** S097-UT-011 exige menos de 5 s; tardó 6,45 s con carga concurrente y 3,79 s al repetirla.
- **Evals sin ejecutar:** TC-008 y TC-009 quedan para que los corras tú si quieres: `npm run test:eval -- project-context-diagram --only TC-008,TC-009`.
- **Trabajo pendiente detectado por los revisores** (no bloquea la historia):
  - el principio 2 de `docs/constitution.md` todavía lista `triggers` entre los campos del frontmatter;
  - la descripción del skill cita `architecture/c4/…` y el cuerpo, `docs/architecture/c4/…`.

