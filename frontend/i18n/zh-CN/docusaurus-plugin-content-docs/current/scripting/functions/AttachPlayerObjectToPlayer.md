---
title: AttachPlayerObjectToPlayer
sidebar_label: AttachPlayerObjectToPlayer
description: 功能与AttachObjectToPlayer相同，但针对玩家创建的物体。
tags: ["player", "object", "playerobject"]
---

## 描述

功能与[AttachObjectToPlayer](AttachObjectToPlayer)相同，但针对玩家创建的物体。

| 参数            | 说明                        |
| --------------- | --------------------------- |
| playerid        | 与物体关联的玩家 ID         |
| objectid        | 要附加的玩家物体 ID         |
| parentid        | 目标玩家 ID                 |
| Float:offsetX   | 玩家与物体在 X 轴方向的距离 |
| Float:offsetY   | 玩家与物体在 Y 轴方向的距离 |
| Float:offsetZ   | 玩家与物体在 Z 轴方向的距离 |
| Float:rotationX | X 轴旋转角度                |
| Float:rotationY | Y 轴旋转角度                |
| Float:rotationZ | Z 轴旋转角度                |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new gPlayerObject[MAX_PLAYERS];

public OnPlayerSpawn(playerid)
{
    gPlayerObject[playerid] = CreatePlayerObject(playerid, 2587, 2001.195679, 1547.113892, 14.283400, 0.0, 0.0, 96.0);

    AttachPlayerObjectToPlayer(playerid, gPlayerObject[playerid], other_playerid, 1.5, 0.5, 0.0, 0.0, 1.5, 2.0);
    return 1;
}
```

## 值得了解

:::warning

此函数已在 SA-MP 0.3 版本中移除

:::

## 相关函数

- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [MovePlayerObject](MovePlayerObject): 以指定速度将玩家物体移动到新位置
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectPos](GetPlayerObjectPos): 获取玩家物体的位置
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转角度
- [SetPlayerAttachedObject](SetPlayerAttachedObject): 为玩家附加物体
- [RemovePlayerAttachedObject](RemovePlayerAttachedObject): 移除玩家附加物体
- [IsPlayerAttachedObjectSlotUsed](IsPlayerAttachedObjectSlotUsed): 检查玩家是否在指定索引使用了附加物体
- [CreateObject](CreateObject): 创建物体
- [DestroyObject](DestroyObject): 销毁物体
- [IsValidObject](IsValidObject): 验证物体有效性
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [StopObject](StopObject): 停止物体移动
- [SetObjectPos](SetObjectPos): 设置物体的位置
- [SetObjectRot](SetObjectRot): 设置物体旋转
- [GetObjectPos](GetObjectPos): 获取物体的位置
- [GetObjectRot](GetObjectRot): 获取物体旋转角度
- [AttachObjectToPlayer](AttachObjectToPlayer): 将物体附加到玩家
