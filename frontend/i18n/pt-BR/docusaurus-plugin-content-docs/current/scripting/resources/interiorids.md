---
title: Interior IDs
sidebar_label: Interior IDs
description: "Esta página contém a maioria dos interiores disponíveis em SAMP."
tags: ["interior"]
---

import { InteriorBrowser } from "@site/src/components/IdBrowser";

## Como obter o ID do Interior

Se você estiver dentro de um tipo de interior

```pawn
/interior
```
e você verá o ID do universo interior. Agora você pode usar com segurança [SetPlayerInterior](../functions/SetPlayerInterior) e [LinkVehicleToInterior](../functions/LinkVehicleToInterior) antes de usar [SetPlayerPos](../functions/SetPlayerPos).

## Lista de Interiores

Clique no ID de um interior para copiá-lo, ou no código abaixo da imagem para copiar um `SetPlayerInterior` e `SetPlayerPos` prontos para aquele local.

<InteriorBrowser />
