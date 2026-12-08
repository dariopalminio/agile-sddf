---
alwaysApply: false
type: story
id: STORY-901
kind: feat
slug: STORY-901-cancelar-pedido
title: "Cancelar pedido"
status: SPECIFY
substatus: DONE
parent: EPIC-40-gestion-de-pedidos
created: 2026-10-21
updated: 2026-10-24
related:
  - EPIC-40-gestion-de-pedidos
---
[[EPIC-40-gestion-de-pedidos]]

# 📖 Historia: Cancelar pedido

**Como** cliente  
**Quiero** cancelar un pedido aún no enviado  
**Para** no pagar algo que ya no necesito

## ✅ Criterios de aceptación

### AC-1 — Escenario principal – Cancelar pedido
```gherkin
Dado un pedido en estado "pagado"
Cuando el cliente lo cancela
Entonces el pedido queda en estado "cancelado"
```

## 📎 Notas / contexto adicional

- Cubre SMOKE-1 de la épica.
- Cubre el criterio de salida: Un pedido no enviado queda cancelado y consultable con estado "cancelado".
