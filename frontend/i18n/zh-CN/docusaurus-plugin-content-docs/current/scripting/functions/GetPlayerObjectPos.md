---
title: GetPlayerObjectPos
sidebar_label: GetPlayerObjectPos
description: 获取玩家物体的位置（通过CreatePlayerObject创建）
tags: ["player", "object", "playerobject"]
---

## 描述

获取玩家物体（通过[CreatePlayerObject](CreatePlayerObject)创建）的位置

| 参数名   | 说明                                    |
| -------- | --------------------------------------- |
| playerid | 需要获取物体位置的玩家 ID               |
| objectid | 需要获取位置的物体 ID                   |
| &Float:x | 存储 X 坐标的浮点型变量（通过引用传递） |
| &Float:y | 存储 Y 坐标的浮点型变量（通过引用传递） |
| &Float:z | 存储 Z 坐标的浮点型变量（通过引用传递） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家或物体不存在）

物体的位置会被存储在指定的变量中

## 示例代码

```pawn
new gPlayerObject[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    gPlayerObject[playerid] = CreatePlayerObject(playerid, 2587, 2001.195679, 1547.113892, 14.283400, 0.0, 0.0, 96.0);

    new Float:x, Float:y, Float:z;
    GetPlayerObjectPos(playerid, gPlayerObject[playerid], x, y, z);
    // x = 2001.195679
    // y = 1547.113892
    // z = 14.283400
    return 1;
}
```

## 相关函数

- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [MovePlayerObject](MovePlayerObject): 以指定速度将玩家物体移动到新位置
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转角度
- [AttachPlayerObjectToPlayer](AttachPlayerObjectToPlayer): 将玩家物体附加到玩家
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
