---
title: GetWeaponName
sidebar_label: GetWeaponName
description: 获取武器的名称。
tags: ["weapon"]
---

## 描述

获取指定武器的名称。

| 参数                  | 说明                                                       |
| --------------------- | ---------------------------------------------------------- |
| WEAPON:weaponid       | [武器](../resources/weaponids)的 ID 编号                   |
| weapon[]              | 存储[武器](../resources/weaponids)名称的数组（按引用传递） |
| len = sizeof (weapon) | 应存储的武器名称最大长度（通常使用 sizeof(name)获取）      |

## 返回值

**true** - 操作成功执行

**false** - 操作执行失败（指定武器不存在）

武器的名称将被存储到指定数组中。

## 示例

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    // 变量声明，killerName默认值为"World"
    new
        weaponName[32],
        string[64],
        playerName[MAX_PLAYER_NAME],
        killerName[MAX_PLAYER_NAME] = "World";

    // 获取武器/击杀原因及玩家昵称
    GetWeaponName(reason, weaponName, sizeof(weaponName));
    GetPlayerName(playerid, playerName, sizeof(playerName));

    // 检测玩家是被其他玩家击杀，还是因环境原因死亡
    if (killerid != INVALID_PLAYER_ID)
    {
        // 清空killerName字符串
        killerName[0] = EOS;
        // 获取击杀者名称
        GetPlayerName(killerid, killerName, sizeof(killerName));
    }

    // 向全局聊天发送死亡信息
    format(string, sizeof(string), "%s (%i) 击杀了 %s (%i)（武器：%s）", killerName, killerid, playerName, playerid, weaponName);
    SendClientMessageToAll(0xFFFFFFAA, string);
    return 1;
}
```

## 相关函数

- [GetPlayerWeapon](GetPlayerWeapon): 获取玩家当前手持武器
- [AllowInteriorWeapons](AllowInteriorWeapons): 决定是否允许在室内使用武器
- [GivePlayerWeapon](GivePlayerWeapon): 给予玩家武器
