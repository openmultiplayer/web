---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: 当滤镜脚本卸载时触发此回调
tags: ["filterscript"]
---

## 描述

当滤镜脚本被卸载时触发此回调。此回调仅在当前被卸载的滤镜脚本内部触发。

## 返回值

此回调不处理返回值。

## 示例

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" 我的滤镜脚本已卸载");
    print("--------------------------------------\n");
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnFilterScriptInit](OnFilterScriptInit)：当滤镜脚本加载时触发
- [OnGameModeInit](OnGameModeInit)：当游戏模式启动时触发
- [OnGameModeExit](OnGameModeExit)：当游戏模式结束时触发
