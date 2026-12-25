---
title: SetNameTagDrawDistance
sidebar_label: SetNameTagDrawDistance
description: 设置显示玩家名牌的最大距离。
tags: ["player", "nametag"]
---

## 描述

设置显示玩家名牌的最大可见距离。

| 参数           | 说明                              |
| -------------- | --------------------------------- |
| Float:distance | 要设置的可见距离（单位：SA 单位） |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
SetNameTagDrawDistance(20.0);
```

## 值得了解

:::note

默认可见距离为 70.0 SA 单位

:::

## 相关函数

- [LimitGlobalChatRadius](LimitGlobalChatRadius): 限制玩家之间可见聊天消息的距离
- [ShowNameTags](ShowNameTags): 设置名称标签显示开关
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): 显示/隐藏指定玩家的名称标签
