# Test Plan paso a paso SMOKE-4

El reporte está `BLOCKED` por un único motivo: `OPE-03`, criterio 2 del DoD. Falta ejecutar y registrar manualmente `SMOKE-4`; lo demás aparece cumplido. Ver [epic-validate-report.md:75](</D:/Projects/agile-sddf/changes/EPIC-031-optimizar-desglose-de-epicas/epic-validate-report.md:75>) y [epic-validate-report.md:92](</D:/Projects/agile-sddf/changes/EPIC-031-optimizar-desglose-de-epicas/epic-validate-report.md:92>).

1. Preparar una historia de prueba aislada `kind: docs`.

   - No modificar `STORY-205` ni `STORY-206`: ambas son `kind: feat`, por lo que no prueban la vía completa `kind: docs`.
   - Crear historia objetivo:
    ```text
    - [ ] **STORY-212** — Modelo dominio-capacidad-feature en la documentación del dominio: Como Product Owner que lee la documentación del dominio, quiero que `docs/domains/domain-story-vs-feature.md`, `docs/domains/domain-work-item-hierarchy.md` y `README.md` describan la jerarquía dominio → capacidad → feature → historia del glosario y el agrupamiento de las historias de una épica por feature, para no encontrar la feature definida como «Capacidad del sistema» en un documento y como un comportamiento dentro de una capacidad en el glosario
    ```
   - Reservar el siguiente ID libre, actualmente probablemente `STORY-212`.
   - Crear la historia con:
     - `kind: docs`
     - `parent: EPIC-032` (épica real de este proyecto), para que no altere el universo de `EPIC-031`
     - cambio exclusivamente sobre Markdown dentro de `docs/`
     - comandos de verificación simples y reproducibles.
   - Comprobar el WIP antes de activarla. Actualmente `STORY-208` está en `SPECIFY/IN-PROGRESS`; el límite de historias es 2, por lo que queda una plaza disponible.

2. Ejecutar el planning de la historia.

   ```text
   /story-plan STORY-212
   ```

   Debe producir `design.md`, `tasks.md` y `analyze.md`, sin crear `testcases.md`; cada tarea debe incluir una línea `Verificación:`. El resultado esperado es `analyze.md: verdict: APPROVED` y `story.md: PLAN/DONE`. Esto corresponde a la vía definida en [story-plan/SKILL.md:25](</D:/Projects/agile-sddf/skills/story-plan/SKILL.md:25>).

3. Ejecutar la implementación ligera.

   ```text
   /story-implement-tasks STORY-212
   ```

   Verificar que:

   - no se crean tests;
   - todos los comandos de verificación pasan;
   - `implement-report.md` contiene la tabla “Verificación por tarea”;
   - `tasks.md` queda completo;
   - `story.md` queda en `IMPLEMENT/DONE`.

   La vía ligera está definida en [story-implement-tasks/SKILL.md:138](</D:/Projects/agile-sddf/skills/story-implement-tasks/SKILL.md:138>).

4. Ejecutar la revisión de código.

   ```text
   /story-code-review STORY-212
   ```

   El resultado requerido es `code-review-report.md: verdict: APPROVED` y `story.md: CODE-REVIEW/DONE`. Si devuelve `NEEDS-CHANGES` o `BLOCKED`, corregir la causa y repetir; no registrar el smoke como aprobado mientras la revisión no sea verde.

5. Ejecutar VERIFY.

   ```text
   /story-verify STORY-212
   ```

   Confirmar que:

   - `verify-report.md` tiene `verdict: APPROVED`;
   - la tabla de comandos muestra `N/N` verificaciones correctas;
   - no existe `testcases.md`;
   - no se generaron archivos de test;
   - `story.md` queda en `VERIFY/DONE`.

   `story-verify` vuelve a ejecutar los comandos de `tasks.md` para `kind: docs`, según [story-verify/SKILL.md:442](</D:/Projects/agile-sddf/skills/story-verify/SKILL.md:442>).

6. Registrar formalmente el resultado del smoke.

   Crear en la carpeta de la épica un reporte como:

   ```text
   changes/EPIC-031-optimizar-desglose-de-epicas/report-SMOKE-4-2026-12-05.md
   ```

   Debe incluir:

   - historia de prueba utilizada;
   - comandos ejecutados, en orden;
   - resultado esperado y resultado obtenido de cada etapa;
   - rutas de `analyze.md`, `implement-report.md`, `code-review-report.md` y `verify-report.md`;
   - confirmación de que no se generaron `testcases.md` ni tests;
   - resultado final `PASS`.

7. Volver a ejecutar el gate de la épica en modo manual.

   Antes, si se quiere que el gateway cambie el estado, llevar la épica de `DEVELOP/DONE` a `VALIDATE/IN-PROGRESS`; el reporte actual indica que está fuera de `VALIDATE` y por eso el gateway no la transiciona.

   ```text
   /epic-validate EPIC-031 --mode manual
   ```

   Cuando pregunte por el criterio 2 del DoD, responder:

   ```text
   s
   ```

   No usar `--dry-run`, porque no pide confirmaciones, ni `--mode auto`, porque tampoco pregunta. El modo manual es el que permite registrar la confirmación del mantenedor.

8. Verificar la condición final.

   El nuevo reporte debe mostrar:

   - criterio 2 del DoD: `cumplido`;
   - `OPE-03`: `cumple`;
   - `verdict: APPROVED`;
   - `RESULTADO: ÉXITO`.



