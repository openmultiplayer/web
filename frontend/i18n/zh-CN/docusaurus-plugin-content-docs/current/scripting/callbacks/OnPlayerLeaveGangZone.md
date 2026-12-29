---
title: OnPlayerLeaveGangZone
sidebar_label: OnPlayerLeaveGangZone
description: 当玩家离开帮派区域时触发此回调函数
tags: ["player", "gangzone"]
---

<VersionWarn name='callback' version='omp v1.1.0.2612' />

## 描述

当玩家离开帮派区域时触发此回调函数

| 参数     | 说明                 |
| -------- | -------------------- |
| playerid | 离开帮派区域的玩家ID |
| zoneid   | 玩家离开的帮派区域ID |

## 返回值

此回调不处理返回值。

此回调始终在游戏模式中优先触发

## 示例

```pawn
public OnPlayerLeaveGangZone(playerid, zoneid)
{
    new string[128];
    format(string, sizeof(string), "你正在离开帮派区域 %i", zoneid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerEnterGangZone](OnPlayerEnterGangZone): 当玩家进入帮派区域时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GangZoneCreate](../functions/GangZoneCreate): 创建帮派区域（彩色雷达区域）
- [GangZoneDestroy](../functions/GangZoneDestroy): 销毁帮派区域
