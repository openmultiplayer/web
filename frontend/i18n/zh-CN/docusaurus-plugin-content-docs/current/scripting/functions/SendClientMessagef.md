---
title: SendClientMessagef
sidebar_label: SendClientMessagef
description: 向指定玩家发送格式化的彩色聊天信息
tags: ["player", "chat"]
---

<VersionWarn version='open.mp beta build 6' />

:::warning

此函数已被弃用

[SendClientMessage](SendClientMessage) 函数现已内置格式化功能

:::

## 描述

向指定玩家发送格式化的彩色聊天信息。整行文字将使用设定颜色显示，除非使用[颜色嵌入](../resources/colorslist#颜色嵌入)功能。

| 参数               | 说明                      |
| ---------------- | ----------------------- |
| playerid         | 接收信息的玩家 ID              |
| color            | 信息颜色（0xRRGGBBAA 十六进制格式） |
| const format[]   | 显示文本（**最多 144 个字符**）    |
| OPEN_MP_TAGS:... | 可变参数列表（支持任意类型参数）        |

## 返回值

**1**: 函数执行成功（超过 144 字符的字符串会返回成功但信息不会被发送）

**0**: 函数执行失败（玩家未连接）

## 格式说明符

| 说明符 | 含义                                  |
| ------ | ------------------------------------- |
| %i     | 无符号整数                            |
| %d     | 有符号整数                            |
| %s     | 字符串                                |
| %f     | 浮点数                                |
| %c     | ASCII 字符                            |
| %x     | 十六进制数                            |
| %b     | 二进制数                              |
| %%     | 百分号字面量                          |
| %q     | 转义 SQLite 文本（0.3.7 R2 版本新增） |

## 示例代码

```pawn
#define COLOR_RED 0xFF0000FF

public OnPlayerConnect(playerid)
{
    new number = 5;
    SendClientMessagef(playerid, -1, "上方变量的值为 %i", number);
    return 1;
}
```

## 值得了解

:::tip

- 可使用[颜色嵌入](../resources/colorslist#颜色嵌入)技术在一条消息中显示多种颜色
- 使用-1 作为颜色值时，消息将显示为白色（[十六进制表示](../resources/hexcolors)为 0xFFFFFFFF）

:::

:::warning

- 超过 144 个字符的消息将不会被发送，建议使用截断或多行显示
- 避免在消息文本中直接使用百分号（或格式说明符），如需使用请正确转义为 %%。否则会导致崩溃

:::

## 相关函数

- [SendClientMessageToAll](SendClientMessageToAll): 向所有玩家发送消息
- [SendPlayerMessageToPlayer](SendPlayerMessageToPlayer): 向指定玩家发送玩家消息
- [SendPlayerMessageToAll](SendPlayerMessageToAll): 模拟玩家发送全服消息
