---
name: story-evaluation
description: "Evalúa una historia con FINVEST (Formato + INVEST) y emite el veredicto APPROVED / NEEDS-REFINEMENT / SPLIT en ## Veredicto y verdict, junto con scores y recomendaciones."
triggers:
  - "story-evaluation"
  - "evaluar historia"
  - "FINVEST"
  - "calidad de historia"
  - "score historia"
  - "revisar historia de usuario"
---

# Skill: `/story-evaluation`

## Objetivo

Evalúa la calidad de una historia de usuario aplicando la rúbrica **FINVEST** (Formato + INVEST) con escala Likert 1–5. Produce un score por dimensión, score global, veredicto (`APPROVED` / `NEEDS-REFINEMENT` / `SPLIT`) en `## Veredicto` y `verdict`, y recomendaciones accionables.

**Qué hace este skill:**
- Evalúa el formato de la historia contra el template canónico `story-template.md` (dimensión F)
- Aplica las 6 dimensiones INVEST con rúbricas Likert 1–5
- Calcula F_score, INVEST_Score y FINVEST_Score
- Emite un veredicto (`APPROVED` / `NEEDS-REFINEMENT` / `SPLIT`) con recomendaciones accionables
- Concilia `S – Small = 1` con el costo de la épica por las vías de ADR-0024 (umbral, excepción documentada o decisión del PO): conserva el score de S, registra la vía en el reporte y no crea valores de veredicto
- Genera el reporte en `finvest-evaluation-report.md` dentro del directorio de la historia (si el input fue ID o ruta de archivo)
- Si el veredicto es `APPROVED` y el input fue una ruta de archivo, actualiza el frontmatter de `story.md` con `status: SPECIFY` / `substatus: DONE`

**Qué NO hace este skill:**
- Generar diseño, tasks ni artefactos de planning
- Corregir o reescribir la historia automáticamente
- Crear artefactos distintos de `finvest-evaluation-report.md` en `changes/`

---

## Entrada

- Texto libre de historia de usuario
- Identificador `STORY-NNN` de una historia existente en `changes/`
- Ruta de archivo `story.md`

---

## Parámetros

- `{story ID}` — texto libre, ID (ej. `STORY-057`) o ruta de archivo de la historia a evaluar (obligatorio)

---

## Precondiciones

- Si el input es una ruta de archivo: el archivo debe existir y ser legible
- El template `docs/templates/story-template.md` debe existir (requerido para evaluar la dimensión F)

---

## Dependencias

- Skills: ninguno
- Archivos: [`docs/templates/story-template.md`], [`assets/evaluation-output-template.md`]

---

## Modos de ejecución

- **Modo manual** (`/story-evaluation`): el usuario proporciona el texto, identificador o ruta de la historia; el skill muestra el reporte completo con scores, veredicto y recomendaciones
- **Modo Agent** (invocado por `story-specify` u orquestador): automático, recibe la historia como contexto, retorna el veredicto y el reporte; si el veredicto es `APPROVED` y el input fue una ruta de archivo, actualiza el frontmatter de `story.md` directamente

---

## Restricciones / Reglas

- Este skill resuelve localmente la raíz de artefactos y no requiere un diagnóstico adicional para producir su resultado.
- El template `story-template.md` es de solo lectura — nunca escribir en él ni usarlo como ruta de salida.
- Si `F_score < 2.5`, no evaluar dimensiones INVEST — emitir `NEEDS-REFINEMENT` (fila 1 del Paso 4) por formato insuficiente.
- **Imágenes adjuntas:** si el input incluye imágenes adjuntas (wireframes, screenshots u otros archivos binarios de imagen), ignorarlas completamente. Evaluar únicamente el contenido en texto (Markdown) de la historia de usuario. Si el usuario adjunta solo una imagen sin texto de historia, indicar que el skill requiere texto para evaluar.
- Responder siempre en el mismo idioma que la historia de entrada.
- NO modifique ningún archivo existente en el código fuente (estamos en etapa de especificación, no de implementación)
- NO genere código; este skill solo evalúa, no crea archivos.
- **Encoding**: All generated `.md` files MUST be saved as **UTF-8 without BOM**. 
  Do not use Latin-1, CP-1252, or any other encoding. 
  If you see characters like `Ã³` or `ðŸ“–`, that indicates an encoding error — fix it.

