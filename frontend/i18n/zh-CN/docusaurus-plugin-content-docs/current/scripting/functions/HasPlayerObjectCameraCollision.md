---
title: HasPlayerObjectCameraCollision
sidebar_label: HasPlayerObjectCameraCollision
description: 检查玩家物体是否启用了视角碰撞功能。
tags: ["player", "object", "playerobject"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测玩家物体是否启用了视角碰撞功能（通过[SetPlayerObjectNoCameraCollision](SetPlayerObjectNoCameraCollision)设置）。

| 参数名   | 说明                     |
| -------- | ------------------------ |
| playerid | 目标玩家的 ID 编号       |
| objectid | 待检测的玩家物体 ID 编号 |

## 返回值

`true` - 玩家物体视角碰撞功能已启用

`false` - 玩家物体视角碰撞功能已禁用

## 示例

```pawn
if (HasPlayerObjectCameraCollision(playerid, playerobjectid))
{
    printf("玩家 %d 的玩家物体 %d 视角碰撞状态: 已启用", playerid, playerobjectid);
}
else
{
    printf("玩家 %d 的玩家物体 %d 视角碰撞状态: 已禁用", playerid, playerobjectid);
}
```

## 相关函数

- [SetPlayerObjectNoCameraCollision](SetPlayerObjectNoCameraCollision): 禁用玩家摄像机与指定物体之间的碰撞
- [HasObjectCameraCollision](HasObjectCameraCollision): 检查物体是否启用了视角碰撞检测
