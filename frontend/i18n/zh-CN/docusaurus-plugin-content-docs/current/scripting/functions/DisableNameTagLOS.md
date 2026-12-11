---
title: DisableNameTagLOS
sidebar_label: DisableNameTagLOS
description: 禁用名牌的视线检测，使玩家可以透过物体查看名牌。
tags: ["player", "nametag"]
---

## 描述

禁用名牌的视线检测机制，玩家名牌将无视物体遮挡显示。

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnGameModeInit()
{
    DisableNameTagLOS();
    return 1;
}
```

## 值得了解

:::warning

此函数在服务器重启前不可逆。

:::

:::tip

可通过 [config.json](../../server/config.json) 配置文件禁用名牌视线检测：

```json
"use_nametag_los": false,
```

:::

## 相关函数

- [ShowNameTags](ShowNameTags): 设置名称标签显示开关
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): 显示/隐藏指定玩家的名称标签