---

## Contexto de ejecución

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.


## Flujo de ejecución

### Paso 1 — Resolver la historia y leer template canónico

**Resolución por ID:** si el input es un identificador `STORY-NNN`, resolver su directorio con Glob `changes/STORY-NNN-*/story.md` (primera coincidencia; el directorio padre del archivo es el directorio de la historia). Si no hay coincidencia, emitir `❌ No se encontró la historia STORY-NNN en changes/` y detener la ejecución sin evaluar ni generar reporte; no se consulta ni se crea nada fuera de `changes/`. El Paso 6 reutiliza el directorio resuelto aquí.

El archivo `docs/templates/story-template.md` es la **única fuente de información estructural** para la dimensión F. Define qué secciones existen, en qué orden y con qué propósito. Nunca hardcodear los nombres o la estructura de las secciones — siempre derivarlos del template en tiempo de ejecución. El template es de **solo lectura**.

Leer el archivo `docs/templates/story-template.md`.

- Si el archivo central **no existe**: usar como fallback el seed `assets/story-template.md` del skill `story-creation` y emitir:
  > ⚠️ Usando template del skill story-creation. Ejecuta `sddf-init` para centralizarlo en `docs/templates/`.
- Si tampoco existe el fallback: detener la ejecución (ver Manejo de errores).
- Si alguno de los dos **existe**: continuar al Paso 2.

La dimensión **F (Formato)** evalúa qué tan cerca está la historia de este template. Una historia que no sigue el template puede igualmente evaluarse, pero obtendrá scores más bajos en F en función de cuánto se aleja de la estructura definida.

---

### Paso 2 — Evaluar F (Formato) — Gateway

Evaluar tres componentes de forma independiente en escala 0–5, luego calcular el F_score ponderado:

```
F_score = (puntaje_historia × 0.4) + (puntaje_criterios × 0.3) + (puntaje_gherkin × 0.3)
```

**Si F_score < 2.5 → emitir `NEEDS-REFINEMENT` (fila 1 del Paso 4) sin evaluar INVEST. Indicar el motivo y recomendaciones de formato.**

**Si F_score ≥ 2.5 → Continuar con el Paso 3.**

---

### Paso 3 — Evaluar dimensiones INVEST

Asignar un score 1–5 a cada dimensión usando las rúbricas de referencia al final de este flujo.

```
INVEST_Score = (I + N + V + E + S + T) / 6
FINVEST_Score = (F_score + INVEST_Score) / 2
```

**Reglas críticas:**
1. Si cualquier dimensión INVEST distinta de S tiene score = 1, aplica la fila 2 del Paso 4. Con S = 1 y otra dimensión = 1, gana esa fila.
2. Si S – Small = 1 y ninguna otra dimensión INVEST = 1, aplica la fila 3 del Paso 4 antes que cualquier fila de score, salvo que el tamaño esté conciliado (Paso 3b): entonces la fila 3 no aplica y el veredicto sale de las filas 4 a 6.

---

### Paso 3b — Conciliar el tamaño (ADR-0024)

**Condición:** se ejecuta solo si S – Small = 1, también cuando otra dimensión INVEST vale 1. Con S ≥ 2, o con F_score < 2.5 (INVEST no se evalúa), se omite y `conciliacion` queda vacía.

ADR-0024 concilia `S – Small = 1` con el costo de la épica por tres vías. El score de S se conserva (`**S – Small:** 1 / 5` y el `INVEST_Score` lo incluyen) y no se crean valores de veredicto: el vocabulario sigue siendo `APPROVED | NEEDS-REFINEMENT | SPLIT` (G-03 de `docs/policies/validation-contract-policy.md`).

**1. Detectar las líneas de `story.md`.** Leer solo la sección que empieza por `## 🔗 Notas adicionales` (con texto libre, la misma sección del texto recibido) y, dentro de ella, las líneas de lista que empiezan por:

