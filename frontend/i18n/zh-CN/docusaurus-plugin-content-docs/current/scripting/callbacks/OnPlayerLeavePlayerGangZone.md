---
title: OnPlayerLeavePlayerGangZone
sidebar_label: OnPlayerLeavePlayerGangZone
description: 当玩家退出玩家帮派区域时触发此回调函数
tags: ["player", "gangzone"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

当玩家退出玩家帮派区域时触发此回调函数

| 参数     | 说明                     |
| -------- | ------------------------ |
| playerid | 退出玩家帮派区域的玩家ID |
| zoneid   | 玩家退出的玩家帮派区域ID |

## 返回值

此回调不处理返回值。

此回调始终在游戏模式中优先触发

## 示例

```pawn
public OnPlayerLeavePlayerGangZone(playerid, zoneid)
{
    new string[128];
    format(string, sizeof(string), "你正在退出玩家帮派区域 %i", zoneid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerEnterPlayerGangZone](OnPlayerEnterPlayerGangZone): 当玩家进入玩家帮派区域时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreatePlayerGangZone](../functions/CreatePlayerGangZone): 创建玩家帮派区域
- [PlayerGangZoneDestroy](../functions/PlayerGangZoneDestroy): 销毁玩家帮派区域
- [UsePlayerGangZoneCheck](../functions/UsePlayerGangZoneCheck): 启用区域进出回调检测
