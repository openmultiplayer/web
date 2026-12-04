---
title: DeletePlayer3DTextLabel
sidebar_label: DeletePlayer3DTextLabel
description: 销毁通过CreatePlayer3DTextLabel创建的3D文本标签。
tags: ["player", "3dtextlabel"]
---

## 描述

销毁通过 [CreatePlayer3DTextLabel](CreatePlayer3DTextLabel) 创建的 3D 文本标签。

| 参数                | 说明                            |
| ------------------- | ------------------------------- |
| playerid            | 要删除其 3D 文本标签的玩家 ID。 |
| PlayerText3D:textid | 要删除的玩家 3D 文本标签 ID。   |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败。这意味着指定的标签不存在。

## 示例

```pawn
new PlayerText3D:playerTextId[MAX_PLAYERS];

public OnPlayerSpawn(playerid)
{
    new
        name[MAX_PLAYER_NAME],
        Float:x, Float:y, Float:z,
        string[64];

    GetPlayerName(playerid, name, sizeof(name));
    GetPlayerPos(playerid, x, y, z);

    format(string, sizeof(string), "Hello %s!\nI'm at your position", name);
    playerTextId[playerid] = CreatePlayer3DTextLabel(playerid, string, 0x008080FF, x, y, z, 40.0);
    return 1;
}

public OnPlayerDisconnect(playerid, reason)
{
    DeletePlayer3DTextLabel(playerid, playerTextId[playerid]);
    return 1;
}
```

## 相关函数

- [Create3DTextLabel](Create3DTextLabel): 创建 3D 文本标签
- [Attach3DTextLabelToPlayer](Attach3DTextLabelToPlayer): 将 3D 文本标签附加到玩家身上
- [Attach3DTextLabelToVehicle](Attach3DTextLabelToVehicle): 将 3D 文本标签附加到载具
- [Update3DTextLabelText](Update3DTextLabelText): 更新 3D 文本标签的文本内容
- [CreatePlayer3DTextLabel](CreatePlayer3DTextLabel): 为单个玩家创建 3D 文本标签
- [UpdatePlayer3DTextLabelText](UpdatePlayer3DTextLabelText): 更新玩家的 3D 文本标签文本
- [IsValidPlayer3DTextLabel](IsValidPlayer3DTextLabel): 检查玩家的 3D 文本标签是否有效
