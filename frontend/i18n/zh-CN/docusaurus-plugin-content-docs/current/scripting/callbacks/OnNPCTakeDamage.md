---
title: OnNPCTakeDamage
sidebar_label: OnNPCTakeDamage
description: 当 NPC 受到伤害时调用此回调。
tags: ["npc", "damage"]
---

<VersionWarn name='callback' version='omp v1.5.8.3079' />

## 描述

当 NPC 受到来自玩家或其他 NPC 的伤害时调用此回调。

| 参数            | 说明                                       |
| --------------- | ------------------------------------------ |
| npcid           | 受到伤害的 NPC 的 ID                       |
| issuerid        | 造成伤害的玩家/NPC 的 ID                   |
| Float:amount    | 受到的伤害数量                             |
| WEAPON:weaponid | 用于造成伤害的武器 ID                      |
| bodypart        | 被击中的[身体部位](../resources/bodyparts) |

## 返回值

**1** - 允许对 NPC 造成伤害。

**0** - 阻止对 NPC 造成伤害。

此回调始终在游戏模式中优先触发。所有滤镜脚本都会收到此回调。只有最后一个脚本的返回值生效。

## 示例

```pawn
public OnNPCTakeDamage(npcid, issuerid, Float:amount, WEAPON:weaponid, bodypart)
{
    // 仅通知追踪此 NPC 的玩家
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            SendClientMessage(playerid, 0xFF8800FF, "NPC %d 受到了 %.1f 点伤害，来源玩家 %d（武器：%d，身体部位：%d）",
                npcid, amount, issuerid, _:weaponid, bodypart);
        }
    }
    return 1;
}
```

## 值得了解

- 此回调在伤害实际应用到 NPC 之前调用
- 身体部位使用与 `OnPlayerTakeDamage` 相同的常量

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [NPC_GetHealth](../functions/NPC_GetHealth): 获取 NPC 生命值
- [NPC_SetHealth](../functions/NPC_SetHealth): 设置 NPC 的生命值
- [NPC_GetArmour](../functions/NPC_GetArmour): 获取 NPC 护甲
- [NPC_SetArmour](../functions/NPC_SetArmour): 设置 NPC 的护甲

## 相关回调

- [OnNPCGiveDamage](OnNPCGiveDamage): NPC 对玩家造成伤害时调用
- [OnNPCDeath](OnNPCDeath): NPC 死亡时调用
- [OnPlayerTakeDamage](OnPlayerTakeDamage): 当玩家受到伤害时触发
