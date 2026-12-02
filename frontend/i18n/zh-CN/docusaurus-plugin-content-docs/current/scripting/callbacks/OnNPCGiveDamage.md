---
title: OnNPCGiveDamage
sidebar_label: OnNPCGiveDamage
description: 当 NPC 对玩家造成伤害时调用此回调。
tags: ["npc", "damage"]
---

<VersionWarn name='callback' version='omp v1.5.8.3079' />

## 描述

当 NPC 对玩家造成伤害时调用此回调。

| 参数            | 说明                                       |
| --------------- | ------------------------------------------ |
| npcid           | 造成伤害的 NPC 的 ID                       |
| damagedid       | 受到伤害的玩家的 ID                        |
| Float:amount    | 造成的伤害数量                             |
| WEAPON:weaponid | 用于造成伤害的武器 ID                      |
| bodypart        | 被击中的[身体部位](../resources/bodyparts) |

## 返回值

**1** - 此回调不会在其他滤镜脚本中被调用。

**0** - 允许在其他滤镜脚本中调用此回调。

此回调始终在滤镜脚本中最先被调用，因此在滤镜脚本中返回 1 会阻止其他滤镜脚本处理此回调。

## 示例

```pawn
public OnNPCGiveDamage(npcid, damagedid, Float:amount, WEAPON:weaponid, bodypart)
{
    // 仅通知追踪此 NPC 的玩家
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            SendClientMessage(playerid, 0xFF8800FF, "NPC %d 造成了 %.1f 点伤害，目标玩家 %d（武器：%d，身体部位：%d）",
                npcid, amount, damagedid, _:weaponid, bodypart);
        }
    }
    return 1;
}
```

## 值得了解

- 此回调在伤害实际应用到玩家之前调用
- 返回 `false` 并不会阻止伤害生效
- `bodypart` 参数使用与 `OnPlayerTakeDamage` 相同的值

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [NPC_AimAt](../functions/NPC_AimAt): 让 NPC 瞄准位置
- [NPC_AimAtPlayer](../functions/NPC_AimAtPlayer): 使 NPC 瞄准玩家
- [NPC_Shoot](../functions/NPC_Shoot): 让 NPC 射击
- [NPC_SetWeapon](../functions/NPC_SetWeapon): 设置 NPC 的武器

## 相关回调

- [OnNPCTakeDamage](OnNPCTakeDamage): NPC 受到伤害时调用
- [OnPlayerTakeDamage](OnPlayerTakeDamage): 当玩家受到伤害时触发
- [OnPlayerGiveDamage](OnPlayerGiveDamage): 当玩家造成伤害时触发
