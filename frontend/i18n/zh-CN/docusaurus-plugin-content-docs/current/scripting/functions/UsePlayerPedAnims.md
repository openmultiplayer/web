---
title: UsePlayerPedAnims
sidebar_label: UsePlayerPedAnims
description: 强制所有玩家使用标准行走动画（CJ 皮肤的动画），覆盖皮肤专属动画（如滑板皮肤的滑行动作）
tags: ["player"]
---

## 描述

启用全局标准角色动画系统，所有玩家将统一使用 CJ 皮肤的标准行走动画，覆盖各皮肤自带的特殊动画（例如滑板皮肤将禁用滑行动作）。

## 返回值

此函数不返回任何特定的值。

## 示例代码

```pawn
public OnGameModeInit()
{
    UsePlayerPedAnims(); // 在游戏模式初始化时启用标准动画
    return 1;
}
```

## 值得了解

:::note

- 此函数必须置于[OnGameModeInit](../callbacks/OnGameModeInit)回调中才能生效
- 未启用时，双手武器（非双持，指用双手握持的单件武器）会变为单手持握状态

:::

:::tip

可通过[config.json](../../server/config.json)配置文件全局启用标准动画：

```json
"use_player_ped_anims": true,  // 启用标准行走动画系统
```

:::

## 相关函数

- [ApplyAnimation](ApplyAnimation): 为玩家应用动画效果
- [ClearAnimations](ClearAnimations): 清除玩家当前动画
