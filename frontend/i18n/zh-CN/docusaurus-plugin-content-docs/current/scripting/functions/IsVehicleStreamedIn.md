---
title: IsVehicleStreamedIn
sidebar_label: IsVehicleStreamedIn
description: 检测玩家是否加载了指定载具
tags: ["vehicle"]
---

## 描述

检测指定载具是否在玩家的游戏世界中已加载（流加载）。只有玩家附近的载具才会被加载（可见）。

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |
| playerid  | 要检测的玩家 ID |

## 返回值

**true** - 载具已加载至玩家游戏

**false** - 载具未加载或执行失败（玩家/载具不存在）

## 示例代码

```pawn
new streamedVehicleCount; // 已加载载具计数器

// 遍历所有载具ID
for (new i = 1; i < MAX_VEHICLES; i++)
{
    if (IsVehicleStreamedIn(i, playerid))
    {
        streamedVehicleCount++; // 统计已加载载具
    }
}

new string[144];
format(string, sizeof(string), "你当前已加载了 %i 辆载具。", streamedVehicleCount);
SendClientMessage(playerid, -1, string); // 发送统计结果给玩家
```

## 相关函数

- [IsPlayerStreamedIn](IsPlayerStreamedIn): 检查玩家是否已为另一玩家流加载

## 相关回调

- [OnVehicleStreamIn](../callbacks/OnVehicleStreamIn): 当载具被玩家客户端流加载时触发
- [OnVehicleStreamOut](../callbacks/OnVehicleStreamOut): 当载具从玩家客户端流卸载时触发
- [OnPlayerStreamIn](../callbacks/OnPlayerStreamIn): 当玩家被其他客户端流加载时触发
- [OnPlayerStreamOut](../callbacks/OnPlayerStreamOut): 当玩家被其他客户端流卸载时触发
