---
title: AttachObjectToVehicle
sidebar_label: AttachObjectToVehicle
description: 将物体附加到载具上。
tags: ["object", "vehicle"]
---

## 描述

将[物体](CreateObject)附加到[载具](CreateVehicle)上。

| 参数            | 说明                                                |
| --------------- | --------------------------------------------------- |
| objectid        | 要附加的物体 ID（必须是已创建的物体 ID，非模型 ID） |
| parentid        | 目标载具 ID                                         |
| Float:offsetX   | 载具坐标系的 X 轴偏移量                             |
| Float:offsetY   | 载具坐标系的 Y 轴偏移量                             |
| Float:offsetZ   | 载具坐标系的 Z 轴偏移量                             |
| Float:rotationX | 物体 X 轴旋转偏移量                                 |
| Float:rotationY | 物体 Y 轴旋转偏移量                                 |
| Float:rotationZ | 物体 Z 轴旋转偏移量                                 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new objectid = CreateObject(...);
new vehicleid = GetPlayerVehicleID(playerid);
AttachObjectToVehicle(objectid, vehicleid, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0);
```

## 值得了解

:::note

必须预先[创建](CreateObject)物体

:::

:::warning

当载具被[销毁](DestroyVehicle)或[重生](../callbacks/OnVehicleSpawn)时，附加物体不会随之销毁，它们会保持在载具消失的位置静止，并在新载具占用该 ID 时重新附加

:::

## 相关函数

- [AttachObjectToPlayer](AttachObjectToPlayer): 将物体附加到玩家
- [AttachObjectToObject](AttachObjectToObject): 将物体附加到其他物体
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
- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [MovePlayerObject](MovePlayerObject): 以指定速度将玩家物体移动到新位置
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectPos](GetPlayerObjectPos): 获取玩家物体的位置
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转角度
