---
title: SetPlayerSkillLevel
sidebar_label: SetPlayerSkillLevel
description: 设置玩家特定武器类型的技能等级。
tags: ["player"]
---

## 描述

设置玩家特定武器类型的技能等级。

| 参数              | 说明                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------- |
| playerid          | 要设置武器技能的玩家 ID                                                                 |
| WEAPONSKILL:skill | 要设置的[武器技能类型](../resources/weaponskills)                                       |
| level             | [技能等级值](../resources/weaponskills#技能等级)（0-999），超出范围的数值会被设为最大值 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家未连接）

## 示例

```pawn
public OnPlayerSpawn(playerid)
{
    // 使玩家使用单手持短管霰弹枪
    SetPlayerSkillLevel(playerid, WEAPONSKILL_SAWNOFF_SHOTGUN, 1);
    return 1;
}
```

## 值得了解

:::warning

**skill** 参数不是武器 ID，而是技能类型。[点击此处](../resources/weaponskills)查看技能类型列表。

:::

## 相关函数

- [GetPlayerSkillLevel](GetPlayerSkillLevel): 获取玩家武器技能等级
- [SetPlayerArmedWeapon](SetPlayerArmedWeapon): 设置玩家当前手持武器
- [GivePlayerWeapon](GivePlayerWeapon): 给予玩家武器

## 相关信息

- [武器技能系统](../resources/weaponskills#技能等级): 用于设置玩家技能等级的武器技能列表
