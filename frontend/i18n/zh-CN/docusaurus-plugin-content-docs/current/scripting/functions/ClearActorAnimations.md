---
title: ClearActorAnimations
sidebar_label: ClearActorAnimations
description: 清除演员当前应用的所有动画效果
tags: ["actor"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

清除应用到演员身上的所有动画。

| 参数    | 说明                                                |
| ------- | --------------------------------------------------- |
| actorid | 目标演员 ID（由[CreateActor](CreateActor)函数返回） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定演员不存在）

## 示例代码

```pawn
new gMyActor;

public OnGameModeInit()
{
    // 在武器店创建售货员演员
    gMyActor = CreateActor(179, 316.1, -134.0, 999.6, 90.0);
    // 应用付款动画
    ApplyActorAnimation(gMyActor, "DEALER", "shop_pay", 4.1, false, false, false, false, 0);
    return 1;
}

// 在其他代码段中终止动画
ClearActorAnimations(gMyActor);
```

## 相关函数

- [ApplyActorAnimation](ApplyActorAnimation): 为演员应用动画
