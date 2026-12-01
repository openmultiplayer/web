---
title: PlayerGangZoneStopFlash
sidebar_label: PlayerGangZoneStopFlash
description: 停止玩家帮派区域的闪烁效果
tags: ["player", "gangzone", "playergangzone"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

用于停止玩家帮派区域的闪烁效果

| 参数     | 说明                      |
| -------- | ------------------------- |
| playerid | 该帮派区域所绑定的玩家 ID |
| zoneid   | 要停止闪烁的帮派区域 ID   |

## 返回值

**1:** 操作成功执行（即使区域原本未处于闪烁状态）

**0:** 执行失败（指定帮派区域不存在）

## 示例

```pawn
// 全局变量存储帮派区域ID
new gGangZoneID[MAX_PLAYERS] = {INVALID_GANG_ZONE, ...};

public OnPlayerConnect(playerid)
{
    // 创建玩家帮派区域
    gGangZoneID[playerid] = CreatePlayerGangZone(playerid, 2236.1475, 2424.7266, 2319.1636, 2502.4348);

    // 向玩家显示帮派区域
    PlayerGangZoneShow(playerid, gGangZoneID[playerid]);

    // 启动玩家帮派区域闪烁效果
    PlayerGangZoneFlash(playerid, gGangZoneID[playerid], 0xFF00FFFF);
}

public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    // 检测区域是否存在及是否处于闪烁状态
    if (IsValidPlayerGangZone(playerid, gGangZoneID[playerid]) && IsPlayerGangZoneFlashing(playerid, gGangZoneID[playerid]))
    {
        PlayerGangZoneStopFlash(playerid, gGangZoneID[playerid]);
    }
}
```

## 相关函数

- [CreatePlayerGangZone](CreatePlayerGangZone): 创建玩家帮派区域
- [PlayerGangZoneDestroy](PlayerGangZoneDestroy): 销毁玩家帮派区域
- [PlayerGangZoneShow](PlayerGangZoneShow): 显示玩家帮派区域
- [PlayerGangZoneHide](PlayerGangZoneHide): 隐藏帮派区域
- [PlayerGangZoneFlash](PlayerGangZoneFlash): 启动闪烁效果
- [PlayerGangZoneGetColour](PlayerGangZoneGetColour): 获取玩家帮派区域的颜色
- [PlayerGangZoneGetFlashColour](PlayerGangZoneGetFlashColour): 获取闪烁颜色值
- [PlayerGangZoneGetPos](PlayerGangZoneGetPos): 获取帮派区域的位置（由 minX、minY、maxX、maxY 坐标表示）
- [IsValidPlayerGangZone](IsValidPlayerGangZone): 验证区域有效性
- [IsPlayerInPlayerGangZone](IsPlayerInPlayerGangZone): 检测玩家是否在区域内
- [IsPlayerGangZoneVisible](IsPlayerGangZoneVisible): 检测区域可见性
- [IsPlayerGangZoneFlashing](IsPlayerGangZoneFlashing): 检测区域闪烁状态
- [UsePlayerGangZoneCheck](UsePlayerGangZoneCheck): 启用区域进出回调检测
