---
alwaysApply: false
type: story
id: STORY-902
kind: feat
slug: STORY-902-consultar-pedido
title: "Consultar pedido"
status: SPECIFY
substatus: DONE
parent: EPIC-40-gestion-de-pedidos
created: 2026-10-21
updated: 2026-10-24
related:
  - EPIC-40-gestion-de-pedidos
---
[[EPIC-40-gestion-de-pedidos]]

# 📖 Historia: Consultar pedido

**Como** cliente  
**Quiero** ver el estado de mi pedido  
**Para** saber cuándo llegará

## ✅ Criterios de aceptación

### AC-1 — Escenario principal – Consultar pedido
```gherkin
Dado un pedido en estado "enviado"
Cuando el cliente lo consulta
Entonces ve el estado "enviado"
```

## 📎 Notas / contexto adicional

- Sin notas.
