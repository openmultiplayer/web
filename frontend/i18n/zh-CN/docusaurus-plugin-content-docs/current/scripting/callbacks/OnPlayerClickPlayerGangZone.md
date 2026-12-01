---
title: OnPlayerClickPlayerGangZone
sidebar_label: OnPlayerClickPlayerGangZone
description: 当玩家在暂停菜单地图上右键点击玩家帮派区域时触发此回调
tags: ["player", "gangzone"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

当玩家在暂停菜单地图上右键点击玩家帮派区域时触发此回调。

| 参数     | 说明                   |
| -------- | ---------------------- |
| playerid | 触发点击操作的玩家ID   |
| zoneid   | 被点击的玩家帮派区域ID |

## 返回值

此回调不处理返回值。

此回调在游戏模式中总是优先触发。

## 示例

```pawn
public OnPlayerClickPlayerGangZone(playerid, zoneid)
{
    new string[128];
    format(string, sizeof(string), "你点击了玩家帮派区域 %i", zoneid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreatePlayerGangZone](../functions/CreatePlayerGangZone)：创建玩家帮派区域
- [PlayerGangZoneDestroy](../functions/PlayerGangZoneDestroy)：销毁玩家帮派区域
