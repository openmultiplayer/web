---
title: ApplyActorAnimation
sidebar_label: ApplyActorAnimation
description: 为演员应用指定的动画效果
tags: ["actor", "animation"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

为游戏世界中的演员应用指定的动画效果。

| 参数                     | 说明                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| actorid                  | 要应用动画的演员 ID                                                                                    |
| const animationLibrary[] | [动画资源库](../resources/animations)                                                                  |
| const animationName[]    | [动画](../resources/animations)名称（需在指定资源库中存在）                                            |
| float:delta              | 动画播放速度（建议使用 4.1）                                                                           |
| bool:loop                | 是否循环播放：**true** 循环播放，**false** 单次播放                                                    |
| bool:lockX               | X 轴位置锁定：**false** 在动画结束后恢复原始 X 坐标（适用于移动类动画），**true** 保持动画结束时的位置 |
| bool:lockY               | Y 轴位置锁定（参数设置应与 lockX 保持一致）                                                            |
| bool:freeze              | 动画结束后冻结演员：**true** 冻结演员，**false** 不冻结                                                |
| time                     | 动画持续时间（毫秒），**0** 表示无限循环                                                               |

## 返回值

**true** - 函数执行成功

**false** - 执行失败（演员不存在）

## 示例

```pawn
new gMyActor;

public OnGameModeInit()
{
    // 在武器店创建销售员演员
    gMyActor = CreateActor(179, 316.1, -134.0, 999.6, 90.0);
    // 应用付款动画
    ApplyActorAnimation(gMyActor, "DEALER", "shop_pay", 4.1, false, false, false, false, 0);
    return 1;
}

public OnPlayerConnect(playerid)
{
    // 为玩家预加载'DEALER'动画库
    ApplyAnimation(playerid, "DEALER", "null", 4.1, false, false, false, false, 0);
    return 1;
}
```

## 值得了解

:::note

必须通过 ApplyAnimation 为该演员将要对其播放动画的玩家（而不是演员本身）预加载动画资源库，否则演员动画要等到再次执行该函数时才会生效

:::

## 相关函数

- [ClearActorAnimations](ClearActorAnimations): 清除演员当前应用的动画
- [GetActorAnimation](GetActorAnimation): 获取演员当前播放的动画信息
