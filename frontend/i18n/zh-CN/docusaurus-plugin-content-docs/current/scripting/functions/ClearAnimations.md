---
title: ClearAnimations
sidebar_label: ClearAnimations
description: 清除指定玩家的所有动画效果（同时取消当前所有任务，如使用喷气背包、跳伞、进入载具、驾驶（将玩家移出载具）、游泳等）
tags: ["player", "animation"]
---

## 描述

终止指定玩家当前所有动画效果，并取消其正在进行的行为任务（包括但不限于喷气背包飞行、跳伞、进入载具过程、驾驶状态（强制移出载具）、游泳等）

| 参数                 | 说明                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| playerid             | 目标玩家 ID                                                                                     |
| FORCE_SYNC:forceSync | 设置为`SYNC_ALL`将强制玩家向流加载范围内的其他玩家同步动画状态（默认: `SYNC_NONE`，不强制同步） |

## 返回值

此函数始终返回 **true**，即使指定玩家未连接

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/animclear", true))
    {
        ClearAnimations(playerid);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

- 当在 [ApplyAnimation](ApplyAnimation) 函数中使用'freeze'参数冻结动画时，ClearAnimations 在动画结束后不会生效
- 与其他移出载具方式不同，此函数会将载具速度立即归零。玩家将出现在载具顶部，位置与其在座位上的坐标一致

:::

## 相关函数

- [ApplyAnimation](ApplyAnimation): 为玩家应用动画效果
