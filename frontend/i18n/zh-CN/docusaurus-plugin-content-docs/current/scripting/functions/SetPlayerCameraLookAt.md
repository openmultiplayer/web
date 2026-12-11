---
title: SetPlayerCameraLookAt
sidebar_label: SetPlayerCameraLookAt
description: 设置玩家视角的观察方向。
tags: ["player", "camera"]
---

## 描述

设置玩家视角的观察方向。通常需与 [SetPlayerCameraPos](SetPlayerCameraPos) 配合使用。

| 参数         | 说明                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------- |
| playerid     | 目标玩家 ID                                                                                       |
| Float:x      | 视角观察点的 X 坐标                                                                               |
| Float:y      | 视角观察点的 Y 坐标                                                                               |
| Float:z      | 视角观察点的 Z 坐标                                                                               |
| CAM_MOVE:cut | [视角切换风格](../resources/cameracutstyles)。可使用 CAMERA_MOVE 从旧位置到新位置缓慢插值（渐变） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定玩家不存在）

## 示例代码

```pawn
SetPlayerCameraPos(playerid, 320.0, 50.0, 170.0);
SetPlayerCameraLookAt(playerid, 324.34, 54.122, 173.35);
```

## 值得了解

:::warning

在[启用观察者模式](TogglePlayerSpectating)后立即使用视角函数将无法生效

:::

## 相关函数

- [SetPlayerCameraPos](SetPlayerCameraPos): 设置玩家视角的位置
- [SetCameraBehindPlayer](SetCameraBehindPlayer): 将视角重置至玩家身后视角
- [GetPlayerCameraPos](GetPlayerCameraPos): 获取玩家视角的位置
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量

## 相关资源

- [视角切换风格列表](../resources/cameracutstyles)
