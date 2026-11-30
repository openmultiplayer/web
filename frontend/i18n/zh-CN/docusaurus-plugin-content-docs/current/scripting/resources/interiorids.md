---
title: 室内场景列表
sidebar_label: 室内场景
description: SA-MP 中大部分可用的室内场景及其 ID。
tags: ["interior"]
---

import { InteriorBrowser } from "@site/src/components/IdBrowser";

## 如何获取室内 ID

在室内输入指令：

```pawn
/interior
```

系统将显示当前室内宇宙 ID。使用[SetPlayerPos](../functions/SetPlayerPos)前，请先设置[SetPlayerInterior](../functions/SetPlayerInterior)和[LinkVehicleToInterior](../functions/LinkVehicleToInterior)。

## 室内场景

点击室内 ID 即可复制；点击图片下方的代码可复制该地点现成的 `SetPlayerInterior` 和 `SetPlayerPos`。

<InteriorBrowser />
