---
title: SetPlayerAttachedObject
sidebar_label: SetPlayerAttachedObject
description: 将物体附加到玩家指定骨骼上。
tags: ["player", "object", "attachment"]
---

## 描述

将物体附加到玩家指定骨骼上。

| 参数            | 说明                                                  |
| --------------- | ----------------------------------------------------- |
| playerid        | 目标玩家 ID                                           |
| index           | 附加槽位索引（0-9）                                   |
| modelid         | 要附加的[物体模型 ID](../resources/samp_objects)      |
| bone            | 目标[骨骼 ID](../resources/boneid)                    |
| Float:offsetX   | (可选) X 轴位置偏移量                                 |
| Float:offsetY   | (可选) Y 轴位置偏移量                                 |
| Float:offsetZ   | (可选) Z 轴位置偏移量                                 |
| Float:rotationX | (可选) X 轴旋转角度                                   |
| Float:rotationY | (可选) Y 轴旋转角度                                   |
| Float:rotationZ | (可选) Z 轴旋转角度                                   |
| Float:scaleX    | (可选) X 轴缩放比例                                   |
| Float:scaleY    | (可选) Y 轴缩放比例                                   |
| Float:scaleZ    | (可选) Z 轴缩放比例                                   |
| materialColour1 | (可选) 第一材质颜色（整数或 **ARGB** 十六进制颜色值） |
| materialColour2 | (可选) 第二材质颜色（整数或 **ARGB** 十六进制颜色值） |

## 返回值

成功返回 **1**，失败返回 **0**。

## 示例代码

```pawn
public OnPlayerSpawn(playerid)
{
    SetPlayerAttachedObject(playerid, 3, 1609, 2); // 在槽位3附加乌龟到玩家头部

    // 带颜色参数的附加示例：
    SetPlayerAttachedObject(playerid, 3, 19487, 2, 0.101, -0.0, 0.0, 5.50, 84.60, 83.7, 1.0, 1.0, 1.0, 0xFF00FF00);
    // 给玩家附加白色帽子并染成绿色
    return 1;
}
```

## 值得了解

:::note

此函数与 [CreateObject](CreateObject) / [CreatePlayerObject](CreatePlayerObject) 的物体池相互独立。

:::

:::warning

单个玩家最多附加 10 个物体（槽位 0-9）

:::

## 相关函数

- [RemovePlayerAttachedObject](RemovePlayerAttachedObject): 移除玩家附加物体
- [IsPlayerAttachedObjectSlotUsed](IsPlayerAttachedObjectSlotUsed): 检查玩家是否在指定索引使用了附加物体
- [GetPlayerAttachedObject](GetPlayerAttachedObject): 按索引获取玩家附加物体数据
- [EditAttachedObject](EditAttachedObject): 编辑附加物体

## 相关资源

- [骨骼 ID 列表](../resources/boneid)
