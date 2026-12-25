---
title: MovePlayerObject
sidebar_label: MovePlayerObject
description: 以指定速度移动玩家物体
tags: ["player"]
---

## 描述

以指定速度移动[玩家物体](CreatePlayerObject)，也支持旋转。玩家/载具会站在移动中的物体上随其移动（surf）。

| 参数            | 说明                      |
| --------------- | ------------------------- |
| playerid        | 目标玩家的 ID             |
| objectid        | 要移动的物体 ID           |
| Float:targetX   | 目标位置的 X 坐标         |
| Float:targetY   | 目标位置的 Y 坐标         |
| Float:targetZ   | 目标位置的 Z 坐标         |
| Float:speed     | 移动速度（单位：单位/秒） |
| Float:rotationX | 最终 X 轴旋转角度（可选） |
| Float:rotationY | 最终 Y 轴旋转角度（可选） |
| Float:rotationZ | 最终 Z 轴旋转角度（可选） |

## 返回值

物体移动所需的时间（以毫秒为单位）

## 示例

```pawn
new gPlayerObject[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    gPlayerObject[playerid] = CreatePlayerObject(playerid, 2587, 2001.195679, 1547.113892, 14.283400, 0.0, 0.0, 96.0);

    MovePlayerObject(playerid, gPlayerObject[playerid], 2001.195679, 1547.113892, 10.000000, 2.0);
    return 1;
}
```

## 值得了解

:::note

当使用旋转参数时，物体必须发生位移（X/Y/Z 坐标变化）。系统将在物体开始移动至停止期间自动插值计算旋转角度

:::

## 相关函数

- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [IsObjectMoving](IsObjectMoving): 检测物体是否移动
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectPos](GetPlayerObjectPos): 获取玩家物体的位置
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转角度
- [AttachPlayerObjectToPlayer](AttachPlayerObjectToPlayer): 将玩家物体附加到玩家
- [CreateObject](CreateObject): 创建物体
- [DestroyObject](DestroyObject): 销毁物体
- [IsValidObject](IsValidObject): 验证物体有效性
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [StopObject](StopObject): 停止物体移动
- [IsPlayerObjectMoving](IsPlayerObjectMoving): 检测玩家物体是否在移动中
- [SetObjectPos](SetObjectPos): 设置物体的位置
- [SetObjectRot](SetObjectRot): 设置物体旋转
- [GetObjectPos](GetObjectPos): 获取物体的位置
- [GetObjectRot](GetObjectRot): 获取物体旋转角度
- [AttachObjectToPlayer](AttachObjectToPlayer): 将物体附加到玩家
