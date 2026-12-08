---
type: finvest-evaluation
story-id: STORY-212
finvest-score: 4.07
verdict: APPROVED
evaluated: 2026-12-05
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.07 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que lee la documentación del dominio
> **Quiero** que `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describan la jerarquía dominio → capacidad → feature → historia del glosario y el agrupamiento de las historias de una épica por feature
> **Para** no encontrar la feature definida como «Capacidad del sistema» en un documento y como un comportamiento dentro de una capacidad en el glosario

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 4 | `# 📖 Historia:` + `## Narrativa` con las tres cláusulas y un rol real; el `Para` describe la incoherencia que se evita, no el resultado para el Product Owner |
| Criterios de aceptación | 5 | Sección presente con AC-1 (escenario principal) y AC-2 (escenario alternativo) nombrados como `###` |
| Escenarios Gherkin | 4 | 2 escenarios en bloques `gherkin` con `Dado/Cuando/Entonces` y `Y`; sin Esquema del escenario ni `Pero` en el alternativo |

**F_score = (4 × 0.4) + (5 × 0.3) + (4 × 0.3) = 4.30 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-208, sin entregar: el agrupamiento por feature que describen AC-1 (hierarchy y README) no existe hasta entonces. La corrección de «Capacidad del sistema» y AC-2 sí son independientes |
| **N** – Negociable | 4 | Fija el resultado verificable (definiciones del glosario, grep sin coincidencias, dos niveles de work item) y deja abierta la redacción y la forma del diagrama |
| **V** – Valiosa | 4 | Valor observable: desaparece una definición que contradice el glosario justo en la distinción capacidad/feature que EPIC-032 pide usar al nombrar los encabezados |
| **E** – Estimable | 5 | Tres archivos Markdown con cambios acotados; estimación trivial (< 1 día) |
| **S** – Small | 4 | 2 escenarios independientes (6 y 4 pasos); un solo comando de verificación |
| **T** – Testeable | 4 | AC-1 tiene un comando con salida exacta (ninguna línea); los demás `Entonces` se comprueban leyendo una fila, una tabla o una definición concretas |

**INVEST_Score = (2 + 4 + 4 + 5 + 4 + 4) / 6 = 3.83 / 5.0**

---

## Resultado Final

**F – Formato:** 4.30 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 5 / 5
**S – Small:** 4 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.07 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (2):** la dependencia de STORY-208 está declarada en las notas, pero obliga a un orden fijo. Dos opciones:
  - Aceptarla y planificar STORY-212 después de que STORY-208 llegue a `DELIVER`, que es lo que ya indica la nota.
  - Quitar de AC-1 los dos `Y` que describen el agrupamiento por feature (hierarchy y README) y dejarlos para STORY-208 o para una historia posterior; la historia quedaría independiente (I ≥ 4) con solo la alineación al glosario y AC-2.
- **F – Formato (`Para`):** expresar el resultado para el Product Owner y no la incoherencia evitada, p. ej. «Para distinguir capacidad de feature al nombrar los encabezados `### <Dominio>-<Capacidad>-<Feature>:` de una épica».
- **F – Gherkin:** añadir un `Pero` en AC-2 (p. ej. «Pero no añade una fila para la feature en la tabla de niveles») para cubrir explícitamente el caso que se quiere evitar.
- **Regla-2:** «Ningún documento … MUST definir» mezcla negación y palabra clave; redactar como «Los documentos de `docs/` y el `README.md` MUST NOT definir la feature como una capacidad».
- **Notas:** la sección de criterios no funcionales solo tiene `[Por completar]`; en una historia `docs` sin requisitos no funcionales conviene retirarla, como cualquier sección `*(si aplica)*` sin contenido.
