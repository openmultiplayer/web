---
title: IsValidPlayerGangZone
sidebar_label: IsValidPlayerGangZone
description: 检测玩家帮派区域有效性
tags: ["player", "gangzone", "playergangzone"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测指定玩家的帮派区域是否有效。

| 参数名   | 说明                    |
| -------- | ----------------------- |
| playerid | 绑定的玩家 ID           |
| zoneid   | 要检测的玩家帮派区域 ID |

## 返回值

**true** - 帮派区域有效

**false** - 帮派区域无效

## 示例代码

```pawn
// 用于存储帮派区域ID的变量
new gGangZoneID[MAX_PLAYERS] = {INVALID_GANG_ZONE, ...};

public OnPlayerConnect(playerid)
{
    // 创建玩家帮派区域
    gGangZoneID[playerid] = CreatePlayerGangZone(playerid, 2236.1475, 2424.7266, 2319.1636, 2502.4348);
}

public OnPlayerSpawn(playerid)
{
    // 检测帮派区域有效性
    if (IsValidPlayerGangZone(playerid, gGangZoneID[playerid]))
    {
        PlayerGangZoneDestroy(playerid, gGangZoneID[playerid]);
        gGangZoneID[playerid] = INVALID_GANG_ZONE;
    }
}
```

## 相关函数

- [CreatePlayerGangZone](CreatePlayerGangZone): 创建玩家帮派区域
- [PlayerGangZoneDestroy](PlayerGangZoneDestroy): 销毁玩家帮派区域
- [PlayerGangZoneShow](PlayerGangZoneShow): 显示玩家帮派区域
- [PlayerGangZoneHide](PlayerGangZoneHide): 隐藏帮派区域
- [PlayerGangZoneFlash](PlayerGangZoneFlash): 启动闪烁效果
- [PlayerGangZoneStopFlash](PlayerGangZoneStopFlash): 停止闪烁
- [PlayerGangZoneGetFlashColour](PlayerGangZoneGetFlashColour): 获取闪烁颜色值
- [PlayerGangZoneGetColour](PlayerGangZoneGetColour): 获取玩家帮派区域的颜色
- [PlayerGangZoneGetPos](PlayerGangZoneGetPos): 获取帮派区域的位置（由 minX、minY、maxX、maxY 坐标表示）
- [IsPlayerInPlayerGangZone](IsPlayerInPlayerGangZone): 检测玩家是否在区域内
- [IsPlayerGangZoneVisible](IsPlayerGangZoneVisible): 检测区域可见性
- [IsPlayerGangZoneFlashing](IsPlayerGangZoneFlashing): 检测区域闪烁状态
- [UsePlayerGangZoneCheck](UsePlayerGangZoneCheck): 启用区域进出回调检测
