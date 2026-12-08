---
type: epic
id: EPIC-40
slug: EPIC-40-gestion-de-pedidos
title: "Gestión de pedidos"
status: PLAN
substatus: IN-PROGRESS
parent: null
created: 2026-10-20
updated: 2026-10-25
related: []
---

# Épica: Gestión de pedidos

## Objetivo
Que el cliente gestione sus pedidos desde su cuenta sin contactar con soporte.

## Alcance
Cancelación de pedidos no enviados, reembolso de los cancelados y consulta del estado de cada pedido.

## Features/Historias
### Compras-Gestionar pedidos-Cancelar pedido:
- [ ] **STORY-901** — Cancelar pedido: Como cliente, quiero cancelar un pedido aún no enviado, para no pagar algo que ya no necesito
### Compras-Gestionar pedidos-Consultar pedido:
- [ ] **STORY-902** — Consultar pedido: Como cliente, quiero ver el estado de mi pedido, para saber cuándo llegará

## Criterios de salida
- [ ] **CS-1** — Un pedido no enviado queda cancelado y consultable con estado "cancelado"

## Smoke tests
### SMOKE-1 — Cancelar y consultar un pedido
```gherkin
Escenario: Cancelar y consultar un pedido
  Dado un pedido en estado "pagado"
  Cuando el cliente lo cancela y lo consulta
  Entonces ve el estado "cancelado"
```

## Notas