| Línea | Forma fija | Dato que aporta |
|---|---|---|
| Superficie | `- **Archivos de cambio:**` seguida de rutas entre backticks | Rutas: cada fragmento entre backticks de la línea |
| Excepción documentada | `- **Tamaño (ADR-0024):** excepción C-<k> — <motivo> (<YYYY-MM-DD>)`, con `<k>` ∈ {1, 2, 3, 4} | `<k>` y `<motivo>` |
| Decisión del PO | `- **Tamaño (ADR-0024):** decisión del PO — <motivo> (<YYYY-MM-DD>)` | `<motivo>` |

- Las rutas citadas fuera de la línea `Archivos de cambio` (contexto, criterios, reglas, otras notas) son contexto y no cuentan.
- `<motivo>` es el texto entre `— ` y ` (<YYYY-MM-DD>)`, sin la fecha.
- Una línea `Tamaño (ADR-0024)` que no cumple ninguna de las dos formas fijas (p. ej. `excepción C-5` o sin fecha) no concilia; los comentarios de S la mencionan como `⚠️ Línea Tamaño (ADR-0024) con forma no válida: <línea>`.

**2. Evaluar las vías en orden** y quedarse con la **primera** que aplica:

1. **Umbral:** existe la línea `Archivos de cambio`, `<n> ≤ 5` y `<m> ≤ 20`. `<n>` cuenta sus rutas cuyo nombre de archivo es `SKILL.md`; `<m>` cuenta todas sus rutas salvo los archivos índice (`docs/index.md`, `docs/decisions/README.md` y `CHANGELOG.md`). Es el umbral de tamaño de ADR-0024: una historia lo supera con más de 5 `SKILL.md` o más de 20 archivos de cambio que no son índice. La línea no declara complejidad, así que cada ruta no índice cuenta como local o estructural: es una cota superior y esta vía nunca concilia una historia que de verdad supera el umbral. Sin la línea `Archivos de cambio`, la vía no aplica.
2. **Excepción documentada:** existe una línea `Tamaño (ADR-0024): excepción C-<k>` válida.
3. **Decisión del PO:** existe una línea `Tamaño (ADR-0024): decisión del PO` válida; vale también por encima del umbral.

Si ninguna vía aplica, `conciliacion` queda vacía y la fila 3 del Paso 4 emite `SPLIT`, como antes.

**3. Fijar `conciliacion`** con la línea literal de la vía que aplica:

| Vía | Línea literal |
|---|---|
| Umbral | `**Conciliación de tamaño (ADR-0024):** umbral — <n> SKILL.md y <m> archivos de cambio` |
| Excepción documentada | `**Conciliación de tamaño (ADR-0024):** excepción C-<k> — <motivo>` |
| Decisión del PO | `**Conciliación de tamaño (ADR-0024):** decisión del PO — <motivo>` |

La línea se escribe en el reporte (Paso 5) aunque el veredicto lo decida la fila 2 (S = 1 junto con otra dimensión = 1): así `/story-specify` sabe que el tamaño ya está conciliado. La conciliación solo cambia el veredicto cuando aplicaría la fila 3.

---

### Paso 4 — Aplicar tabla de veredicto

Se evalúa en orden; gana la primera condición que coincide. Esta tabla aplica el contrato de validación `docs/policies/validation-contract-policy.md` de Agile-SDDF.

| Fila | Condición | Veredicto |
|---|---|---|
| 1 | `F_score < 2.5` (INVEST no se evalúa) | `NEEDS-REFINEMENT` |
| 2 | Alguna dimensión INVEST distinta de S = 1 | `NEEDS-REFINEMENT` |
| 3 | S – Small = 1 sin conciliación de tamaño (Paso 3b) | `SPLIT` |
| 4 | `FINVEST_Score ≥ 4.0` | `APPROVED` |
| 5 | `3.0 ≤ FINVEST_Score < 4.0` | `NEEDS-REFINEMENT` |
| 6 | `FINVEST_Score < 3.0` | `NEEDS-REFINEMENT` |

