---
title: DestroyObject
sidebar_label: DestroyObject
description: 销毁通过 CreateObject 创建的物体。
tags: ["object"]
---

## 描述

销毁通过 [CreateObject](CreateObject) 创建的物体。

| 参数     | 说明                                                  |
| -------- | ----------------------------------------------------- |
| objectid | 要销毁的物体 ID，由 [CreateObject](CreateObject) 返回 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnObjectMoved(objectid)
{
    DestroyObject(objectid);
    return 1;
}
```

## 相关函数

- [CreateObject](CreateObject): 创建物体
- [IsValidObject](IsValidObject): 验证物体有效性
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [StopObject](StopObject): 停止物体移动
- [SetObjectPos](SetObjectPos): 设置物体的位置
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
