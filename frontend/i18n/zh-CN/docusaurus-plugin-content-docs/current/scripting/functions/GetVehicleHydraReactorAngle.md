---
title: GetVehicleHydraReactorAngle
sidebar_label: GetVehicleHydraReactorAngle
description: 获取九头蛇战机推进器角度
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取九头蛇战机的推进器角度

## 参数说明

| 参数      | 说明              |
| --------- | ----------------- |
| vehicleid | 目标九头蛇战机 ID |

## 返回值

九头蛇战机的推进器角度。若载具不存在，则返回 `0`。

## 示例

```pawn
new reactorAngle = GetVehicleHydraReactorAngle(vehicleid);
```

## 值得了解

:::note

如果角度没有变化，默认值为 **5000**；完全抬起时为 **0**。其他情况下似乎会返回随机值。

:::

## 相关函数

- [GetPlayerHydraReactorAngle](GetPlayerHydraReactorAngle): 获取玩家九头蛇战机推进器角度