---

### Paso 5 — Generar output

1. Usar la estructura del template en `assets/evaluation-output-template.md`.
2. Calcular F_score con dos decimales de precisión.
3. Si F_score < 2.5, omitir el Paso 3 y no calcular INVEST; continuar con la fila 1 del Paso 4.
4. Para cada dimensión con score ≤ 3, incluir al menos 1 recomendación concreta y accionable en la sección "Comentarios".
5. Marcar con ⚠️ las dimensiones con score = 1 (críticas).
6. Si la historia no sigue el formato del template, indicar qué secciones faltan o están incorrectas y mostrar el fragmento del template correspondiente como guía.
7. Responder en el mismo idioma que la historia de entrada.
8. Escribir `## Veredicto` como primera sección después del título, con la línea de la primera fila coincidente del Paso 4:

   | Fila | Línea literal |
   |---|---|
   | 1 | `` **Veredicto:** `NEEDS-REFINEMENT` — formato insuficiente: F_score <f> < 2.5; no se evalúa INVEST `` |
   | 2 | `` **Veredicto:** `NEEDS-REFINEMENT` — dimensión crítica: <dims> = 1 `` |
   | 3 | `` **Veredicto:** `SPLIT` — S – Small = 1: historia demasiado grande para una sola entrega `` |
   | 4 | `` **Veredicto:** `APPROVED` — FINVEST <x> ≥ 4.0, sin dimensiones críticas `` |
   | 5 | `` **Veredicto:** `NEEDS-REFINEMENT` — FINVEST <x> entre 3.0 y 4.0 `` |
   | 6 | `` **Veredicto:** `NEEDS-REFINEMENT` — FINVEST <x> < 3.0 `` |

   `<dims>` enumera todas las dimensiones con score 1 en orden I, N, V, E, S, T. Con una sola dimensión se escribe «dimensión crítica: X = 1». `<f>` y `<x>` tienen dos decimales.
9. Sustituir `{gateway_resultado}` por uno de los dos textos fijos: `✅ F_score ≥ 2.5 — se evalúa INVEST.` o `❌ F_score < 2.5 — no se evalúa INVEST.`
10. Si `conciliacion` (Paso 3b) no está vacía, sustituir `{conciliacion_tamano}` por su línea, que queda inmediatamente después de `**S – Small:** 1 / 5` en `## Resultado Final`; la recomendación de S en «Comentarios» cita la vía y no propone dividir la historia. Si está vacía, retirar el marcador y su comentario: el reporte no tiene ninguna línea `Conciliación de tamaño`.

---

### Paso 6 — Guardar reporte en archivo

**Condición:** el input fue proporcionado como ID (`STORY-NNN`) o como ruta de archivo (no texto libre).

1. Resolver la ruta del directorio de la historia:
   - Si el input fue un ID → usar el directorio resuelto en el Paso 1 (`changes/STORY-NNN-*/`).
   - Si el input fue una ruta de archivo → usar el directorio que contiene ese archivo.
2. Escribir el reporte completo en:
   `<directorio-de-la-historia>/finvest-evaluation-report.md`
3. El archivo usa el frontmatter de `assets/evaluation-output-template.md`, seguido del cuerpo Markdown. En la conversación mostrar solo el cuerpo desde `# Evaluación FINVEST`; con texto libre no escribir frontmatter ni archivo.
4. Si el archivo ya existe, sobreescribirlo (la evaluación más reciente siempre reemplaza la anterior).
5. Confirmar en el output: `✓ Reporte guardado: <ruta>/finvest-evaluation-report.md (verdict: <VALOR>)`
6. Si el directorio no es accesible, emitir advertencia y continuar sin bloquear:
   `⚠️ No se pudo guardar el reporte en: <ruta> — verifica permisos`

---

### Paso 7 — Actualizar frontmatter si APPROVED

**Condición:** veredicto = `APPROVED` Y el input fue proporcionado como ruta de archivo (no como texto libre) o ID de story (ubicada en un archivo).

