---
title: SetObjectPos
sidebar_label: SetObjectPos
description: 设置物体的位置
tags: ["object"]
---

## 描述

设置[物体](CreateObject)的坐标位置

| 参数     | 说明                                                            |
| -------- | --------------------------------------------------------------- |
| objectid | 要设置位置的物体 ID（由 [CreateObject](CreateObject) 函数返回） |
| Float:x  | 物体新的 X 坐标值                                               |
| Float:y  | 物体新的 Y 坐标值                                               |
| Float:z  | 物体新的 Z 坐标值                                               |

## 返回值

此函数总是返回 **true**，即使指定的物体不存在也会返回成功

## 示例代码

```pawn
SetObjectPos(objectid, 2001.195679, 1547.113892, 14.283400);
```

## 相关函数

- [CreateObject](CreateObject): 创建物体
- [DestroyObject](DestroyObject): 销毁物体
- [IsValidObject](IsValidObject): 验证物体有效性
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [StopObject](StopObject): 停止物体移动
- [SetObjectRot](SetObjectRot): 设置物体旋转
- [GetObjectPos](GetObjectPos): 获取物体的位置
- [GetObjectRot](GetObjectRot): 获取物体旋转角度
- [AttachObjectToPlayer](AttachObjectToPlayer): 将物体附加到玩家
- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [MovePlayerObject](MovePlayerObject): 以指定速度将玩家物体移动到新位置
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectPos](GetPlayerObjectPos): 获取玩家物体的位置
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转角度
- [AttachPlayerObjectToPlayer](AttachPlayerObjectToPlayer): 将玩家物体附加到玩家
