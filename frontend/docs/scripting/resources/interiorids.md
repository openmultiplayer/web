---
title: Interior IDs
sidebar_label: Interior IDs
description: This page has most of the available interiors in SAMP.
tags: ["interior"]
---

import { InteriorBrowser } from "@site/src/components/IdBrowser";

## How to get the Interior ID

If you are inside an interior type

```pawn
/interior
```

and you'll see the ID of the interior universe. Now you can safely use [SetPlayerInterior](../functions/SetPlayerInterior) and [LinkVehicleToInterior](../functions/LinkVehicleToInterior) before using [SetPlayerPos](../functions/SetPlayerPos).

## Interiors

Click an interior ID to copy it, or the code under a picture to copy a ready `SetPlayerInterior` and `SetPlayerPos` for that spot.

<InteriorBrowser />