1. Verificar que el archivo existe en la ruta proporcionada o con el `{story ID}` proporcionado.
2. Actualizar únicamente los campos `status` y `substatus` en el frontmatter YAML del archivo:
   - `status: SPECIFY`
   - `substatus: DONE`
3. Si los campos no existen en el frontmatter, agregarlos.
4. No modificar ningún otro campo del frontmatter ni el cuerpo del archivo.
5. Confirmar en el output: `✓ Frontmatter actualizado: status: SPECIFY / substatus: DONE`
6. Si el archivo no es accesible o no tiene frontmatter YAML válido, emitir advertencia y continuar sin bloquear:
   `⚠️ No se pudo actualizar el frontmatter de: <ruta> — verifica permisos y formato`

> La transición a `status: SPECIFY` / `substatus: DONE` es la **única huella de la aprobación en `story.md`**; el score y el veredicto viven en `finvest-score` y `verdict` de `finvest-evaluation-report.md` — el cuerpo de `story.md` no lleva ningún campo FINVEST (STORY-090).

---

### Rúbricas de referencia (F, I, N, V, E, S, T)

#### F – Formato (3 componentes ponderados, basados en `story-template.md`)

##### Componente 1: Sección Historia `## 📖 Historia` con `Como/Quiero/Para` (peso 40%)

Se acepta como sección Historia `## 📖 Historia` o el par `# 📖 Historia:` + `## Narrativa` (template actual); los criterios de score son los mismos para ambas formas.

| Score | Criterio |
|:---:|---|
| 5 | Sección `## 📖 Historia` presente + `Como/Quiero/Para` completo y semánticamente correcto: rol real, acción concreta, beneficio medible |
| 4 | `Como/Quiero/Para` completo y correcto, pero falta el encabezado `## 📖 Historia` o alguna cláusula es débil (ej. `Para` genérico) |
| 3 | `Como/Quiero/Para` presente pero alguna cláusula es incorrecta (ej. `Como` es un sistema, `Quiero` describe implementación técnica) |
| 2 | Falta una cláusula o el formato es libre sin estructura de sección reconocible |
| 1 | Las cláusulas presentes son semánticamente vacías (ej. "Como usuario, Quiero login, Para entrar") |
| 0 | Sin intento de formato historia de usuario |

##### Componente 2: Sección `## ✅ Criterios de aceptación` con escenarios nombrados (peso 30%)

La sección de criterios es la que empieza por `## ✅ Criterios de aceptación` (`## ✅ Criterios de aceptación (escenarios Gherkin)` en el template actual; sin sufijo en historias anteriores); los criterios de score no cambian.

| Score | Criterio |
|:---:|---|
| 5 | Sección `## ✅ Criterios de aceptación` presente + ≥1 **Escenario principal** + ≥1 **Escenario alternativo/error** claramente nombrados como subapartados (`###`) |
| 4 | Sección presente + Escenario principal bien identificado + al menos 1 criterio adicional (no necesariamente alternativo nombrado) |
| 3 | Sección `## ✅ Criterios de aceptación` presente con al menos 1 escenario o criterio reconocible, sin estructura de subapartados |
| 2 | Criterios presentes como lista libre o texto sin la sección de encabezado |
| 1 | Criterios presentes pero completamente vagos o inchequeables (ej. "que funcione bien") |
| 0 | Sin criterios de aceptación |

##### Componente 3: Escenarios Gherkin en bloques ` ```gherkin ` (peso 30%)

