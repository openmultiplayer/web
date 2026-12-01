---
title: PlayerGangZoneHide
sidebar_label: PlayerGangZoneHide
description: 隐藏玩家帮派区域
tags: ["player", "gangzone", "playergangzone"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

隐藏玩家帮派区域。

| 参数     | 说明                          |
| -------- | ----------------------------- |
| playerid | 该玩家帮派区域所绑定的玩家 ID |
| zoneid   | 要隐藏的玩家帮派区域 ID       |

## 返回值

**1:** 函数执行成功。即使该玩家帮派区域原本就处于隐藏状态，也会报告成功。

**0:** 函数执行失败。指定的帮派区域不存在。

## 示例

```pawn
// 该变量用于存储帮派区域的 ID
// 以便在脚本其他位置使用
new gGangZoneID[MAX_PLAYERS] = {INVALID_GANG_ZONE, ...};

public OnPlayerConnect(playerid)
{
    // 创建帮派区域
    gGangZoneID[playerid] = CreatePlayerGangZone(playerid, 2236.1475, 2424.7266, 2319.1636, 2502.4348);
}

public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    if (IsValidPlayerGangZone(playerid, gGangZoneID[playerid]))
    {
        PlayerGangZoneHide(playerid, gGangZoneID[playerid]);
    }
}
```

## 相关函数

- [CreatePlayerGangZone](CreatePlayerGangZone): 创建玩家帮派区域
- [PlayerGangZoneDestroy](PlayerGangZoneDestroy): 销毁玩家帮派区域
- [PlayerGangZoneShow](PlayerGangZoneShow): 显示玩家帮派区域
- [PlayerGangZoneFlash](PlayerGangZoneFlash): 启动闪烁效果
- [PlayerGangZoneStopFlash](PlayerGangZoneStopFlash): 停止闪烁
- [PlayerGangZoneGetColour](PlayerGangZoneGetColour): 获取玩家帮派区域的颜色
- [PlayerGangZoneGetFlashColour](PlayerGangZoneGetFlashColour): 获取闪烁颜色值
- [PlayerGangZoneGetPos](PlayerGangZoneGetPos): 获取帮派区域的位置（由 minX、minY、maxX、maxY 坐标表示）
- [IsValidPlayerGangZone](IsValidPlayerGangZone): 验证区域有效性
- [IsPlayerInPlayerGangZone](IsPlayerInPlayerGangZone): 检测玩家是否在区域内
- [IsPlayerGangZoneVisible](IsPlayerGangZoneVisible): 检测区域可见性
- [IsPlayerGangZoneFlashing](IsPlayerGangZoneFlashing): 检测区域闪烁状态
- [UsePlayerGangZoneCheck](UsePlayerGangZoneCheck): 启用区域进出回调检测
