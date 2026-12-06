---
alwaysApply: false
type: story
id: STORY-903
kind: feat
slug: STORY-903-reembolsar-pedido-cancelado
title: "Reembolsar pedido cancelado"
status: SPECIFY
substatus: DONE
parent: EPIC-40-gestion-de-pedidos
created: 2026-10-21
updated: 2026-10-24
related:
  - EPIC-40-gestion-de-pedidos
---
[[EPIC-40-gestion-de-pedidos]]

# 📖 Historia: Reembolsar pedido cancelado

**Como** cliente  
**Quiero** recibir el reembolso de un pedido cancelado  
**Para** recuperar mi dinero

## ✅ Criterios de aceptación

### AC-1 — Escenario principal – Reembolsar pedido cancelado
```gherkin
Dado un pedido en estado "cancelado"
Cuando se procesa su reembolso
Entonces el cliente recibe el importe pagado
```

## 📎 Notas / contexto adicional

- Sin notas.
