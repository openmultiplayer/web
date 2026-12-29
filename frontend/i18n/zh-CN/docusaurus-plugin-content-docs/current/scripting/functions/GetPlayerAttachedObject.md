---
title: GetPlayerAttachedObject
sidebar_label: GetPlayerAttachedObject
description: 通过索引获取玩家附加物体的数据
tags: ["player", "object", "attachment"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

通过索引获取玩家附加物体的详细数据。

| 参数             | 说明                     |
| ---------------- | ------------------------ |
| playerid         | 要获取数据的玩家 ID      |
| index            | 物体附加的索引位置 (0-9) |
| &modelid         | 附加物体的模型 ID        |
| &bone            | 附加的骨骼位置           |
| &Float:offsetX   | 物体 X 轴偏移量          |
| &Float:offsetY   | 物体 Y 轴偏移量          |
| &Float:offsetZ   | 物体 Z 轴偏移量          |
| &Float:rotationX | 物体 X 轴旋转角度        |
| &Float:rotationY | 物体 Y 轴旋转角度        |
| &Float:rotationZ | 物体 Z 轴旋转角度        |
| &Float:scaleX    | 物体 X 轴缩放比例        |
| &Float:scaleY    | 物体 Y 轴缩放比例        |
| &Float:scaleZ    | 物体 Z 轴缩放比例        |
| &materialColour1 | 物体材质颜色 1           |
| &materialColour2 | 物体材质颜色 2           |

## 返回值

玩家不存在或无法获取其物体数据时返回 **false**，否则返回 **true**。

## 示例代码

```pawn
new
	modelid,
	bone,
	Float:offsetX, Float:offsetY, Float:offsetZ,
	Float:rotationX, Float:rotationY, Float:rotationZ,
	Float:scaleX, Float:scaleY, Float:scaleZ,
	materialColour1, materialColour2;

// 获取索引3的附加物体数据
GetPlayerAttachedObject(playerid, 3, modelid, bone, offsetX, offsetY, offsetZ,
    rotationX, rotationY, rotationZ, scaleX, scaleY, scaleZ,
    materialColour1, materialColour2);
```

## 相关函数

- [SetPlayerAttachedObject](SetPlayerAttachedObject): 为玩家附加物体
- [RemovePlayerAttachedObject](RemovePlayerAttachedObject): 移除玩家附加物体
- [IsPlayerAttachedObjectSlotUsed](IsPlayerAttachedObjectSlotUsed): 检查玩家是否在指定索引使用了附加物体
- [EditAttachedObject](EditAttachedObject): 编辑附加物体
