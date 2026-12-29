---
title: GetPlayerHydraReactorAngle
sidebar_label: GetPlayerHydraReactorAngle
description: 获取玩家驾驶的九头蛇推进器角度
tags: ["player", "vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取玩家所在九头蛇战机（Hydra）推进器角度

## 参数

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要获取的玩家 ID |

## 返回值

玩家驾驶的九头蛇战机的推进器角度。若玩家不存在或未乘坐载具，则返回 `0`。

## 示例代码

```pawn
new reactorAngle = GetPlayerHydraReactorAngle(playerid);
```

## 值得了解

:::note

若角度未发生变化，默认值为 **5000**；完全升起时为 **0**。其他情况下似乎会返回随机值。

:::

## 相关函数

- [GetVehicleHydraReactorAngle](GetVehicleHydraReactorAngle): 直接通过载具 ID 获取九头蛇推进器角度
