---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: 当游戏模式启动时触发此回调
tags: ["gamemode"]
---

## 描述

当游戏模式启动时触发此回调。

## 返回值

此回调不处理返回值。

此回调在游戏模式中总是优先触发。

## 示例

```pawn
public OnGameModeInit()
{
    print("游戏模式已启动！");
    return 1;
}
```

## 值得了解

:::tip

此回调也可用于滤镜脚本中，通过[RCON指令](../../server/ControllingServer#rcon-命令)（如changemode或gmx）检测游戏模式变更，因为更换游戏模式不会重新加载滤镜脚本

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnGameModeExit](OnGameModeExit)：当游戏模式结束时触发
- [OnFilterScriptInit](OnFilterScriptInit)：当滤镜脚本加载时触发
- [OnFilterScriptExit](OnFilterScriptExit)：当滤镜脚本卸载时触发
