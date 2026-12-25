---
title: GetPlayerWeaponState
sidebar_label: GetPlayerWeaponState
description: 检查玩家武器的当前状态
tags: ["player"]
---

## 描述

获取指定玩家武器的当前[状态](../resources/weaponstates)信息

| 参数     | 说明                                                   |
| -------- | ------------------------------------------------------ |
| playerid | 需要获取[武器状态](../resources/weaponstates)的玩家 ID |

## 返回值

玩家的[武器状态编号](../resources/weaponstates)。若指定玩家不存在，返回 **0**

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/wstate", true))
    {
        new WEAPONSTATE:weaponState = GetPlayerWeaponState(playerid);

        static weaponStates[4][64] =
        {
            "当前武器弹药已耗尽",       // WEAPONSTATE_NO_BULLETS
            "当前武器仅剩最后一发弹药",  // WEAPONSTATE_LAST_BULLET
            "当前武器仍剩多于一发子弹",         // WEAPONSTATE_MORE_BULLETS
            "正在装填当前武器"          // WEAPONSTATE_RELOADING
        };

        new string[144];
        format(string, sizeof(string), "你的武器状态：%s", weaponStates[_:weaponState]);
        SendClientMessage(playerid, -1, string);
        return 1;
    }
    return 0;
}
```

## 相关函数

- [GivePlayerWeapon](GivePlayerWeapon): 给予玩家武器

## 相关资源

- [武器状态列表](../resources/weaponstates)
