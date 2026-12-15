---
alwaysApply: false
type: testcases
id: STORY-099
slug: STORY-099-exportar-datos-csv-testcases
title: "Test Cases: Exportar datos en CSV"
story: STORY-099
created: 2026-05-07
updated: 2026-05-07
---

# Casos de Prueba: Exportar datos en CSV

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| E2E-001 | End-to-End | Descarga con datos | Usuario autenticado con registros | Hace clic en "Exportar CSV" | Se descarga `datos_YYYY-MM-DD.csv` con todos sus registros, RFC 4180 | AC-1 |
| E2E-002 | End-to-End | Sin datos | Usuario autenticado sin registros | Hace clic en "Exportar CSV" | Muestra "No tienes datos para exportar" y no genera archivo | AC-2 |
| E2E-003 | End-to-End | Error del servidor | El servicio falla al generar el CSV | Hace clic en "Exportar CSV" | Muestra mensaje de error amigable y la interfaz queda usable | AC-3 |

## Notas de cobertura

- Cada escenario Gherkin de story.md tiene un caso 1-a-1 (AC-1, AC-2, AC-3).
- La verificación de rendimiento (10.000 registros < 3 s) se cubre en el criterio no funcional, fuera de esta tabla.
