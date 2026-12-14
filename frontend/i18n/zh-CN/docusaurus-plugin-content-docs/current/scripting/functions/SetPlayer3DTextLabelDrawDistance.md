---
title: SetPlayer3DTextLabelDrawDistance
sidebar_label: SetPlayer3DTextLabelDrawDistance
description: 设置玩家3D文本标签的绘制距离
tags: ["player", "3dtextlabel"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

设置玩家 3D 文本标签的绘制距离。

| 参数                | 说明                                  |
| ------------------- | ------------------------------------- |
| playerid            | 玩家的 ID                             |
| PlayerText3D:textid | 需要设置绘制距离的玩家 3D 文本标签 ID |
| Float:drawDistance  | 能够看到该 3D 文本标签的最远距离      |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家或 3D 文本标签不存在）

## 示例代码

```pawn
new PlayerText3D:playerTextId;
new Float:x, Float:y, Float:z;

GetPlayerPos(playerid, x, y, z);
playerTextId = CreatePlayer3DTextLabel(playerid, "Hello\nI'm at your position", 0x008080FF, x, y, z, 40.0);

SetPlayer3DTextLabelDrawDistance(playerid, playerTextId, 20.0);
// 绘制距离从 40.0 调整为 20.0
```

## 相关函数

- [GetPlayer3DTextLabelDrawDistance](GetPlayer3DTextLabelDrawDistance): 获取玩家 3D 文本标签的绘制距离
- [Set3DTextLabelDrawDistance](Set3DTextLabelDrawDistance): 设置 3D 文本标签的绘制距离
