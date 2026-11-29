---
name: story-creation
description: "Crea historias de usuario siguiendo el template story-gherkin (Como/Quiero/Para + Gherkin). Aplica los principios 3 C's, INVEST y el formato Mike Cohn. Output diseñado para superar la evaluación FINVEST."
triggers:
  - "story-creation"
  - "crear historia"
  - "redactar historia de usuario"
  - "nueva historia"
  - "convertir requisito en historia"
  - "historia de usuario"
  - "como quiero para"
---

# Skill: `/story-creation`

## Objetivo

Crea una historia de usuario completa a partir de una necesidad o feature descrito en lenguaje natural. El output sigue **estrictamente** el template `assets/story-template.md` definido en el proyecto.

**Qué hace este skill:**
- Convierte texto libre, archivos existentes o términos de búsqueda en una historia de usuario bien formada
- Aplica los criterios de calidad de Mike Cohn (Como/Quiero/Para) y el marco 3 C's
- Genera escenarios Gherkin (Dado/Cuando/Entonces) con al menos 1 happy path y 1 escenario alternativo
- Verifica el cumplimiento de INVEST antes de guardar
- Asigna automáticamente el siguiente ID `STORY-NNN` disponible y guarda en la ruta canónica

**Qué NO hace este skill:**
- Evaluar la calidad de la historia (eso corresponde a `/story-evaluation`)
- Dividir historias grandes en historias más pequeñas (eso corresponde a `/story-split`)
- Generar design, tasks ni artefactos de planning

---

## Entrada

El skill acepta tres tipos de input:

- **Tipo A — Texto libre**: descripción de una necesidad o feature en lenguaje natural
- **Tipo B — Ruta de archivo**: ruta relativa o absoluta a un archivo `.md` existente con contenido de historia incompleto
- **Tipo C — Término de búsqueda**: palabra o frase corta para localizar una historia existente en `changes/`

Fuente estructural del output: `assets/story-template.md` (leído en tiempo de ejecución)

---

## Parámetros

- `{texto}` — descripción de la historia en lenguaje natural, ruta de archivo, o término de búsqueda (obligatorio)

---

## Precondiciones

- El archivo `assets/story-template.md` existe
- La raíz de artefactos debe resolverse mediante el contrato local antes de continuar.

---

## Dependencias

- Archivos: [`assets/story-template.md`]

---

## Modos de ejecución

- **Manual**: `/story-creation {texto de descripción}` — interactivo, muestra progreso en tiempo real
- **Automático**: invocado por orquestador de nivel superior — reporta resultado sin interacción

---

## Restricciones / Reglas

- La estructura del output la dicta el template en tiempo de ejecución — nunca se hardcodea la estructura de secciones en el skill
- El template es de solo lectura — nunca se escribe, modifica ni usa como ruta de salida
- Las secciones del template marcadas `*(si aplica)*` se omiten por completo (título incluido) cuando la necesidad no aporta contenido para ellas; nunca se dejan con placeholders
- Toda historia debe tener mínimo 1 escenario principal (happy path) y 1 escenario alternativo o de error en formato Gherkin
- Si alguna dimensión INVEST falla, se ajusta la historia antes de guardar; si `S` (Small) es demasiado grande, se sugiere `/story-split`
- El rol en `Como` debe ser específico y contextualizado — nunca "usuario" genérico ni "el sistema"
- El `Quiero` describe la acción del usuario, no la solución técnica
- El `Para` expresa beneficio real y medible, no restatement del `Quiero`
- Los pasos Gherkin (`Entonces`) deben ser verificables objetivamente — sin resultados subjetivos
- NO modifique ningún archivo existente en el código fuente (estamos en etapa de especificación, no de implementación)
- NO genere código; este skill solo produce archivos de especificaciones `.md`.
- NO incluya detalles de implementación (consultas específicas, estructuras JSON, firmas de métodos, anotaciones, inventarios de la capa de componentes, lógica paso a paso); estos detalles pertenecen a la etapa de planeación del diseño.
- **Encoding**: All generated `.md` files MUST be saved as **UTF-8 without BOM**. 
  Do not use Latin-1, CP-1252, or any other encoding. 
  If you see characters like `Ã³` or `ðŸ“–`, that indicates an encoding error — fix it.

