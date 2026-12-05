---
type: story
kind: docs
slug: STORY-903-fixture-kind-docs
title: "Fixture con kind docs"
status: SPECIFY
---

# 📖 Historia: Fixture con kind docs

**Como** mantenedor del fixture
**Quiero** un archivo con frontmatter parcial que ya declara `kind: docs` (faltan alwaysApply, id, substatus, parent, created y updated)
**Para** verificar que header-aggregation conserva el `kind` existente al completar el frontmatter y nunca lo reemplaza por `feat`
