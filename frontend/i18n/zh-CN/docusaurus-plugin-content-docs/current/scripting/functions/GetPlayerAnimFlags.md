---
title: GetPlayerAnimFlags
sidebar_label: GetPlayerAnimFlags
description: 获取玩家动画标志位
tags: ["player", "animation"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取玩家动画标志位。

| 参数     | 说明                        |
| -------- | --------------------------- |
| playerid | 需要获取动画标志位的玩家 ID |

## 返回值

以整型形式返回玩家动画标志位。

## 示例代码

```pawn
new flags = GetPlayerAnimFlags(playerid);
```

通过位掩码操作获取各个标志位：

```pawn
#define ANIM_FREEZE_FLAG   0b0100000000000     // 冻结动画标志
#define ANIM_LOCK_X_FLAG   0b0001000000000     // X轴锁定标志
#define ANIM_LOCK_Y_FLAG   0b0010000000000     // Y轴锁定标志
#define ANIM_LOOP_FLAG     0b0000100000000     // 循环播放标志

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/myanimflags", true))
    {
        new messageString[128];
        new flags = GetPlayerAnimFlags(playerid);

        new bool:freeze  = (flags & ANIM_FREEZE_FLAG) ? true : false;
        new bool:lockx   = (flags & ANIM_LOCK_X_FLAG) ? true : false;
        new bool:locky   = (flags & ANIM_LOCK_Y_FLAG) ? true : false;
        new bool:loop    = (flags & ANIM_LOOP_FLAG) ? true : false;

        format(messageString, sizeof(messageString), "当前动画标志：[冻结:%d] [X轴锁定:%d] [Y轴锁定:%d] [循环:%d]", freeze, lockx, locky, loop);
        SendClientMessage(playerid, 0xFFFFFFFF, messageString);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

当玩家未处于步行状态时，所有返回的动画标志位均为 0

:::

## 相关函数

- [ApplyAnimation](ApplyAnimation): 为玩家应用动画效果