---

## Flujo de ejecución

### Paso 0 — Resolver contexto local

<!-- SDDF-FIXED-LAYOUT: v1 -->

Resuelve `REPO_ROOT` (raíz del repositorio) y usa rutas fijas relativas a él:
work items en `changes/` (archivo en `changes/archive/`), especificación viva en `specs/`, templates en `docs/templates/` y DoD en `docs/guardrails/`.
El layout no es configurable (ADR-0023).

El diagnóstico de entorno se solicita explícitamente con `/skill-preflight`; este workflow no lo invoca en su hot path.


### Paso 1 — Leer template canónico

Leer el archivo `docs/templates/story-template.md` (fuente de verdad del proyecto, puede contener personalizaciones). Si no existe, usar el seed `assets/story-template.md` y emitir:
> ⚠️ Usando template seed del skill. Ejecuta `sddf-init` para centralizarlo en `docs/templates/`.

El template es la **única fuente de información estructural** para generar el output. Define qué secciones existen, en qué orden y con qué propósito. Nunca hardcodear los nombres o la estructura de las secciones — siempre derivarlos del template en tiempo de ejecución. Si el template cambia, el output generado se actualizará automáticamente.

Identificar antes de continuar:
- Todas las secciones y su jerarquía (encabezados `#`, `##`, `###`)
- Todos los placeholders en formato `{nombre_placeholder}`
- Comentarios `<!-- instrucción: ... -->` que indican cómo completar cada sección

Si el archivo **no existe**, detener y notificar (ver sección Manejo de errores).

---

### Paso 2 — Resolver el input

Detectar el tipo de input proporcionado:

#### Tipo A — Texto libre
**Señal:** El input es una descripción en prosa o una historia incompleta.
**Acción:** Continuar directamente al Paso 3.

