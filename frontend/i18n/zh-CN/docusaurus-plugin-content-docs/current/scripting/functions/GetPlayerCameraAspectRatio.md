---
title: GetPlayerCameraAspectRatio
sidebar_label: GetPlayerCameraAspectRatio
description: 获取玩家视角的宽高比
tags: ["player", "camera"]
---

## 描述

获取玩家当前视角的[宽高比](<https://en.wikipedia.org/wiki/Aspect_ratio_(image)>)参数。

| 参数     | 说明                        |
| -------- | --------------------------- |
| playerid | 需要获取视角宽高比的玩家 ID |

## 返回值

返回玩家视角宽高比的浮点数值，可能为以下三种预设值：

- **4:3 标准比例** (1.3333334, Float:0x3FAAAAAB) - 当游戏设置中关闭宽屏模式时
- **5:4 信箱模式** (1.2470589, Float:0x3F9F9FA0) - 当启用电影黑边效果时
- **16:9 宽屏比例** (1.7764707, Float:0x3FE36364) - 当开启宽屏模式时（不受黑边设置影响）

## 示例代码

```pawn
new string[128];
format(string, sizeof(string), "当前宽高比: %f", GetPlayerCameraAspectRatio(playerid));
SendClientMessage(playerid, -1, string);
```

## 值得了解

:::note

返回值反映的是游戏内"宽屏"设置的选项值，而非玩家显示设备的实际物理宽高比

:::

## 相关函数

- [GetPlayerCameraZoom](GetPlayerCameraZoom): 获取玩家视角缩放级别
- [GetPlayerCameraPos](GetPlayerCameraPos): 获取玩家视角的位置
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
