---
type: implement-report
id: STORY-216
slug: STORY-216-implement-report
title: "Implement Report: `story-code-review --sequential`"
story: STORY-216
created: 2026-12-06
updated: 2026-12-06
---

# Reporte de Implementación: `story-code-review --sequential` — lanzamiento secuencial de revisores para runtimes con contexto limitado

## Resumen

Ya está hecho. Ahora `story-code-review` acepta `--sequential`: lanza los cuatro revisores uno tras otro, y cada uno arranca cuando el anterior terminó. Sin el flag siguen lanzándose en paralelo, como antes. Los informes, el árbitro y el veredicto son los mismos en los dos modos.

```
/story-code-review STORY-211 --sequential
```

**Por qué fallaba:** llama-server reparte su ventana de 131K entre todas las peticiones que atiende a la vez. La sesión principal más los subagentes simultáneos (en tu log hubo 6 lanzamientos, con Tech-Lead-Reviewer repetido) la agotan, y el servidor corta a todos con `Context size has been exceeded`.

**Cómo funciona el modo secuencial** (nuevo Paso 3c de [SKILL.md](skills/story-code-review/SKILL.md)):
- **Orden fijo:** Tech-Lead → Product-Owner → Integration → Security.
- **Un revisor a la vez:** cada mensaje lanza un solo revisor, y el siguiente espera a que el anterior termine.
- **Sin repeticiones:** cada revisor se lanza una sola vez por ejecución. Esto evita los lanzamientos duplicados de tu log.
- **Sin reintentos:** si un revisor falla o termina sin escribir su informe, se pasa al siguiente. Si no hay hallazgos bloqueantes, la revisión queda `BLOCKED`.
- **Contexto mínimo en la sesión principal:** entre un revisor y otro solo se comprueba que su informe exista, sin leerlo. Los informes se leen todos juntos al consolidar.
- **Progreso:** se muestra `[1/4]` … `[4/4]`, con `✓` o `⚠️ sin informe` en cada revisor.

**Archivos tocados:**
- [SKILL.md](skills/story-code-review/SKILL.md): el flag y el Paso 3c.
- [README.md](skills/story-code-review/README.md): cómo invocarlo.
- [FR-043](docs/requirements/functional/FR-043-revision-de-codigo-multi-agente-gate-del-dod-code.md): el requisito ahora menciona el modo secuencial.
- [evals.json](skills/story-code-review/evals/evals.json): casos nuevos TC-049 (aprobado) y TC-050 (un revisor sin informe acaba en `BLOCKED`).
- Test nuevo [test/story-code-review-sequential.test.js](test/story-code-review-sequential.test.js).
- Entrada en `[Unreleased]` del [CHANGELOG.md](CHANGELOG.md).

**Verificación:** `npm test` pasa (621 de 621) y `npm run verify:repository` también. Los archivos quedan en UTF-8 sin BOM ni CRLF, y actualicé el grafo con `graphify update .`. No ejecuté los evals, según la regla del repo; para probarlos: `npm run test:eval -- story-code-review --only TC-049` y lo mismo con `TC-050`. No hice commit.

**Para probarlo con opencode:** tu copia instalada en `.opencode/` todavía no tiene el cambio. Reinstala con `npx agile-sddf install --target opencode --force` y luego corre `/story-code-review STORY-211 --sequential`.

**Otras cosas que vi:**
- Apareció una carpeta sin versionar, `changes/STORY-216-story-code-review-secuential/`, con una copia de este plan (`plan.md`). No la creé yo y no la toqué.
- FR-043 ya decía antes «tres agentes» e «invocar `security-audit`», cuando hoy son cuatro revisores, uno de ellos de seguridad. No lo corregí.
- `reverse-engineering` también lanza 4 agentes en paralelo, así que con tu LLM local puede fallar igual.
- Si arrancas llama-server con `--parallel 1`, atiende una sola petición a la vez con los 131K completos. Combinado con `--sequential`, la ventana tiene más margen.
