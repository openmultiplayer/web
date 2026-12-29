---
title: OnClientCheckResponse
sidebar_label: OnClientCheckResponse
description: 当SendClientCheck请求完成时触发此回调
tags: ["player", "anti-cheat"]
---

## 描述

当[SendClientCheck](../functions/SendClientCheck)请求完成时触发此回调。

| 参数     | 说明           |
| -------- | -------------- |
| playerid | 被检测的玩家ID |
| actionid | 执行的检测类型 |
| memaddr  | 请求的内存地址 |
| retndata | 检测结果       |

## 返回值

此回调不处理返回值。

在滤镜脚本中总是优先被调用。

## 示例

```pawn
public OnPlayerConnect(playerid)
{
    SendClientCheck(playerid, 0x48, 0, 0, 2);
    return 1;
}

public OnClientCheckResponse(playerid, actionid, memaddr, retndata)
{
    if (actionid == 0x48) // 或72
    {
        print("玩家正在使用PC客户端连接。");
    }
    return 1;
}
```

## 值得了解

:::warning

- **SA-MP 服务端**：此回调仅在滤镜脚本中触发
- **open.mp 服务端**：此回调在游戏模式/滤镜脚本中均可正常触发

:::

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [SendClientCheck](../functions/SendClientCheck)：执行客户端内存校验

## 相关资源

- [操作码](../resources/opcodes)：检测类型ID及其用途说明
