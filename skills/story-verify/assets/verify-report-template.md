---
type: verify-report
id: {story_id}
slug: {story_id}-verify-report
title: "Verify Report: {story_title}"
story: {story_id}
verdict: {verdict}
date: {date}
mode: {mode}
dod_version: {dod_version}
created: {date}
updated: {date}
---

# Test Report: {story_title}
<!-- Presupuesto: ≤ 100 líneas sin contar ## Historial de Ejecuciones Anteriores. Una línea por comando con su exit code y un resumen; no pegar salida de comandos; remitir por ID (AC-n, T-NN, TC-NN); detallar solo hallazgos, bloqueos y criterios no cumplidos. -->

## Veredicto

**Veredicto:** `{verdict}` — {verdict_reason}

{verdict_details}

## Summary

| Metric | Value |
|--------|-------|
| Total Tests | {total_tests} |
| Passed | {passed} |
| Failed | {failed} |
| Skipped | {skipped} |
| Coverage | {coverage} |
| Comandos de verificación | {verif_summary} |

## Comandos ejecutados

{executed_commands}

## Comandos de verificación

{verification_commands}

## Findings

{findings_by_severity}

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
{dod_criteria_rows}

**Resumen DoD**: {dod_passed}/{dod_total} criterios ✓

## Recommendations

{recommendations}

## Historial de Ejecuciones Anteriores

{history}
