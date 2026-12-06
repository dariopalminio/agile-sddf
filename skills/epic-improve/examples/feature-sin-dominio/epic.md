---
type: epic
id: EPIC-93
slug: EPIC-93-gestion-de-pedidos
title: "Gestión de pedidos"
status: DEFINE
substatus: IN-PROGRESS
parent: null
created: 2026-10-20
updated: 2026-10-20
related: []
---

# Épica: Gestión de pedidos

## Objetivo
Permitir al cliente cancelar un pedido aún no enviado sin contactar con soporte.

## Alcance
Cancelación de un pedido no enviado desde la cuenta del cliente.

## Features/Historias
### Cancelar pedido:
- Cancelar pedido no enviado: el cliente anula un pedido que aún no salió del almacén

## Criterios de salida
- [ ] **CS-1** — Un pedido no enviado queda cancelado tras la petición del cliente

## Smoke tests
### SMOKE-1 — Cancelación de un pedido no enviado
```gherkin
Escenario: Cancelación de un pedido no enviado
  Dado un pedido en estado "pagado"
  Cuando el cliente lo cancela
  Entonces el pedido queda en estado "cancelado"
```

## Notas
