---
title: SetPlayerColor
sidebar_label: SetPlayerColor
description: 设置玩家的名牌和地图标记（雷达点）颜色
tags: ["player"]
---

## 描述

设置玩家的名牌和地图标记（雷达点）颜色

| 参数名   | 说明                                                                 |
| -------- | -------------------------------------------------------------------- |
| playerid | 要设置颜色的玩家 ID                                                  |
| colour   | 要设置的颜色值（支持[透明度通道](../resources/colorslist#透明度值)） |

## 返回值

此函数不返回特定值。

## 示例

```pawn
// 红色，使用十六进制表示：
SetPlayerColor(playerid, 0xFF0000FF);

// 红色，使用十进制表示：
SetPlayerColor(playerid, 4278190335);
```

## 值得了解

:::note

- 此函数会将玩家颜色改为所有玩家可见，即使该玩家的颜色曾通过 [SetPlayerMarkerForPlayer](SetPlayerMarkerForPlayer) 为某个其他玩家单独设置过。
- 在 [OnPlayerConnect](../callbacks/OnPlayerConnect) 回调中使用时，被设置玩家在 TAB 列表中将看不到颜色变化

:::

## 相关函数

- [SetPlayerMarkerForPlayer](SetPlayerMarkerForPlayer): 为指定玩家设置其他玩家的雷达标记
- [GetPlayerColor](GetPlayerColor): 获取玩家当前颜色
- [ChangeVehicleColor](ChangeVehicleColor): 设置载具颜色

## 相关资源

- [颜色代码表](../resources/colorslist)
