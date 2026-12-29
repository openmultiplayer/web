---
title: GetGameText
sidebar_label: GetGameText
description: 获取指定玩家游戏文本样式的所有相关信息。
tags: ["player"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取指定玩家游戏文本样式的所有相关信息。

| 参数                   | 说明                                                |
| ---------------------- | --------------------------------------------------- |
| playerid               | 要读取其游戏文本的玩家 ID                           |
| style                  | 要查询的[游戏文本样式](../resources/gametextstyles) |
| message[]              | 存储文本内容的数组变量（引用传递）                  |
| len = sizeof (message) | 输出数组的容量大小                                  |
| &time                  | 游戏文本最初显示的持续时间（单位：毫秒）            |
| &remaining             | 当前剩余的显示时间（单位：毫秒）                    |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家不存在或样式无效）

## 示例代码

```pawn
public OnPlayerConnect(playerid)
{
    GameTextForPlayer(playerid, "欢迎来到服务器！", 5000, 3);  // 显示持续5秒的样式3文本

    new
        message[32],
        time,
        remaining;

    GetGameText(playerid, 3, message, sizeof(message), time, remaining);
    // message = "欢迎来到服务器！"
    // time = 5000
    return 1;
}
```

## 相关函数

- [GameTextForPlayer](GameTextForPlayer): 向玩家显示游戏文本
- [HideGameTextForPlayer](HideGameTextForPlayer): 停止为玩家显示游戏文本样式
- [GameTextForAll](GameTextForAll): 向所有玩家显示游戏文本
- [HideGameTextForAll](HideGameTextForAll): 停止为所有玩家显示游戏文本样式
- [HasGameText](HasGameText): 检查玩家当前是否显示指定样式的游戏文本