| Score | Criterio |
|:---:|---|
| 5 | ≥2 escenarios en bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces/Pero`; incluye **Scenario Outline con tabla `Ejemplos`** o escenario alternativo con `Pero` |
| 4 | ≥2 escenarios en bloques ` ```gherkin ` bien formados (Dado/Cuando/Entonces), con `Y` en al menos uno |
| 3 | 1 escenario en bloque ` ```gherkin ` bien formado (Dado/Cuando/Entonces mínimo) |
| 2 | Gherkin presente pero fuera de bloques de código, o dentro de bloques sin la sintaxis `Dado/Cuando/Entonces` reconocible |
| 1 | Intento de Gherkin incompleto (falta Given, When o Then) sin bloque de código |
| 0 | Sin escenarios Gherkin |

---

#### I – Independencia

| Score | Criterio | Ejemplo |
|:---:|---|---|
| 5 | Completamente independiente; no comparte recursos ni datos con otras historias | "Cambiar color del botón de CTA en landing page" |
| 4 | Puede ordenarse con otras historias en cualquier secuencia; no hay bloqueos reales | Puede ir antes o después de otra historia sin impacto |
| 3 | Dependencias externas existen pero están desacopladas (orden flexible, mockeable) | Requiere servicio de email, pero se puede probar con stub local |
| 2 | Depende de una historia no entregada, pero se puede simular parcialmente | Depende de API inexistente pero mockeable con datos fijos |
| 1 | Depende críticamente de otra historia no entregada; no puede iniciarse sin ella | "Ver dashboard" (depende de login + API de datos + widget X, todos incompletos) |

---

#### N – Negociable

| Score | Criterio | Ejemplo |
|:---:|---|---|
| 5 | Existe como recordatorio para una conversación; apenas texto, mucho contexto compartido | Tarjeta con título "Exportar reporte → conversar sobre formatos" |
| 4 | Documenta criterios de éxito, no soluciones; promueve conversación sobre el cómo | "Como vendedor quiero ver el top 5 de leads para priorizar seguimiento" |
| 3 | Tiene el qué y el por qué, pero deja espacio limitado para negociar el cómo | "Como usuario quiero resetear mi password para recuperar acceso" |
| 2 | Demasiado vaga (sin contexto) o demasiado específica (pre-decide la solución técnica) | "Mejorar el rendimiento" (sin métrica) |
| 1 | Especificación exhaustiva tipo BRD; no hay espacio para discusión | "El campo email debe validar con regex: ^[A-Za-z0-9...]" |

---

#### V – Valiosa

| Score | Criterio | Ejemplo |
|:---:|---|---|
| 5 | Valor claro y cuantitativamente medible con métrica de negocio | "Aumentar conversión de checkout en un 5%" |
| 4 | Valor claro y cualitativamente medible (NPS, encuesta, satisfacción observable) | "Reducir fricción al registrar tarjeta de crédito" |
| 3 | Valor claro para un usuario, pero subjetivo o no medible sin instrumentación adicional | "Mejorar la experiencia de onboarding" |
| 2 | Valor indirecto, difícil de explicar al usuario final | "Mejorar la cobertura de tests al 80%" |
| 1 | Valor solo para el equipo técnico o para la arquitectura (deuda interna sin beneficio de negocio) | "Refactorizar la capa de persistencia" |

---

#### E – Estimable

| Score | Criterio | Ejemplo |
|:---:|---|---|
| 5 | Estimación trivial (< 1 día/persona) y unánime en el equipo | "Cambiar texto de botón de 'Enviar' a 'Continuar'" |
| 4 | Estimación confiable por cualquier miembro del equipo con experiencia similar | "Añadir campo 'teléfono' a formulario de contacto con validación" |
| 3 | Estimación gruesa posible (T-shirt sizes) pero con incertidumbre por volumen o dependencias | "Implementar búsqueda de texto completo" (depende de volumen de datos) |
| 2 | Solo estimable después de un spike o investigación técnica previa | "Integrar con API de MercadoPago" (requiere spike de autenticación OAuth) |
| 1 | Imposible de estimar; gaps masivos de conocimiento técnico o de dominio | "Migrar a microservicios" (sin saber alcance, tecnología, ni número de módulos) |

---

#### S – Small (Tamaño)

Usar como señal primaria el número de escenarios Gherkin. Un Esquema del escenario con `Ejemplos` cuenta como **un** escenario; sus filas son datos. Cada escenario con su propio `Cuando` cuenta como uno. Los pasos se cuentan una vez por escenario, no por fila (ADR-0024):

| Score | Categoría | N° escenarios | Complejidad de pasos | Señal de alerta |
|:---:|---|:---:|---|---|
| 5 | Trivial | 1 | ≤ 3 pasos totales | Ninguna |
| 4 | Muy pequeña | 1–2 | 4–5 pasos | Un solo `Y` |
| 3 | Pequeña (ideal) | 2–3 | 5–7 pasos | 1 escenario alternativo claro |
| 2 | Grande | 4–5 | 8–10 pasos | Múltiples `Y` o tablas pequeñas |
| 1 | Épica / Demasiado grande | ≥ 6 | ≥ 11 pasos | `Y` anidados |

Una tabla de `Ejemplos` con ≥ 4 filas baja S **un nivel como máximo** respecto del que dan los escenarios, y nunca lleva S a 1 por sí sola.

Si la historia no tiene escenarios Gherkin, estimar por complejidad implícita del texto.

---

#### T – Testeable

| Score | Criterio | Ejemplo |
|:---:|---|---|
| 5 | Condiciones en Gherkin directamente automatizables (booleanas, comparaciones exactas, Scenario Outline con datos) | `Ejemplos:` con tabla de valores concretos |
| 4 | Gherkin completo con escenarios alternativos, `Pero` o `Y` en Entonces; cubre happy path + errores | Escenario principal + escenario alternativo/error bien formados |
| 3 | 1 escenario Gherkin claro en bloque de código cubriendo el caso feliz | Dado/Cuando/Entonces con condiciones específicas |
| 2 | Prueba posible pero costosa (manual, entornos especiales, sin Gherkin formal) | "Verificar que el backup se ejecuta a las 3 AM los domingos" |
| 1 | No se puede probar objetivamente; subjetivo o no observable | "El sistema debe sentirse rápido y moderno" |

---

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Template no encontrado | `❌ No se encontró el template requerido en docs/templates/story-template.md. Por favor verifica que el archivo existe antes de continuar.` | Detener la ejecución |
| Historia no encontrada (input fue ID) | `❌ No se encontró la historia STORY-NNN en changes/` | Detener sin generar reporte |
| Archivo de historia no accesible (input fue ruta) | `⚠️ No se pudo leer el archivo: <ruta>` | Notificar y detener |
| Input es solo imagen sin texto de historia | `ℹ️ El skill requiere el texto de la historia para evaluar. Las imágenes adjuntas no pueden procesarse.` | Solicitar texto y detener |
| Frontmatter no actualizable (APPROVED + ruta) | `⚠️ No se pudo actualizar el frontmatter de: <ruta> — verifica permisos y formato` | Emitir advertencia y continuar sin bloquear |

---

## Salida

- Reporte mostrado en conversación con la estructura de `assets/evaluation-output-template.md`
- `<directorio-historia>/finvest-evaluation-report.md` — reporte persistido en disco (si el input fue ID o ruta de archivo)
- Frontmatter de `story.md` actualizado (únicamente si veredicto = `APPROVED` y el input fue ID o ruta de archivo): `status: SPECIFY` / `substatus: DONE`

### Ejemplos de referencia

Los ejemplos ilustran los caminos principales de FINVEST:

- `examples/example-ready.md` — Historia con secciones completas → F_score 5.0, FINVEST Score 4.50 → `APPROVED` (fila 4)
- `examples/example-template-actual.md` — La misma historia con la estructura del template actual (`# 📖 Historia:` + `## Narrativa`, `## ✅ Criterios de aceptación (escenarios Gherkin)`) → F_score 5.0, FINVEST Score 4.50 → `APPROVED` (fila 4)
- `examples/example-refinar.md` — Historia con criterios y un escenario Gherkin, pero con dimensiones débiles → F_score 3.40, FINVEST Score 3.28 → `NEEDS-REFINEMENT` (fila 5)
- `examples/example-rechazar.md` — Dos casos:
  - Caso A: Sin secciones ni Gherkin formal → F_score 1.00 → `NEEDS-REFINEMENT` (fila 1)
  - Caso B: Secciones completas pero dimensiones INVEST críticas → `NEEDS-REFINEMENT` (fila 2: I, E = 1)
