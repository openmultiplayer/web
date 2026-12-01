---
title: ApplyAnimation
sidebar_label: ApplyAnimation
description: 为玩家应用指定的动画效果
tags: ["player", "animation"]
---

## 描述

为指定玩家应用动画效果。

| 参数                     | 说明                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| playerid                 | 需要应用动画的玩家 ID                                                                                                                                                                |
| const animationLibrary[] | [动画资源库](../resources/animations)                                                                                                                                                |
| const animationName[]    | [动画](../resources/animations)名称（需在指定资源库中存在）                                                                                                                          |
| Float:delta              | 动画播放速度（建议使用 4.1）                                                                                                                                                         |
| bool:loop                | 是否循环播放：**true**循环播放，**false**单次播放                                                                                                                                    |
| bool:lockX               | X 轴位置锁定：**false**在动画结束后恢复原始 X 坐标（适用于移动类动画），**true**保持动画结束时的位置                                                                                 |
| bool:lockY               | Y 轴位置锁定（参数设置应与 lockX 保持一致）                                                                                                                                          |
| bool:freeze              | 动画结束后冻结玩家：**true**冻结玩家，**false**不冻结                                                                                                                                |
| time                     | 动画持续时间（毫秒），**0** 表示无限循环                                                                                                                                             |
| FORCE_SYNC:forceSync     | 同步模式（可选）：1-让服务器向流式范围内的所有其他玩家同步该动画；2-与 1 相同，但只应用到已流加载的玩家，不包括被动画的玩家本人（适用于 NPC 动画，以及玩家进入流式范围时的持久动画） |

## 返回值

此函数始终返回 **true**（即使玩家不存在或参数无效）。

## 示例

```pawn
ApplyAnimation(playerid, "PED", "WALK_DRUNK", 4.1, true, true, true, true, 1, 1);
```

open.mp 扩展示例：

```pawn
ApplyAnimation(playerid, "PED", "WALK_DRUNK", 4.1, true, true, true, true, 1, SYNC_NONE);
// SYNC_NONE: 不向其他玩家同步

ApplyAnimation(playerid, "PED", "WALK_DRUNK", 4.1, true, true, true, true, 1, SYNC_ALL);
// SYNC_ALL: 同步给所有已流加载的玩家

ApplyAnimation(playerid, "PED", "WALK_DRUNK", 4.1, true, true, true, true, 1, SYNC_OTHER);
// SYNC_OTHER: 同步给所有已流加载的玩家，但不包括播放该动画的玩家本人
```

## 值得了解

:::note

`forceSync` 参数默认值为 0（SYNC_NONE）。多数情况下无需设置，因为玩家会自行同步动画。`forceSync` 可以强制所有能看到 `playerid` 的玩家播放该动画，无论该玩家是否正在执行该动画。这适用于玩家无法自行同步动画的情况，例如处于暂停状态。

:::

:::warning

使用无效的动画资源库会导致玩家游戏崩溃（该问题已在 open.mp 中修复）

:::

## 相关函数

- [ClearAnimations](ClearAnimations): 清除玩家当前动画
- [SetPlayerSpecialAction](SetPlayerSpecialAction): 设置玩家特殊动作
- [GetPlayerAnimFlags](GetPlayerAnimFlags): 获取动画标志位
- [IsValidAnimationLibrary](IsValidAnimationLibrary): 验证动画资源库有效性
- [EnableAllAnimations](EnableAllAnimations): 启用缺失版本动画支持

## 相关资源

- [动画](../resources/animations)
