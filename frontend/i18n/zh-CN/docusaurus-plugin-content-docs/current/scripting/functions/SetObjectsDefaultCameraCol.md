---
title: SetObjectsDefaultCameraCol
sidebar_label: SetObjectsDefaultCameraCol
description: 设置新创建物体的默认视角碰撞状态
tags: ["object", "camera"]
---

<VersionWarn version='SA-MP 0.3.7' />

## 描述

设置新创建物体的默认视角碰撞状态（是否禁用）。

| 参数    | 说明                                                             |
| ------- | ---------------------------------------------------------------- |
| disable | **1** 表示禁用*新创建物体*的视角碰撞，**0** 表示启用（默认启用） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败

## 示例代码

```pawn
public OnGameModeInit()
{
    // 禁用新物体的视角碰撞
    SetObjectsDefaultCameraCol(1);

    // 创建地图物体
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);

    // 上述物体将不会产生视角碰撞

    // 重新启用视角碰撞
    SetObjectsDefaultCameraCol(0);

    // 创建更多地图物体
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);

    // 上述物体将保持正常视角碰撞

    // 注意：之前创建的物体仍保持无碰撞状态

    return 1;
}
```

## 值得了解

:::note

此设置仅影响调用函数之后新创建的物体，不会修改已存在物体的视角碰撞状态

:::

:::warning

此函数仅在地图边界外生效（X/Y 轴超过 ±3000 单位时）

:::

## 相关函数

- [SetObjectNoCameraCol](SetObjectNoCameraCol): 禁用指定物体的视角碰撞
- [SetPlayerObjectNoCameraCol](SetPlayerObjectNoCameraCol): 禁用玩家物体的视角碰撞
