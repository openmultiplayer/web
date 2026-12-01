---
title: GangZoneFlashForPlayer
sidebar_label: GangZoneFlashForPlayer
description: 使帮派区域对指定玩家闪烁显示。
tags: ["player", "gangzone"]
---

## 描述

使帮派区域对指定玩家闪烁显示。

| 参数        | 说明                                                        |
| ----------- | ----------------------------------------------------------- |
| playerid    | 目标玩家 ID                                                 |
| zoneid      | 要闪烁的区域 ID                                             |
| flashColour | 闪烁颜色（**RGBA** 格式的整型或十六进制值，支持透明度通道） |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new gGangZoneId;

public OnGameModeInit()
{
    gGangZoneId = GangZoneCreate(1248.011, 2072.804, 1439.348, 2204.319);
    return 1;
}

public OnPlayerSpawn(playerid)
{
    GangZoneFlashForPlayer(playerid, gGangZoneId, 0xFF0000FF);
    return 1;
}
```

## 相关函数

- [GangZoneCreate](GangZoneCreate): 创建帮派区域
- [GangZoneDestroy](GangZoneDestroy): 销毁帮派区域
- [GangZoneShowForPlayer](GangZoneShowForPlayer): 为玩家显示帮派区域
- [GangZoneShowForAll](GangZoneShowForAll): 为所有玩家显示帮派区域
- [GangZoneHideForPlayer](GangZoneHideForPlayer): 为玩家隐藏帮派区域
- [GangZoneHideForAll](GangZoneHideForAll): 为所有玩家隐藏帮派区域
- [GangZoneFlashForAll](GangZoneFlashForAll): 使帮派区域对所有玩家闪烁
- [GangZoneStopFlashForPlayer](GangZoneStopFlashForPlayer): 停止帮派区域对玩家闪烁
- [GangZoneStopFlashForAll](GangZoneStopFlashForAll): 停止帮派区域对所有玩家闪烁