#### Tipo B — Ruta de archivo
**Señal:** El input parece una ruta (contiene `/` o `\`, o termina en `.md`).
**Acción:** Leer el archivo en esa ruta y usar su contenido como base para crear o mejorar la historia. Continuar al Paso 3 con ese contenido.

#### Tipo C — Término de búsqueda
**Señal:** El input es una palabra o frase corta que no parece texto de historia ni ruta explícita.
**Acción:**
1. Buscar en `changes/STORY-*/` directorios cuyo nombre contenga el término (sin distinguir mayúsculas)
2. Si hay exactamente 1 coincidencia → leerlo y usarlo como base. Continuar al Paso 3.
3. Si hay más de 1 coincidencia → mostrar la lista y pedir al usuario que elija antes de continuar.
4. Si no hay coincidencias → tratar el input como Tipo A (texto libre).

---

### Paso 3 — Recopilar contexto

Si el usuario no proporcionó suficiente información, preguntar:
- **¿Quién?** Persona o rol específico que se beneficia (no "usuario" genérico)
- **¿Qué?** Acción concreta que el usuario quiere realizar
- **¿Para qué?** Beneficio real, no restatement de la acción
- **¿Contexto?** Sistema, producto, restricciones relevantes

Si el input es suficiente, inferir los valores razonablemente sin preguntar.

#### Identificar los archivos de cambio

Los **archivos de cambio** de la necesidad son las **rutas literales de archivo** (con extensión, relativas a `REPO_ROOT`) que la necesidad cita como archivos a crear, modificar o borrar (ADR-0024). Se registran en el orden en que la necesidad las cita.

- Una ruta cuenta aunque el archivo todavía no exista (archivo a crear): el límite de `docs` es por ruta, no por existencia.
- Un directorio (`docs/guides/`), un glob (`docs/**/*.md`), un archivo nombrado sin su ruta («la guía de ramas») o un skill nombrado por su comando (`/story-split`) **no identifican un archivo**: no se infieren rutas a partir de ellos.
- Los artefactos de la propia historia (`changes/STORY-NNN-<slug>/`) no son archivos de cambio.

Si la necesidad no cita ninguna ruta literal de archivo, la historia no tiene archivos de cambio identificados: no se pregunta la lista. Los archivos de cambio deciden la propuesta de `kind` y la línea `Archivos de cambio` del Paso 7.

---

### Paso 4 — Redactar `Como/Quiero/Para`

Aplicar los criterios de calidad de Mike Cohn y el marco 3 C's:

**Como** — Rol específico y contextualizado:
- ✅ "cliente registrado que olvidó su contraseña"
- ✅ "vendedor con pipeline activo"
- ❌ "usuario" (demasiado genérico)
- ❌ "el sistema" (no es un usuario)

**Quiero** — Acción orientada al usuario, no a la implementación:
- ✅ "recibir un enlace de recuperación a mi email"
- ✅ "filtrar mi lista de pedidos por estado"
- ❌ "que se implemente OAuth 2.0" (solución técnica)
- ❌ "login" (demasiado vago)

**Para** — Beneficio real y medible, no restatement:
- ✅ "acceder a mi cuenta sin contactar a soporte"
- ✅ "priorizar el seguimiento de mis leads más calientes"
- ❌ "poder entrar" (restatement de Quiero)
- ❌ "tener una mejor experiencia" (no medible)

---

### Paso 5 — Definir escenarios Gherkin

Reglas obligatorias:
1. **Mínimo 1 escenario principal** (happy path) en bloque ` ```gherkin `
2. **Mínimo 1 escenario alternativo o de error** en bloque ` ```gherkin `
3. Cada paso debe ser **específico y verificable** — incluir valores concretos cuando sea posible
4. Usar `Y` para precondiciones adicionales en `Dado`
5. Usar `Y` en `Entonces` para resultados múltiples del mismo escenario
6. Usar `Pero` para excepciones dentro de un escenario alternativo
7. Agregar **Scenario Outline** si hay variaciones por tipo de usuario, rol o datos de entrada

**Calidad de pasos Gherkin:**
- `Dado que el usuario "ana@ejemplo.com" tiene cuenta activa` ✅ (específico)
- `Dado que tengo usuario` ❌ (vago)
- `Entonces ve el mensaje "Contraseña actualizada correctamente"` ✅ (verificable)
- `Entonces funciona bien` ❌ (no testeable)

---

### Paso 6 — Verificar INVEST

Antes de guardar, hacer una revisión interna:

| Dimensión | Pregunta clave | Señal de alerta |
|---|---|---|
| **I** Independiente | ¿Se puede desarrollar sin esperar otra historia? | Menciona "depende de X primero" |
| **N** Negociable | ¿Documenta el qué/para qué sin prescribir el cómo técnico? | Incluye detalles de implementación |
| **V** Valiosa | ¿El `Para` expresa valor real para el usuario o el negocio? | `Para` es vago o solo técnico |
| **E** Estimable | ¿Un equipo puede estimar el esfuerzo con estos criterios? | Alcance indefinido o dependencias ocultas |
| **S** Small | ¿Hay ≤3 escenarios Gherkin y ≤7 pasos totales? | Muchos `Y` anidados o múltiples flujos principales |
| **T** Testeable | ¿Los `Entonces` son verificables objetivamente? | Resultados subjetivos o no observables |

Si alguna dimensión falla, ajustar la historia antes de continuar. Si `S` es demasiado grande, sugerir `/story-split`.

---

### Paso 7 — Guardar y entregar

#### Derivar el siguiente ID (STORY-NNN)

> **IMPORTANTE:** La herramienta Glob solo encuentra **archivos**, nunca directorios. El patrón
> `changes/STORY-*` (apuntando a directorios) retorna siempre vacío. Usar obligatoriamente
> el patrón de archivo anidado descrito a continuación.

1. Usar Glob con dos patrones para localizar los `story.md` existentes y archivados:
   - `changes/STORY-*/story.md` → NNN del directorio padre `STORY-NNN-<slug>`
   - `changes/archive/*-STORY-*/story.md` → NNN del directorio `<YYYY-MM-DD>-STORY-NNN-<slug>` (historias archivadas, ADR-0023)
   Ejemplo: de `changes/STORY-073-skill-security-audit-condicional/story.md` → `73`.
   Si Glob retorna vacío, usar como fallback:
   - Bash: `ls changes/ changes/archive/ | grep -E "STORY-[0-9]+"`
   - PowerShell: `Get-ChildItem changes, changes/archive -Directory | Where-Object { $_.Name -match "STORY-" }`
   Nunca asumir que "sin resultados de Glob" significa "no hay historias previas".
2. Extraer los números de todos los prefijos `STORY-NNN` encontrados en la unión de ambos directorios
3. Tomar el número más alto y sumarle 1. Solo comenzar en `STORY-001` si ambos mecanismos (Glob + fallback) confirman que no existe ningún directorio `STORY-*` en `changes/` ni en `changes/archive/`
   Si `changes/` no existe, crearlo junto con `STORY-{NNN}-{slug}/` al guardar; no se crea ningún otro directorio de work items
4. Formatear con ceros a la izquierda hasta 3 dígitos: `STORY-001`, `STORY-053`, etc.

#### Reglas de nomenclatura

- **Directorio:** `STORY-{NNN}-{slug}/`
- **Archivo:** `story.md` dentro de ese directorio
- El `{slug}` se deriva del `Quiero` de la historia: minúsculas, palabras separadas por guiones, máximo 5 palabras significativas, sin acentos ni caracteres especiales
- Ruta final: `changes/STORY-{NNN}-{slug}/story.md`

Si el directorio `STORY-{NNN}-{slug}/` ya existe, incrementar NNN hasta encontrar uno disponible.

#### Completar frontmatter

En el archivo `story.md`, completar los campos del frontmatter con los valores resueltos:
- `id: STORY-{NNN}`
- `kind: <tipo elegido>` — tipo de historia; determina el prefijo de rama. Se decide con la propuesta y la pregunta del tipo de abajo
- `slug: STORY-{NNN}-{slug}`
- `status: SPECIFY` — estado inicial de toda historia creada directamente

##### Propuesta de `kind`

La propuesta la decide la primera fila que coincide, a partir de los archivos de cambio identificados en el Paso 3:

| # | Condición | Propuesta | Motivo que se muestra |
|---|---|---|---|
| 1 | No hay archivos de cambio identificados | `feat`, salvo que la necesidad declare una corrección (`fix`), una tarea técnica (`chore`) o una urgencia en producción (`hotfix`), como hoy; no propone `docs` | — |
| 2 | Algún archivo de cambio no termina en `.md`, o su ruta empieza por `skills/`, `docs/templates/`, `docs/guardrails/` o `docs/policies/` | la misma de la fila 1 | `docs no se propone: <archivo> sale del límite de docs (ADR-0024)`, con el primer archivo fuera del límite |
| 3 | Todos los archivos de cambio caen dentro del límite de `docs` | `docs` | `todos los archivos de cambio caen dentro del límite de docs (ADR-0024)` |

**Límite de `docs` (ADR-0024):** una historia `docs` solo crea, modifica o borra archivos `*.md` fuera de `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/`. Sigue una vía ligera, sin `testcases.md` ni TDD, que se activa solo con `kind: docs`. `docs` se ofrece siempre entre las opciones: la tabla solo decide la propuesta, y el usuario puede elegir cualquier valor.

##### Pregunta del tipo

- **Modo manual:** antes de guardar, preguntar con esta línea fija, seguida del motivo de la tabla si lo hay. Una respuesta vacía acepta la propuesta.

  ```
  ¿Tipo de la historia? feat | fix | chore | hotfix | docs (propuesto: <kind>)
  ```

- **Modo automático:** no preguntar; usar la propuesta.

#### Completar las líneas opcionales de las notas adicionales

- **`Archivos de cambio`:** si el Paso 3 identificó al menos un archivo de cambio, escribir en la sección de notas adicionales la línea `- **Archivos de cambio:** ` seguida de las rutas, cada una entre backticks, separadas por `, ` y en el orden en que la necesidad las cita. Se escribe cualquiera que sea el tipo elegido. Sin archivos identificados, omitir la línea.
- **`Tamaño (ADR-0024)`:** nunca escribirla; su escritor es la autoría manual.
- Las demás líneas de ejemplo de la sección se omiten cuando no tienen contenido, como las secciones `*(si aplica)*`.

#### Mostrar resumen

Después de guardar, mostrar en la conversación:

```
**Archivo generado:** `changes/STORY-{NNN}-{slug}/story.md`

[Historia completa en formato story-template.md]

---
**Tipo de la historia:** <kind> — opciones: feat | fix | chore | hotfix | docs
[Motivo de la propuesta de kind, si la tabla lo define]

**Nota FINVEST:** Esta historia está lista para evaluarse con `/story-evaluation`.
```

Si la historia fue simplificada para cumplir INVEST, explicar brevemente qué se dejó fuera de scope y por qué.

---

### Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Entorno inválido (preflight) | `✗ Entorno inválido` | Detener inmediatamente |
| Template no encontrado | `❌ No se encontró el template requerido en assets/story-template.md` | Detener. Pedir al usuario que verifique que el archivo existe |
| Más de 1 coincidencia en búsqueda (Tipo C) | Mostrar lista de coincidencias | Pedir al usuario que elija antes de continuar |
| Historia demasiado grande (falla `S` de INVEST) | Informar qué la hace grande | Sugerir `/story-split` antes de guardar |

---

## Salida

- `changes/STORY-{NNN}-{slug}/story.md` — historia de usuario generada
- Estado del workitem: `SPECIFY` (estado inicial; pendiente de evaluación con `/story-evaluation`)

### Ejemplo de output

```markdown
# 📖 Historia: Recuperar la contraseña por email

## Narrativa
**Como** cliente registrado que olvidó su contraseña
**Quiero** recibir un enlace de recuperación a mi email
**Para** poder acceder a mi cuenta sin contactar a soporte

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Recuperación exitosa
```gherkin
Dado que soy un usuario registrado con email "juan@example.com"
Cuando solicito recuperar mi contraseña
Entonces recibo un email con un enlace único de recuperación
  Y el enlace expira en exactamente 1 hora
```

### AC-2 - Escenario alternativo / error – Email no registrado
```gherkin
Dado que solicito recuperación con email "invalido@example.com"
Cuando el sistema verifica el email
Entonces veo el mensaje "No encontramos una cuenta con ese email"
  Pero no se envía ningún email
```

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Seguridad:** el enlace solo puede usarse una vez; se invalida tras el primer uso o al expirar
- **CNF-2 — UX:** la confirmación de envío se muestra inmediatamente tras la solicitud

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Supuesto:** la recuperación es solo por email; SMS queda fuera de esta historia.
```

El ejemplo no incluye `## Contexto y valor` ni `## Reglas`: la necesidad no aportaba contenido para esas secciones `*(si aplica)*`, así que se omiten por completo.

### Referencias

- **Template canónico:** `assets/story-template.md`
- **Evaluación de calidad:** `/story-evaluation`
- **División de historias grandes:** `/story-split`
- Mike Cohn, *User Stories Applied* (2004)
- INVEST criteria — Bill Wake (2003)
