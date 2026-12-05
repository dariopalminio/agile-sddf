# skill: story-verify

Orquesta la fase VERIFY del pipeline SDD: ejecuta pruebas, evalúa los criterios del Definition of Done para VERIFY, genera `verify-report.md` y actualiza el estado de la historia.

- Con `kind: docs`, vuelve a ejecutar los comandos de `Verificación:` de `tasks.md` en todos los modos y los registra en «Comandos de verificación» de `verify-report.md`. Se suman a las suites `required: true` y al DoD VERIFY: un resultado fallido produce `NEEDS-CHANGES` y devuelve la historia a `IMPLEMENT/TODO`; un comando no ejecutable produce un bloqueo. `--dry-run` solo lista los comandos.

## Posición en el pipeline

```
story-code-review → [CODE-REVIEW/DONE] → story-verify → [APPROVED → VERIFY/DONE | NEEDS-CHANGES → IMPLEMENT/TODO | BLOCKED → VERIFY/BLOCKED]
```

## Precondiciones

La historia debe tener uno de estos estados antes de ejecutar:

| status | substatus | Fuente |
|--------|-----------|--------|
| `CODE-REVIEW` | `DONE` | Camino normal desde `story-code-review` |
| `IMPLEMENT` | `DONE` | Mínimo aceptable (historia sin code review) |
| `VERIFY` | `BLOCKED` | Reintento tras resolver el bloqueo |

Cualquier otro estado genera un error descriptivo sin modificar archivos.

## Modos de ejecución

El skill detecta automáticamente el modo en este orden:

| Modo | Condición de activación | Acción |
|------|------------------------|--------|
| `delegado` | Skill de testing en `.claude/skills/` | Invoca el skill de testing externo |
| `automatico-e2e` | `playwright.config.*`, `cypress.config.*`, `features/*.feature` | Ejecuta suite E2E |
| `automatico-unit` | `pytest.ini`, `jest.config.*`, `vitest.config.*`, `go.mod`, etc. | Ejecuta tests unit/integration |
| `manual` | Sin configuración de tests detectada | Guía al usuario escenario por escenario via `qa-engineer.agent.md` |

## Uso

```bash
/story-verify STORY-050
/story-verify STORY-050 --mode manual
/story-verify STORY-050 --dry-run
/story-verify STORY-050 --verbose
```

## Flags

| Flag | Descripción |
|------|-------------|
| `--mode manual` | Fuerza el modo interactivo aunque existan tests automáticos |
| `--mode auto` | Fuerza ejecución automática; sin tests configurados emite `BLOCKED` |
| `--dry-run` | Simula sin escribir archivos ni ejecutar tests |
| `--verbose` | Muestra salida completa de los comandos de prueba |

## Output generado

| Archivo | Descripción |
|---------|-------------|
| `changes/<STORY-NNN>-<slug>/verify-report.md` | Reporte completo de verificación |
| `story.md` frontmatter | Estado según el `verdict` del reporte (ver Posición en el pipeline) |

## Veredicto

| Veredicto | Condición | Estado de `story.md` |
|---|---|---|
| `APPROVED` | Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos, y sin ejecuciones bloqueadas | `VERIFY/DONE` |
| `NEEDS-CHANGES` | Criterio DoD fallido o defecto CRITICAL o HIGH abierto, incluso si hay bloqueos | `IMPLEMENT/TODO` (lo retoma `/story-implement`, o `/story-implement-tasks` si existe `tasks.md`) y escribe `fix-directives.md` con `based-on: verify-report.md`: una fila `verify-defect` por defecto CRITICAL o HIGH abierto y por criterio DoD fallido, con `round` continuo entre gates (ADR-0022) |
| `BLOCKED` | Ejecución no realizable, sin evidencia de fallo | `VERIFY/BLOCKED` |

El vocabulario y la precedencia siguen `docs/policies/validation-contract-policy.md`.

## Template del reporte

El skill lee el template de `assets/verify-report-template.md` (relativo al skill). Si no existe, usa la estructura mínima integrada descrita en el Paso 6b de `SKILL.md`.

Si el template cambia, el skill lo refleja automáticamente sin modificaciones.

## DoD VERIFY

Los criterios evaluados se leen en runtime del DoD de la etapa verify: `docs/guardrails/dod-story-verify.md`, o el slug que declare `sddf.config.yaml › guardrails.dod.story.verify` (ver `## DoD aplicable` en `SKILL.md`).

Si ese archivo no existe, el skill usa criterios mínimos genéricos:
1. Todos los tests del proyecto pasan
2. Sin defectos CRITICAL o HIGH sin resolver

## Idempotencia

Ejecutable múltiples veces. Si `verify-report.md` ya existe, se sobreescribe preservando el contenido de la sección `## Historial de Ejecuciones Anteriores`.

## Estructura

```
story-verify/
├── SKILL.md                        # Orquestador principal
├── README.md                       # Este archivo
├── assets/
│   └── verify-report-template.md   # Template (fallback local)
├── agents/
│   └── qa-engineer.agent.md        # Agente QA para modo manual y e2e-assessment
├── examples/
│   ├── pytest-project/             # Fixture: proyecto con pytest (AC-1, AC-5)
│   ├── jest-project/               # Fixture: proyecto con jest (AC-6)
│   └── no-tests-project/           # Fixture: proyecto sin tests → modo manual (AC-3)
└── evals/
    └── eval-mode-detection.md      # Benchmarks de detección de modo de ejecución
```
