---
type: epic
id: EPIC-92
slug: EPIC-92-gestion-de-pedidos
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
Permitir al cliente consultar el estado de sus pedidos sin contactar con soporte.

## Alcance
Consulta del estado de un pedido desde la cuenta del cliente.

## Features/Historias
### Compras-Gestionar pedidos-Cancelar pedido:
### Compras-Gestionar pedidos-Consultar pedido:
- Consultar estado del pedido: el cliente ve el estado actual de su pedido

## Criterios de salida
- [ ] **CS-1** — El cliente ve el estado actual de cada uno de sus pedidos

## Smoke tests
### SMOKE-1 — Consulta del estado del pedido
```gherkin
Escenario: Consulta del estado del pedido
  Dado un pedido en estado "enviado"
  Cuando el cliente consulta el pedido
  Entonces ve el estado "enviado"
```

## Notas
