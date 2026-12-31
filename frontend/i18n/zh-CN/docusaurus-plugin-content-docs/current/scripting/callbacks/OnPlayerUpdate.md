---
title: OnPlayerUpdate
sidebar_label: OnPlayerUpdate
description: 当客户端/玩家向服务器发送状态更新时触发此回调函数。
tags: ["player"]
---

## 描述

每当客户端/玩家向服务器发送状态更新时触发此回调函数。常用于创建服务器未主动追踪的客户端状态更新回调，例如生命值/护甲更新或武器切换。

| 参数     | 说明                   |
| -------- | ---------------------- |
| playerid | 发送更新数据包的玩家ID |

## 返回值

**0** - 阻止该玩家的更新同步到其他客户端

**1** - 表示该更新可正常处理并发送给其他玩家

此回调始终在滤镜脚本中优先触发。

## 示例

**示例 1**

```pawn
new WEAPON:gPlayerCurrentWeapon[MAX_PLAYERS];

public OnPlayerUpdate(playerid)
{
    new WEAPON:weapon = GetPlayerWeapon(playerid); // 获取玩家当前武器
    if (weapon != gPlayerCurrentWeapon[playerid]) // 检测武器变更
    {
        // 调用自定义回调 OnPlayerWeaponChange
        CallLocalFunction("OnPlayerWeaponChange", "iii", playerid, gPlayerCurrentWeapon[playerid], weapon);
        gPlayerCurrentWeapon[playerid] = weapon; // 更新武器记录
    }
    return 1; // 允许更新同步给其他玩家
}

forward OnPlayerWeaponChange(playerid, WEAPON:oldWeapon, WEAPON:newWeapon);
public OnPlayerWeaponChange(playerid, WEAPON:oldWeapon, WEAPON:newWeapon)
{
    new
        string[128],
        oldWeaponName[24],
        newWeaponName[24];

    GetWeaponName(oldWeapon, oldWeaponName, sizeof(oldWeaponName));
    GetWeaponName(newWeapon, newWeaponName, sizeof(newWeaponName));

    format(string, sizeof(string), "你已将武器从 %s 切换为 %s！", oldWeaponName, newWeaponName);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

在这个示例中，你很可能还需要在 [OnPlayerConnect](OnPlayerConnect) 中重置 `gPlayerCurrentWeapon[playerid]`。

**示例 2**

```pawn
public OnPlayerUpdate(playerid)
{
    new Float:fHealth;
    GetPlayerHealth(playerid, fHealth);

    if (fHealth != GetPVarFloat(playerid, "faPlayerHealth"))
    {
        // 检测生命值变化
        if (fHealth > GetPVarFloat(playerid, "faPlayerHealth"))
        {
            /* 生命值增加了！作弊？请在此编写你自己的脚本，查明玩家是如何增加生命值的！ */
        }
        else
        {
            /* 生命值减少了！ */
        }

        SetPVarFloat(playerid, "faPlayerHealth", fHealth);
    }
    return 1; // 允许更新同步给其他玩家
}
```

## 值得了解

<NoteNPCCallbacks />

:::warning

- 此回调函数平均每秒触发 30 次/玩家；只有清楚它适合什么用途（更重要的是清楚它不适合什么用途）时才应使用。
- 触发频率会根据玩家行为变化：驾驶或射击时更新频率远高于静止状态。

:::
